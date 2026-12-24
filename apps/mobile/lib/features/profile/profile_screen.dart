import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/config/app_config.dart';
import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../../core/widgets/custom_card.dart';
import '../auth/auth_provider.dart';

class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final authState = ref.watch(authProvider);
    final user = authState.user;

    final name = user != null ? (user['name'] ?? 'MBD Client') : 'Guest Developer';
    final email = user != null ? (user['email'] ?? 'guest@monbaidhakad.in') : 'guest@monbaidhakad.in';
    final role = user != null ? (user['role']?['name'] ?? 'CLIENT') : 'GUEST';

    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text('Account & Profile'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            // User Header Card
            CustomCard(
              color: AppColors.surfaceDark,
              border: Border.all(color: AppColors.primaryBlue.withOpacity(0.4)),
              child: Column(
                children: [
                  Container(
                    width: 72,
                    height: 72,
                    decoration: BoxDecoration(
                      color: AppColors.primaryBlue.withOpacity(0.2),
                      shape: BoxShape.circle,
                      border: Border.all(color: AppColors.primaryBlue, width: 2),
                    ),
                    child: Center(
                      child: Text(
                        name.isNotEmpty ? name[0].toUpperCase() : 'M',
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 28,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 14),
                  Text(
                    name,
                    style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    email,
                    style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 13.5),
                  ),
                  const SizedBox(height: 10),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                    decoration: BoxDecoration(
                      color: AppColors.goldAccent.withOpacity(0.15),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: AppColors.goldAccent.withOpacity(0.4)),
                    ),
                    child: Text(
                      'ROLE: $role',
                      style: const TextStyle(
                        color: AppColors.goldAccent,
                        fontSize: 11,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),

            // Navigation List
            _buildSettingTile(
              icon: Icons.folder_special_outlined,
              title: 'My Custom Projects',
              subtitle: 'View quotation requests and active development milestones',
              onTap: () => context.go('/my-projects'),
            ),
            const SizedBox(height: 10),
            _buildSettingTile(
              icon: Icons.credit_card_outlined,
              title: 'Payments & Billing',
              subtitle: 'Generate Razorpay payment orders & view receipts',
              onTap: () => context.push('/payments'),
            ),
            const SizedBox(height: 10),
            _buildSettingTile(
              icon: Icons.headset_mic_outlined,
              title: 'Customer Support & WhatsApp',
              subtitle: 'Connect with MBD developers and support team',
              onTap: () => context.push('/support'),
            ),
            const SizedBox(height: 10),
            _buildSettingTile(
              icon: Icons.settings_remote_outlined,
              title: 'API Server Endpoint',
              subtitle: 'Current: ${AppConfig.baseUrl}',
              onTap: () {
                _showServerConfigDialog(context, ref);
              },
            ),
            const SizedBox(height: 28),

            // Auth Action Button
            if (authState.isAuthenticated)
              CustomButton(
                text: 'Sign Out',
                color: AppColors.danger,
                icon: Icons.logout_rounded,
                onPressed: () async {
                  await ref.read(authProvider.notifier).logout();
                  if (context.mounted) {
                    context.go('/login');
                  }
                },
              )
            else
              CustomButton(
                text: 'Sign In / Register',
                icon: Icons.login_rounded,
                onPressed: () => context.go('/login'),
              ),
            const SizedBox(height: 16),
            const Text(
              'MBD Solutions Mobile App v1.0.0\nStandalone Android & iOS Flutter Edition',
              textAlign: TextAlign.center,
              style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 11),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSettingTile({
    required IconData icon,
    required String title,
    required String subtitle,
    required VoidCallback onTap,
  }) {
    return CustomCard(
      onTap: onTap,
      padding: const EdgeInsets.all(14),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: AppColors.primaryBlue.withOpacity(0.12),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Icon(icon, color: AppColors.primaryBlue, size: 22),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 14.5)),
                const SizedBox(height: 2),
                Text(subtitle, style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12)),
              ],
            ),
          ),
          const Icon(Icons.chevron_right, color: AppColors.textSecondaryDark, size: 20),
        ],
      ),
    );
  }

  void _showServerConfigDialog(BuildContext context, WidgetRef ref) {
    final controller = TextEditingController(text: AppConfig.baseUrl);

    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: AppColors.surfaceDark,
        title: const Text('Configure Backend API URL', style: TextStyle(color: Colors.white, fontSize: 16)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text(
              'Change the REST API base URL for testing local dev server or staging backend.',
              style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 12.5),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: controller,
              style: const TextStyle(color: Colors.white, fontSize: 13),
              decoration: const InputDecoration(
                hintText: 'http://10.0.2.2:3000/api',
              ),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () {
              final newUrl = controller.text.trim();
              if (newUrl.isNotEmpty) {
                AppConfig.baseUrl = newUrl;
                ref.read(apiClientProvider).updateBaseUrl(newUrl);
                Navigator.pop(context);
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text('API Base URL updated to $newUrl')),
                );
              }
            },
            child: const Text('Save'),
          ),
        ],
      ),
    );
  }
}
