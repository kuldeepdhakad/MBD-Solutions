import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../../core/widgets/custom_card.dart';

class ServiceDetailScreen extends StatelessWidget {
  final String serviceId;
  final Map<String, dynamic>? serviceData;

  const ServiceDetailScreen({
    super.key,
    required this.serviceId,
    this.serviceData,
  });

  @override
  Widget build(BuildContext context) {
    final srv = serviceData ?? {
      'title': 'Custom Mobile Application Development',
      'shortDesc': 'Standalone Android & iOS Flutter applications with custom UI, backend API integration, offline capability, and secure storage.',
      'deliverables': [
        'Production Native Android APK / AAB',
        'Production iOS IPA package for App Store',
        'Riverpod / Clean Architecture code structure',
        'Dio REST API Client & Secure Session Management',
        'Push notifications & offline caching strategy',
        'Full source code handover & documentation',
      ],
    };

    final deliverables = (srv['deliverables'] is List) ? List<String>.from(srv['deliverables']) : <String>[];

    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text('Service Overview'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            CustomCard(
              color: AppColors.surfaceDark,
              border: Border.all(color: AppColors.goldAccent.withOpacity(0.4)),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    srv['title'] ?? '',
                    style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 10),
                  Text(
                    srv['shortDesc'] ?? '',
                    style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 14, height: 1.5),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            const Text(
              'What We Deliver',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            ListView.separated(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: deliverables.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (context, index) {
                return CustomCard(
                  padding: const EdgeInsets.all(12),
                  child: Row(
                    children: [
                      const Icon(Icons.star, color: AppColors.goldAccent, size: 18),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          deliverables[index],
                          style: const TextStyle(color: Colors.white, fontSize: 13.5, fontWeight: FontWeight.w500),
                        ),
                      ),
                    ],
                  ),
                );
              },
            ),
            const SizedBox(height: 32),
            CustomButton(
              text: 'Build This Project in Builder',
              icon: Icons.architecture,
              onPressed: () => context.go('/builder'),
            ),
          ],
        ),
      ),
    );
  }
}
