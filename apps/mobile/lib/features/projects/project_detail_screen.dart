import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../../core/widgets/custom_card.dart';
import '../../core/widgets/status_badge.dart';

class ProjectDetailScreen extends StatelessWidget {
  final String projectId;
  final Map<String, dynamic>? projectData;

  const ProjectDetailScreen({
    super.key,
    required this.projectId,
    this.projectData,
  });

  @override
  Widget build(BuildContext context) {
    final prj = projectData ?? {
      'projectCode': 'PRJ-2026-1029',
      'title': 'Custom Enterprise Mobile App',
      'projectType': 'Mobile Application',
      'clientName': 'Kuldeep Dhakad',
      'clientEmail': 'contact@monbaidhakad.in',
      'status': 'IN_PROGRESS',
      'quotedPrice': 24999,
      'estimatedDays': 21,
      'customRequirements': 'Build standalone Flutter Android and iOS mobile app with Riverpod & Dio backend integration.',
      'milestones': [
        {'id': 'm1', 'title': 'Requirements & Architecture Audit', 'status': 'COMPLETED', 'sortOrder': 1},
        {'id': 'm2', 'title': 'UI/UX Mockups & Prototype', 'status': 'COMPLETED', 'sortOrder': 2},
        {'id': 'm3', 'title': 'Core Application Build', 'status': 'IN_PROGRESS', 'sortOrder': 3},
        {'id': 'm4', 'title': 'Integration & QA Testing', 'status': 'PENDING', 'sortOrder': 4},
        {'id': 'm5', 'title': 'Production Deployment & Handoff', 'status': 'PENDING', 'sortOrder': 5},
      ],
      'deliverables': [
        {'id': 'd1', 'title': 'Architecture Design Spec (PDF)', 'url': '#'},
        {'id': 'd2', 'title': 'Production APK Build v1.0', 'url': '#'},
      ],
      'messages': [
        {'id': 'msg1', 'senderName': 'Kuldeep Dhakad', 'senderRole': 'CLIENT', 'message': 'Project requirements submitted successfully.'},
        {'id': 'msg2', 'senderName': 'MBD Tech Lead', 'senderRole': 'ADMIN', 'message': 'Architecture plan approved. Core development in progress.'},
      ],
    };

    final milestones = (prj['milestones'] is List) ? List.from(prj['milestones']) : [];
    final deliverables = (prj['deliverables'] is List) ? List.from(prj['deliverables']) : [];
    final messages = (prj['messages'] is List) ? List.from(prj['messages']) : [];

    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: Text(prj['projectCode'] ?? 'Project Details'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Status & Overview Card
            CustomCard(
              color: AppColors.surfaceDark,
              border: Border.all(color: AppColors.primaryBlue.withOpacity(0.5)),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        prj['projectCode'] ?? '',
                        style: const TextStyle(color: AppColors.primaryBlue, fontWeight: FontWeight.bold, fontSize: 14),
                      ),
                      StatusBadge(status: prj['status'] ?? 'SUBMITTED'),
                    ],
                  ),
                  const SizedBox(height: 10),
                  Text(
                    prj['title'] ?? 'Project Specs',
                    style: const TextStyle(color: Colors.white, fontSize: 19, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    'Client: ${prj['clientName'] ?? ''} (${prj['clientEmail'] ?? ''})',
                    style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 13),
                  ),
                  const Divider(color: AppColors.borderDark, height: 20),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Quoted Value', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 11)),
                          Text(
                            '₹${prj['quotedPrice'] ?? prj['estimatedPrice'] ?? 9999}',
                            style: const TextStyle(color: AppColors.goldAccent, fontWeight: FontWeight.bold, fontSize: 17),
                          ),
                        ],
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          const Text('Delivery Timeframe', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 11)),
                          Text(
                            '${prj['estimatedDays'] ?? 14} Days',
                            style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 15),
                          ),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),

            // Milestones Timeline
            const Text(
              'Development Milestones',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            if (milestones.isEmpty)
              const CustomCard(
                child: Text('Milestone timeline will be initialized upon project review.', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13)),
              )
            else
              ListView.separated(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: milestones.length,
                separatorBuilder: (_, __) => const SizedBox(height: 10),
                itemBuilder: (context, index) {
                  final m = milestones[index];
                  final status = m['status'] ?? 'PENDING';
                  final isDone = status == 'COMPLETED';
                  final isInProgress = status == 'IN_PROGRESS';

                  return CustomCard(
                    padding: const EdgeInsets.all(12),
                    child: Row(
                      children: [
                        Container(
                          width: 28,
                          height: 28,
                          decoration: BoxDecoration(
                            color: isDone ? AppColors.success : (isInProgress ? AppColors.info : AppColors.cardDark),
                            shape: BoxShape.circle,
                            border: Border.all(color: AppColors.borderDark),
                          ),
                          child: Center(
                            child: isDone
                                ? const Icon(Icons.check, size: 16, color: Colors.white)
                                : Text(
                                    '${index + 1}',
                                    style: TextStyle(
                                      color: isInProgress ? Colors.white : AppColors.textSecondaryDark,
                                      fontWeight: FontWeight.bold,
                                      fontSize: 12,
                                    ),
                                  ),
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                m['title'] ?? '',
                                style: const TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w600),
                              ),
                              if (m['description'] != null) ...[
                                const SizedBox(height: 2),
                                Text(
                                  m['description']!,
                                  style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12),
                                ),
                              ],
                            ],
                          ),
                        ),
                        StatusBadge(status: status),
                      ],
                    ),
                  );
                },
              ),

            const SizedBox(height: 24),

            // Deliverables Section
            if (deliverables.isNotEmpty) ...[
              const Text(
                'Project Deliverables & Artifacts',
                style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 12),
              ListView.separated(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: deliverables.length,
                separatorBuilder: (_, __) => const SizedBox(height: 8),
                itemBuilder: (context, index) {
                  final d = deliverables[index];
                  return CustomCard(
                    padding: const EdgeInsets.all(12),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          children: [
                            const Icon(Icons.download_for_offline_rounded, color: AppColors.goldAccent, size: 20),
                            const SizedBox(width: 10),
                            Text(
                              d['title'] ?? 'Deliverable',
                              style: const TextStyle(color: Colors.white, fontSize: 13.5, fontWeight: FontWeight.w500),
                            ),
                          ],
                        ),
                        const Icon(Icons.open_in_new_rounded, size: 16, color: AppColors.primaryBlue),
                      ],
                    ),
                  );
                },
              ),
              const SizedBox(height: 24),
            ],

            // Developer Messages Log
            const Text(
              'Activity & Developer Log',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            if (messages.isEmpty)
              const CustomCard(
                child: Text('No developer updates logged yet.', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13)),
              )
            else
              ListView.separated(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: messages.length,
                separatorBuilder: (_, __) => const SizedBox(height: 8),
                itemBuilder: (context, index) {
                  final msg = messages[index];
                  final isAdmin = msg['senderRole'] == 'ADMIN' || msg['senderRole'] == 'SUPER_ADMIN';

                  return CustomCard(
                    color: isAdmin ? AppColors.surfaceDark : AppColors.cardDark,
                    padding: const EdgeInsets.all(12),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              msg['senderName'] ?? 'Team Member',
                              style: TextStyle(
                                color: isAdmin ? AppColors.goldAccent : Colors.white,
                                fontWeight: FontWeight.bold,
                                fontSize: 13,
                              ),
                            ),
                            Text(
                              isAdmin ? 'MBD Architect' : 'Client',
                              style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 11),
                            ),
                          ],
                        ),
                        const SizedBox(height: 6),
                        Text(
                          msg['message'] ?? '',
                          style: const TextStyle(color: Colors.white, fontSize: 13, height: 1.4),
                        ),
                      ],
                    ),
                  );
                },
              ),
            const SizedBox(height: 28),
            CustomButton(
              text: 'Contact Project Lead',
              icon: Icons.chat_bubble_outline_rounded,
              onPressed: () => context.push('/support'),
            ),
          ],
        ),
      ),
    );
  }
}
