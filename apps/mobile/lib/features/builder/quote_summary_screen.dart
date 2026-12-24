import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../../core/widgets/custom_card.dart';
import '../../core/widgets/custom_text_field.dart';
import '../auth/auth_provider.dart';
import 'builder_provider.dart';
import '../projects/projects_provider.dart';

class QuoteSummaryScreen extends ConsumerStatefulWidget {
  const QuoteSummaryScreen({super.key});

  @override
  ConsumerState<QuoteSummaryScreen> createState() => _QuoteSummaryScreenState();
}

class _QuoteSummaryScreenState extends ConsumerState<QuoteSummaryScreen> {
  final _formKey = GlobalKey<FormState>();
  late TextEditingController _titleController;
  late TextEditingController _nameController;
  late TextEditingController _emailController;
  late TextEditingController _phoneController;
  final _companyController = TextEditingController();
  final _requirementsController = TextEditingController();
  final _referenceController = TextEditingController();

  @override
  void initState() {
    super.initState();
    final user = ref.read(authProvider).user;
    final projectType = ref.read(builderProvider).selectedProjectType?['name'] ?? 'Custom Project';

    _titleController = TextEditingController(text: '$projectType App Build');
    _nameController = TextEditingController(text: user?['name'] ?? '');
    _emailController = TextEditingController(text: user?['email'] ?? '');
    _phoneController = TextEditingController(text: user?['phone'] ?? '');
  }

  @override
  void dispose() {
    _titleController.dispose();
    _nameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    _companyController.dispose();
    _requirementsController.dispose();
    _referenceController.dispose();
    super.dispose();
  }

  Future<void> _handleSubmit() async {
    if (!_formKey.currentState!.validate()) return;

    final success = await ref.read(builderProvider.notifier).submitProject(
          title: _titleController.text,
          clientName: _nameController.text,
          clientEmail: _emailController.text,
          clientPhone: _phoneController.text,
          companyName: _companyController.text,
          customRequirements: _requirementsController.text,
          referenceUrls: _referenceController.text,
        );

    if (success && mounted) {
      final resData = ref.read(builderProvider).submissionResult;
      final prjCode = resData?['data']?['projectCode'] ?? 'PRJ-2026-SUBMITTED';

      // Refresh project list
      ref.read(projectsProvider.notifier).fetchMyProjects();

      showDialog(
        context: context,
        barrierDismissible: false,
        builder: (context) => AlertDialog(
          backgroundColor: AppColors.surfaceDark,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          title: const Column(
            children: [
              Icon(Icons.check_circle, color: AppColors.success, size: 54),
              SizedBox(height: 12),
              Text(
                'Requirement Submitted!',
                style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold),
              ),
            ],
          ),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                'Your custom project specification has been logged with code $prjCode.',
                textAlign: TextAlign.center,
                style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 13.5),
              ),
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: AppColors.cardDark,
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: AppColors.primaryBlue.withOpacity(0.3)),
                ),
                child: const Text(
                  'Our senior software architect will review your requirement and update milestone status.',
                  textAlign: TextAlign.center,
                  style: TextStyle(color: AppColors.goldAccent, fontSize: 12),
                ),
              ),
            ],
          ),
          actions: [
            ElevatedButton(
              onPressed: () {
                Navigator.of(context).pop();
                ref.read(builderProvider.notifier).resetSubmission();
                context.go('/my-projects');
              },
              child: const Text('View My Projects'),
            ),
          ],
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final builderState = ref.watch(builderProvider);
    final quoteData = builderState.quoteData;

    final basePrice = quoteData?['basePrice'] ?? builderState.selectedProjectType?['basePrice'] ?? 4999;
    final modulesCost = quoteData?['modulesCost'] ?? 0;
    final estimatedTotal = quoteData?['estimatedTotal'] ?? (basePrice + modulesCost);
    final estimatedDays = quoteData?['estimatedDaysTotal'] ?? 14;
    final suggestedAdvance = quoteData?['suggestedAdvance'] ?? (estimatedTotal * 0.25).round();

    final itemized = (quoteData?['itemizedModules'] is List)
        ? List<Map<String, dynamic>>.from(quoteData!['itemizedModules'])
        : <Map<String, dynamic>>[];

    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text('Formated Quotation & Submit'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Quotation Card
              CustomCard(
                color: AppColors.surfaceDark,
                border: Border.all(color: AppColors.goldAccent.withOpacity(0.5)),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          'MBD SOFTWARE QUOTATION',
                          style: TextStyle(color: AppColors.goldAccent, fontWeight: FontWeight.bold, fontSize: 12),
                        ),
                        Icon(Icons.receipt_long_rounded, color: AppColors.goldAccent, size: 22),
                      ],
                    ),
                    const Divider(color: AppColors.borderDark, height: 20),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Text('Base Architecture:', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13)),
                        Text('₹$basePrice', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 13)),
                      ],
                    ),
                    const SizedBox(height: 6),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('Selected Modules (${itemized.length}):', style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 13)),
                        Text('₹$modulesCost', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 13)),
                      ],
                    ),
                    const Divider(color: AppColors.borderDark, height: 20),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Text('Total Estimate:', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 15)),
                        Text('₹$estimatedTotal', style: const TextStyle(color: AppColors.goldAccent, fontWeight: FontWeight.bold, fontSize: 20)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('Est. Delivery Time: $estimatedDays Business Days', style: const TextStyle(color: AppColors.primaryBlue, fontSize: 12)),
                        Text('Advance: ₹$suggestedAdvance', style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12)),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              const Text(
                'Client Contact & Project Specs',
                style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 12),
              CustomCard(
                child: Column(
                  children: [
                    CustomTextField(
                      label: 'Project Title',
                      hint: 'e.g. FitZone Mobile App & Admin Portal',
                      controller: _titleController,
                      validator: (v) => v == null || v.trim().length < 3 ? 'Title must be at least 3 characters' : null,
                    ),
                    const SizedBox(height: 14),
                    CustomTextField(
                      label: 'Your Name',
                      hint: 'Kuldeep Dhakad',
                      controller: _nameController,
                      validator: (v) => v == null || v.trim().isEmpty ? 'Client name required' : null,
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
                      label: 'Mobile Phone',
                      hint: '9876543210',
                      controller: _phoneController,
                      keyboardType: TextInputType.phone,
                      validator: (v) => v == null || v.trim().length < 10 ? 'Valid 10-digit phone required' : null,
                    ),
                    const SizedBox(height: 14),
                    CustomTextField(
                      label: 'Company Name (Optional)',
                      hint: 'MBD Enterprise Ltd',
                      controller: _companyController,
                    ),
                    const SizedBox(height: 14),
                    CustomTextField(
                      label: 'Custom Requirements / Notes',
                      hint: 'Describe specific workflow logic, API integrations or design preferences...',
                      controller: _requirementsController,
                      maxLines: 3,
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              if (builderState.error != null) ...[
                Text(
                  builderState.error!,
                  style: const TextStyle(color: AppColors.danger, fontSize: 13),
                ),
                const SizedBox(height: 12),
              ],
              CustomButton(
                text: 'Submit Project Requirement',
                icon: Icons.send_rounded,
                isLoading: builderState.isSubmitting,
                onPressed: _handleSubmit,
              ),
              const SizedBox(height: 16),
            ],
          ),
        ),
      ),
    );
  }
}
