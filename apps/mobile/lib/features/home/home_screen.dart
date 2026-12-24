import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_card.dart';
import '../../core/widgets/status_badge.dart';
import '../auth/auth_provider.dart';
import '../builder/builder_provider.dart';
import '../projects/projects_provider.dart';

class HomeScreen extends ConsumerStatefulWidget {
  const HomeScreen({super.key});

  @override
  ConsumerState<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends ConsumerState<HomeScreen> {
  @override
  void initState() {
    super.initState();
    Future.microtask(() {
      ref.read(projectsProvider.notifier).fetchMyProjects();
      ref.read(builderProvider.notifier).fetchOptions();
    });
  }

  @override
  Widget build(BuildContext context) {
    final authState = ref.watch(authProvider);
    final projectsState = ref.watch(projectsProvider);
    final user = authState.user;

    final userName = user != null ? (user['name'] ?? user['email']) : 'Guest Developer';
    final userRole = user != null ? (user['role']?['name'] ?? 'Client') : 'Visitor';

    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      body: SafeArea(
        child: RefreshIndicator(
          onRefresh: () async {
            await ref.read(projectsProvider.notifier).fetchMyProjects();
            await ref.read(builderProvider.notifier).fetchOptions();
          },
          color: AppColors.primaryBlue,
          child: SingleChildScrollView(
            physics: const AlwaysScrollableScrollPhysics(),
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Top Greeting Bar
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      children: [
                        Container(
                          width: 44,
                          height: 44,
                          padding: const EdgeInsets.all(8),
                          decoration: BoxDecoration(
                            color: AppColors.surfaceDark,
                            shape: BoxShape.circle,
                            border: Border.all(color: AppColors.primaryBlue.withOpacity(0.5)),
                          ),
                          child: Image.asset(
                            'assets/images/mbd-logo-icon.png',
                            errorBuilder: (context, error, stackTrace) =>
                                const Icon(Icons.code_rounded, color: AppColors.primaryBlue),
                          ),
                        ),
                        const SizedBox(width: 12),
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'Hello, $userName',
                              style: const TextStyle(
                                color: Colors.white,
                                fontSize: 17,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              'MBD $userRole Dashboard',
                              style: const TextStyle(
                                color: AppColors.textSecondaryDark,
                                fontSize: 12,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                    IconButton(
                      icon: const Icon(Icons.headset_mic_outlined, color: AppColors.goldAccent),
                      onPressed: () => context.push('/support'),
                      tooltip: 'Customer Support',
                    ),
                  ],
                ),
                const SizedBox(height: 24),

                // Hero Custom Builder Banner
                CustomCard(
                  color: AppColors.surfaceDark,
                  border: Border.all(color: AppColors.primaryBlue.withOpacity(0.4), width: 1.5),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                            decoration: BoxDecoration(
                              color: AppColors.goldAccent.withOpacity(0.15),
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: AppColors.goldAccent.withOpacity(0.4)),
                            ),
                            child: const Row(
                              children: [
                                Icon(Icons.auto_awesome, color: AppColors.goldAccent, size: 14),
                                SizedBox(width: 4),
                                Text(
                                  'DYNAMIC QUOTATION',
                                  style: TextStyle(
                                    color: AppColors.goldAccent,
                                    fontSize: 10.5,
                                    fontWeight: FontWeight.bold,
                                  ),
                                ),
                              ],
                            ),
                          ),
                          const Icon(Icons.architecture_rounded, color: AppColors.primaryBlue, size: 28),
                        ],
                      ),
                      const SizedBox(height: 12),
                      const Text(
                        'Build Your Custom Software',
                        style: TextStyle(color: Colors.white, fontSize: 19, fontWeight: FontWeight.bold),
                      ),
                      const SizedBox(height: 6),
                      const Text(
                        'Select modules, estimate development delivery, and get instant pricing via backend API.',
                        style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13, height: 1.4),
                      ),
                      const SizedBox(height: 16),
                      SizedBox(
                        width: double.infinity,
                        child: ElevatedButton.icon(
                          onPressed: () => context.go('/builder'),
                          icon: const Icon(Icons.rocket_launch_rounded, size: 18),
                          label: const Text('Start Project Builder'),
                          style: ElevatedButton.styleFrom(
                            backgroundColor: AppColors.primaryBlue,
                            padding: const EdgeInsets.symmetric(vertical: 12),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 24),

                // Quick Navigation Grid
                const Text(
                  'Quick Actions',
                  style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 12),
                GridView.count(
                  crossAxisCount: 4,
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  mainAxisSpacing: 12,
                  crossAxisSpacing: 12,
                  children: [
                    _buildQuickActionItem(
                      context,
                      icon: Icons.grid_view_rounded,
                      label: 'Products',
                      color: AppColors.primaryBlue,
                      onTap: () => context.go('/products'),
                    ),
                    _buildQuickActionItem(
                      context,
                      icon: Icons.design_services_rounded,
                      label: 'Services',
                      color: AppColors.secondaryBlue,
                      onTap: () => context.push('/services'),
                    ),
                    _buildQuickActionItem(
                      context,
                      icon: Icons.folder_copy_rounded,
                      label: 'My Projects',
                      color: AppColors.goldAccent,
                      onTap: () => context.go('/my-projects'),
                    ),
                    _buildQuickActionItem(
                      context,
                      icon: Icons.payments_rounded,
                      label: 'Payments',
                      color: AppColors.success,
                      onTap: () => context.push('/payments'),
                    ),
                  ],
                ),
                const SizedBox(height: 28),

                // Active User Projects Preview (if available)
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      'Recent Projects',
                      style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
                    ),
                    TextButton(
                      onPressed: () => context.go('/my-projects'),
                      child: const Text('View All', style: TextStyle(color: AppColors.primaryBlue, fontSize: 13)),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                if (projectsState.isLoading)
                  const Padding(
                    padding: EdgeInsets.all(20),
                    child: Center(child: CircularProgressIndicator()),
                  )
                else if (projectsState.projects.isEmpty)
                  CustomCard(
                    padding: const EdgeInsets.all(16),
                    child: Row(
                      children: [
                        const Icon(Icons.info_outline, color: AppColors.textSecondaryDark, size: 24),
                        const SizedBox(width: 12),
                        const Expanded(
                          child: Text(
                            'No custom project records found yet. Submit a new requirement using Builder!',
                            style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13),
                          ),
                        ),
                      ],
                    ),
                  )
                else
                  ListView.separated(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    itemCount: projectsState.projects.length > 2 ? 2 : projectsState.projects.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (context, index) {
                      final prj = projectsState.projects[index];
                      return CustomCard(
                        onTap: () => context.push('/project-detail/${prj['id']}', extra: prj),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  prj['projectCode'] ?? 'PRJ-2026',
                                  style: const TextStyle(
                                    color: AppColors.primaryBlue,
                                    fontWeight: FontWeight.bold,
                                    fontSize: 13,
                                  ),
                                ),
                                StatusBadge(status: prj['status'] ?? 'SUBMITTED'),
                              ],
                            ),
                            const SizedBox(height: 8),
                            Text(
                              prj['title'] ?? 'Custom Project',
                              style: const TextStyle(color: Colors.white, fontSize: 15, fontWeight: FontWeight.w600),
                            ),
                            const SizedBox(height: 6),
                            Row(
                              children: [
                                const Icon(Icons.currency_rupee, size: 14, color: AppColors.goldAccent),
                                Text(
                                  '${prj['quotedPrice'] ?? prj['estimatedPrice'] ?? 9999}',
                                  style: const TextStyle(color: AppColors.goldAccent, fontWeight: FontWeight.bold, fontSize: 14),
                                ),
                                const SizedBox(width: 16),
                                const Icon(Icons.schedule, size: 14, color: AppColors.textSecondaryDark),
                                const SizedBox(width: 4),
                                Text(
                                  '${prj['estimatedDays'] ?? 14} Est. Days',
                                  style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12),
                                ),
                              ],
                            ),
                          ],
                        ),
                      );
                    },
                  ),

                const SizedBox(height: 28),

                // Featured Turnkey Products Horizontal Section
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      'Turnkey MBD Products',
                      style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
                    ),
                    TextButton(
                      onPressed: () => context.go('/products'),
                      child: const Text('Catalog', style: TextStyle(color: AppColors.primaryBlue, fontSize: 13)),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                SizedBox(
                  height: 170,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    children: [
                      _buildProductTile(
                        context,
                        title: 'DoctorCare Pro',
                        tag: 'Healthcare SaaS',
                        desc: 'OPD/IPD Clinic, Prescriptions, Appointments & Electronic Health Records.',
                        price: '₹14,999',
                        color: Colors.teal,
                      ),
                      _buildProductTile(
                        context,
                        title: 'FitZone Pro',
                        tag: 'Gym & Fitness Management',
                        desc: 'Membership plans, attendance tracking, trainer scheduling & payouts.',
                        price: '₹9,999',
                        color: Colors.orange,
                      ),
                      _buildProductTile(
                        context,
                        title: 'FoodHub SaaS',
                        tag: 'Restaurant Suite',
                        desc: 'Digital QR ordering, POS billing, inventory & kitchen workflow.',
                        price: '₹12,499',
                        color: Colors.redAccent,
                      ),
                    ],
                  ),
                ),

                const SizedBox(height: 28),
                // Footer Support & Trust
                CustomCard(
                  color: AppColors.cardDark,
                  child: Row(
                    children: [
                      const Icon(Icons.verified_user_outlined, color: AppColors.goldAccent, size: 36),
                      const SizedBox(width: 16),
                      const Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'Guaranteed Code Quality',
                              style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 14),
                            ),
                            SizedBox(height: 4),
                            Text(
                              'Direct developer support, milestone billing, and clean modern architecture.',
                              style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 12),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildQuickActionItem(
    BuildContext context, {
    required IconData icon,
    required String label,
    required Color color,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(14),
      child: Container(
        decoration: BoxDecoration(
          color: AppColors.surfaceDark,
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: AppColors.borderDark),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                color: color.withOpacity(0.15),
                shape: BoxShape.circle,
              ),
              child: Icon(icon, color: color, size: 22),
            ),
            const SizedBox(height: 6),
            Text(
              label,
              style: const TextStyle(color: AppColors.textPrimaryDark, fontSize: 11.5, fontWeight: FontWeight.w600),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildProductTile(
    BuildContext context, {
    required String title,
    required String tag,
    required String desc,
    required String price,
    required Color color,
  }) {
    return Container(
      width: 250,
      margin: const EdgeInsets.only(right: 14),
      child: CustomCard(
        onTap: () => context.go('/products'),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      title,
                      style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 15),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                      decoration: BoxDecoration(
                        color: color.withOpacity(0.2),
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Text(
                        tag,
                        style: TextStyle(color: color, fontSize: 9.5, fontWeight: FontWeight.bold),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 6),
                Text(
                  desc,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12),
                ),
              ],
            ),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  price,
                  style: const TextStyle(color: AppColors.goldAccent, fontWeight: FontWeight.bold, fontSize: 14),
                ),
                const Row(
                  children: [
                    Text('Details', style: TextStyle(color: AppColors.primaryBlue, fontSize: 12, fontWeight: FontWeight.w600)),
                    Icon(Icons.chevron_right, size: 16, color: AppColors.primaryBlue),
                  ],
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
