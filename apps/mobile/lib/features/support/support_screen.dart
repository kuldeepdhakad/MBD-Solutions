import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../core/api/api_endpoints.dart';
import '../../core/config/app_config.dart';
import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../../core/widgets/custom_card.dart';
import '../../core/widgets/custom_text_field.dart';
import '../auth/auth_provider.dart';

class SupportScreen extends ConsumerStatefulWidget {
  const SupportScreen({super.key});

  @override
  ConsumerState<SupportScreen> createState() => _SupportScreenState();
}

class _SupportScreenState extends ConsumerState<SupportScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _emailController = TextEditingController();
  final _phoneController = TextEditingController();
  final _requirementController = TextEditingController();
  bool _isSubmitting = false;

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    _requirementController.dispose();
    super.dispose();
  }

  Future<void> _submitContactRequest() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() {
      _isSubmitting = true;
    });

    final apiClient = ref.read(apiClientProvider);

    try {
      final res = await apiClient.post(
        ApiEndpoints.contacts,
        data: {
          'name': _nameController.text.trim(),
          'email': _emailController.text.trim(),
          'phone': _phoneController.text.trim(),
          'requirement': _requirementController.text.trim(),
          'businessType': 'Mobile App Inquiry',
        },
      );

      setState(() {
        _isSubmitting = false;
      });

      if ((res.statusCode == 200 || res.statusCode == 201) && mounted) {
        _requirementController.clear();
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Thank you! Your message has been sent to MBD Solutions support team.'),
            backgroundColor: AppColors.success,
          ),
        );
      }
    } catch (e) {
      setState(() {
        _isSubmitting = false;
      });
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Failed to submit message: ${e.toString()}')),
        );
      }
    }
  }

  Future<void> _launchWhatsApp() async {
    final uri = Uri.parse('https://wa.me/${AppConfig.whatsappNumber}?text=Hello%20MBD%20Solutions,%20I%20have%20an%20inquiry%20regarding%20software%20development.');
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  Future<void> _launchPhoneCall() async {
    final uri = Uri.parse('tel:${AppConfig.supportPhone}');
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    }
  }

  Future<void> _launchEmail() async {
    final uri = Uri.parse('mailto:${AppConfig.supportEmail}?subject=Software%20Inquiry%20-%20MBD%20Mobile%20App');
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text('Customer Support & Contact'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Quick Connect Bar
            const Text(
              'Direct Developer Contact',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: _buildContactAction(
                    icon: Icons.chat_rounded,
                    label: 'WhatsApp',
                    color: AppColors.success,
                    onTap: _launchWhatsApp,
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: _buildContactAction(
                    icon: Icons.phone_rounded,
                    label: 'Call Direct',
                    color: AppColors.primaryBlue,
                    onTap: _launchPhoneCall,
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: _buildContactAction(
                    icon: Icons.email_rounded,
                    label: 'Email',
                    color: AppColors.goldAccent,
                    onTap: _launchEmail,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 24),

            // Contact Form
            const Text(
              'Send Support Request',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            CustomCard(
              child: Form(
                key: _formKey,
                child: Column(
                  children: [
                    CustomTextField(
                      label: 'Your Name',
                      hint: 'Kuldeep Dhakad',
                      controller: _nameController,
                      validator: (v) => v == null || v.trim().isEmpty ? 'Name is required' : null,
                    ),
                    const SizedBox(height: 14),
                    CustomTextField(
                      label: 'Email Address',
                      hint: 'contact@company.com',
                      controller: _emailController,
                      keyboardType: TextInputType.emailAddress,
                      validator: (v) => v == null || !v.contains('@') ? 'Valid email required' : null,
                    ),
                    const SizedBox(height: 14),
                    CustomTextField(
                      label: 'Phone Number',
                      hint: '9876543210',
                      controller: _phoneController,
                      keyboardType: TextInputType.phone,
                      validator: (v) => v == null || v.trim().length < 10 ? 'Valid 10-digit phone required' : null,
                    ),
                    const SizedBox(height: 14),
                    CustomTextField(
                      label: 'Your Message / Requirement',
                      hint: 'Describe how we can assist your project...',
                      controller: _requirementController,
                      maxLines: 3,
                      validator: (v) => v == null || v.trim().isEmpty ? 'Message is required' : null,
                    ),
                    const SizedBox(height: 20),
                    CustomButton(
                      text: 'Send Message',
                      icon: Icons.send_rounded,
                      isLoading: _isSubmitting,
                      onPressed: _submitContactRequest,
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 28),

            // FAQs
            const Text(
              'Frequently Asked Questions',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            _buildFaqItem(
              'What is the turnaround time for custom mobile apps?',
              'Our standard Flutter app developments take 14 to 21 business days, depending on custom API modules selected.',
            ),
            const SizedBox(height: 8),
            _buildFaqItem(
              'Do you provide source code & store publishing support?',
              'Yes, MBD Solutions provides 100% source code ownership, Android APK/AAB builds, and iOS App Store deployment guidance.',
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildContactAction({
    required IconData icon,
    required String label,
    required Color color,
    required VoidCallback onTap,
  }) {
    return CustomCard(
      onTap: onTap,
      padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 8),
      color: AppColors.surfaceDark,
      child: Column(
        children: [
          Icon(icon, color: color, size: 24),
          const SizedBox(height: 6),
          Text(
            label,
            style: const TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold),
          ),
        ],
      ),
    );
  }

  Widget _buildFaqItem(String question, String answer) {
    return CustomCard(
      child: ExpansionTile(
        tilePadding: EdgeInsets.zero,
        title: Text(
          question,
          style: const TextStyle(color: Colors.white, fontSize: 13.5, fontWeight: FontWeight.bold),
        ),
        iconColor: AppColors.primaryBlue,
        collapsedIconColor: AppColors.textSecondaryDark,
        children: [
          Padding(
            padding: const EdgeInsets.only(top: 4, bottom: 8),
            child: Text(
              answer,
              style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 13, height: 1.4),
            ),
          ),
        ],
      ),
    );
  }
}
