import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/api/api_endpoints.dart';
import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_card.dart';
import '../auth/auth_provider.dart';

class ServicesScreen extends ConsumerStatefulWidget {
  const ServicesScreen({super.key});

  @override
  ConsumerState<ServicesScreen> createState() => _ServicesScreenState();
}

class _ServicesScreenState extends ConsumerState<ServicesScreen> {
  bool _isLoading = false;
  List<Map<String, dynamic>> _services = [];

  @override
  void initState() {
    super.initState();
    _fetchServices();
  }

  Future<void> _fetchServices() async {
    setState(() {
      _isLoading = true;
    });

    final apiClient = ref.read(apiClientProvider);

    try {
      final res = await apiClient.get(ApiEndpoints.services);
      if (res.statusCode == 200 && res.data != null) {
        List items = [];
        if (res.data is List) {
          items = res.data;
        } else if (res.data is Map && res.data['data'] is List) {
          items = res.data['data'];
        }

        if (items.isNotEmpty) {
          setState(() {
            _services = items.map((e) => Map<String, dynamic>.from(e)).toList();
            _isLoading = false;
          });
          return;
        }
      }
    } catch (_) {}

    // Fallback static service directory matching MBD core services
    setState(() {
      _services = [
        {
          'id': 's1',
          'title': 'Custom Mobile Application Development',
          'shortDesc': 'Standalone Android & iOS Flutter mobile apps built with scalable architecture and offline-first performance.',
          'icon': Icons.phone_android_rounded,
          'deliverables': ['Android APK / AAB', 'iOS IPA & TestFlight', 'REST API Integration', 'Offline Data Storage', 'Push Notifications'],
        },
        {
          'id': 's2',
          'title': 'Enterprise Web Application Development',
          'shortDesc': 'High-performance, modern Next.js and React web portals with responsive design and SEO optimization.',
          'icon': Icons.web_rounded,
          'deliverables': ['Responsive Frontend UI', 'Node/Next Server API', 'PostgreSQL / Prisma DB', 'Role Based Access Control'],
        },
        {
          'id': 's3',
          'title': 'Custom ERP & Operations Management',
          'shortDesc': 'Tailored software for managing business resources, inventory, staff, accounting, and executive reporting.',
          'icon': Icons.account_tree_rounded,
          'deliverables': ['Inventory Tracking', 'Staff Payroll Suite', 'Executive Dashboards', 'Custom Analytics & Export'],
        },
        {
          'id': 's4',
          'title': 'CRM Platforms & Automated Workflows',
          'shortDesc': 'Manage leads, customer relations, WhatsApp automated notifications, and billing pipelines in one centralized system.',
          'icon': Icons.people_alt_rounded,
          'deliverables': ['Lead Pipeline Board', 'WhatsApp API Integration', 'Automated Email Billing', 'Support Ticketing'],
        },
      ];
      _isLoading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text('MBD Engineering Services'),
      ),
      body: _isLoading
          ? const Center(child: CircularProgressIndicator())
          : ListView.separated(
              padding: const EdgeInsets.all(20),
              itemCount: _services.length,
              separatorBuilder: (_, __) => const SizedBox(height: 16),
              itemBuilder: (context, index) {
                final srv = _services[index];
                final IconData icon = srv['icon'] is IconData ? srv['icon'] : Icons.developer_mode_rounded;

                return CustomCard(
                  onTap: () => context.push('/service-detail/${srv['id']}', extra: srv),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: AppColors.primaryBlue.withOpacity(0.15),
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: AppColors.primaryBlue.withOpacity(0.3)),
                        ),
                        child: Icon(icon, color: AppColors.primaryBlue, size: 28),
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              srv['title'] ?? '',
                              style: const TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
                            ),
                            const SizedBox(height: 6),
                            Text(
                              srv['shortDesc'] ?? '',
                              style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 13, height: 1.4),
                            ),
                            const SizedBox(height: 12),
                            const Row(
                              children: [
                                Text('Explore Deliverables', style: TextStyle(color: AppColors.goldAccent, fontSize: 12, fontWeight: FontWeight.bold)),
                                Icon(Icons.arrow_forward_rounded, size: 14, color: AppColors.goldAccent),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                );
              },
            ),
    );
  }
}
