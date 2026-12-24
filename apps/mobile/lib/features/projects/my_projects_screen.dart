import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../../core/widgets/custom_card.dart';
import '../../core/widgets/status_badge.dart';
import '../auth/auth_provider.dart';
import 'projects_provider.dart';

class MyProjectsScreen extends ConsumerStatefulWidget {
  const MyProjectsScreen({super.key});

  @override
  ConsumerState<MyProjectsScreen> createState() => _MyProjectsScreenState();
}

class _MyProjectsScreenState extends ConsumerState<MyProjectsScreen> {
  @override
  void initState() {
    super.initState();
    Future.microtask(() {
      ref.read(projectsProvider.notifier).fetchMyProjects();
    });
  }

  @override
  Widget build(BuildContext context) {
    final authState = ref.watch(authProvider);
    final projectsState = ref.watch(projectsProvider);

    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text('My Projects & Builds'),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            onPressed: () => ref.read(projectsProvider.notifier).fetchMyProjects(),
          ),
        ],
      ),
      body: authState.isAuthenticated == false
          ? _buildUnauthenticatedState(context)
          : RefreshIndicator(
              onRefresh: () async {
                await ref.read(projectsProvider.notifier).fetchMyProjects();
              },
              color: AppColors.primaryBlue,
              child: projectsState.isLoading
                  ? const Center(child: CircularProgressIndicator())
                  : projectsState.projects.isEmpty
                      ? _buildEmptyProjectsState(context)
                      : ListView.separated(
                          padding: const EdgeInsets.all(20),
                          itemCount: projectsState.projects.length,
                          separatorBuilder: (_, __) => const SizedBox(height: 14),
                          itemBuilder: (context, index) {
                            final prj = projectsState.projects[index];
                            final code = prj['projectCode'] ?? 'PRJ-2026';
                            final title = prj['title'] ?? 'Custom Project';
                            final status = prj['status'] ?? 'SUBMITTED';
                            final price = prj['quotedPrice'] ?? prj['estimatedPrice'] ?? 9999;
                            final days = prj['estimatedDays'] ?? 14;

                            final milestones = (prj['milestones'] is List) ? List.from(prj['milestones']) : [];

                            return CustomCard(
                              onTap: () => context.push('/project-detail/${prj['id']}', extra: prj),
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                    children: [
                                      Text(
                                        code,
                                        style: const TextStyle(
                                          color: AppColors.primaryBlue,
                                          fontWeight: FontWeight.bold,
                                          fontSize: 14,
                                        ),
                                      ),
                                      StatusBadge(status: status),
                                    ],
                                  ),
                                  const SizedBox(height: 10),
                                  Text(
                                    title,
                                    style: const TextStyle(
                                      color: Colors.white,
                                      fontSize: 17,
                                      fontWeight: FontWeight.bold,
                                    ),
                                  ),
                                  const SizedBox(height: 6),
                                  Text(
                                    'Type: ${prj['projectType'] ?? 'Software'}',
                                    style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 13),
                                  ),
                                  const SizedBox(height: 12),
                                  Row(
                                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                    children: [
                                      Row(
                                        children: [
                                          const Text('Quoted: ', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13)),
                                          Text(
                                            '₹$price',
                                            style: const TextStyle(
                                              color: AppColors.goldAccent,
                                              fontWeight: FontWeight.bold,
                                              fontSize: 15,
                                            ),
                                          ),
                                        ],
                                      ),
                                      Row(
                                        children: [
                                          const Icon(Icons.schedule, size: 14, color: AppColors.textSecondaryDark),
                                          const SizedBox(width: 4),
                                          Text(
                                            '$days Days',
                                            style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12.5),
                                          ),
                                        ],
                                      ),
                                    ],
                                  ),
                                  if (milestones.isNotEmpty) ...[
                                    const Divider(color: AppColors.borderDark, height: 20),
                                    Row(
                                      children: [
                                        const Icon(Icons.timeline_rounded, size: 16, color: AppColors.primaryBlue),
                                        const SizedBox(width: 6),
                                        Text(
                                          '${milestones.where((m) => m['status'] == 'COMPLETED').length} / ${milestones.length} Milestones Complete',
                                          style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12),
                                        ),
                                      ],
                                    ),
                                  ],
                                ],
                              ),
                            );
                          },
                        ),
            ),
    );
  }

  Widget _buildUnauthenticatedState(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.lock_outline, size: 64, color: AppColors.primaryBlue),
            const SizedBox(height: 16),
            const Text(
              'Sign In to Track Projects',
              style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            const Text(
              'Please login to your MBD Solutions account to view your project requests and development progress.',
              textAlign: TextAlign.center,
              style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 14),
            ),
            const SizedBox(height: 24),
            CustomButton(
              text: 'Login Now',
              onPressed: () => context.go('/login'),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildEmptyProjectsState(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.folder_open_rounded, size: 64, color: AppColors.goldAccent),
            const SizedBox(height: 16),
            const Text(
              'No Projects Yet',
              style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            const Text(
              'You have not submitted any custom project requests. Use our interactive builder to get started!',
              textAlign: TextAlign.center,
              style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 14),
            ),
            const SizedBox(height: 24),
            CustomButton(
              text: 'Launch Custom Project Builder',
              icon: Icons.architecture,
              onPressed: () => context.go('/builder'),
            ),
          ],
        ),
      ),
    );
  }
}
