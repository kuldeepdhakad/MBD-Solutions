import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../../core/widgets/custom_card.dart';
import 'builder_provider.dart';

class CustomBuilderScreen extends ConsumerStatefulWidget {
  const CustomBuilderScreen({super.key});

  @override
  ConsumerState<CustomBuilderScreen> createState() => _CustomBuilderScreenState();
}

class _CustomBuilderScreenState extends ConsumerState<CustomBuilderScreen> {
  int _currentStep = 0;

  @override
  void initState() {
    super.initState();
    Future.microtask(() {
      ref.read(builderProvider.notifier).fetchOptions();
    });
  }

  @override
  Widget build(BuildContext context) {
    final builderState = ref.watch(builderProvider);

    if (builderState.isLoading) {
      return Scaffold(
        backgroundColor: AppColors.backgroundDark,
        appBar: AppBar(title: const Text('Custom Project Builder')),
        body: const Center(child: CircularProgressIndicator()),
      );
    }

    final quoteData = builderState.quoteData;
    final totalEst = quoteData?['estimatedTotal'] ?? builderState.selectedProjectType?['basePrice'] ?? 9999;
    final estDays = quoteData?['estimatedDaysTotal'] ?? builderState.selectedProjectType?['baseDays'] ?? 14;

    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text('Custom Project Builder'),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            onPressed: () => ref.read(builderProvider.notifier).fetchOptions(),
          ),
        ],
      ),
      body: Column(
        children: [
          // Step Progress Bar
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
            color: AppColors.surfaceDark,
            child: Row(
              children: [
                _buildStepDot(0, '1. Project Type'),
                const Expanded(child: Divider(color: AppColors.borderDark, indent: 8, endIndent: 8)),
                _buildStepDot(1, '2. Modules'),
                const Expanded(child: Divider(color: AppColors.borderDark, indent: 8, endIndent: 8)),
                _buildStepDot(2, '3. Details'),
              ],
            ),
          ),
          Expanded(
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(20),
              child: _currentStep == 0
                  ? _buildStep1ProjectTypes(builderState)
                  : _currentStep == 1
                      ? _buildStep2Modules(builderState)
                      : _buildStep3SummaryPrompt(builderState),
            ),
          ),
          // Bottom Sticky Live Quotation Bar
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
            decoration: const BoxDecoration(
              color: AppColors.surfaceDark,
              border: Border(top: BorderSide(color: AppColors.borderDark, width: 1)),
              boxShadow: [BoxShadow(color: Colors.black38, blurRadius: 10)],
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Text('Estimated Cost', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 11)),
                    Row(
                      children: [
                        Text(
                          '₹$totalEst',
                          style: const TextStyle(color: AppColors.goldAccent, fontSize: 20, fontWeight: FontWeight.bold),
                        ),
                        if (builderState.isCalculating) ...[
                          const SizedBox(width: 8),
                          const SizedBox(
                            width: 14,
                            height: 14,
                            child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.goldAccent),
                          ),
                        ]
                      ],
                    ),
                    Text('$estDays Est. Days Delivery', style: const TextStyle(color: AppColors.primaryBlue, fontSize: 11)),
                  ],
                ),
                SizedBox(
                  width: 140,
                  child: CustomButton(
                    text: _currentStep < 2 ? 'Next Step' : 'Review Quote',
                    onPressed: () {
                      if (_currentStep < 2) {
                        setState(() {
                          _currentStep++;
                        });
                      } else {
                        context.push('/builder/quote');
                      }
                    },
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStepDot(int step, String label) {
    final active = _currentStep == step;
    final done = _currentStep > step;

    return GestureDetector(
      onTap: () {
        setState(() {
          _currentStep = step;
        });
      },
      child: Row(
        children: [
          Container(
            width: 24,
            height: 24,
            decoration: BoxDecoration(
              color: done ? AppColors.success : (active ? AppColors.primaryBlue : AppColors.cardDark),
              shape: BoxShape.circle,
            ),
            child: Center(
              child: done
                  ? const Icon(Icons.check, size: 14, color: Colors.white)
                  : Text(
                      '${step + 1}',
                      style: TextStyle(
                        color: active ? Colors.white : AppColors.textSecondaryDark,
                        fontSize: 12,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
            ),
          ),
          const SizedBox(width: 6),
          Text(
            label,
            style: TextStyle(
              color: active ? Colors.white : AppColors.textSecondaryDark,
              fontSize: 12,
              fontWeight: active ? FontWeight.bold : FontWeight.normal,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStep1ProjectTypes(BuilderState state) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Select Software Project Type',
          style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 6),
        const Text(
          'Choose the core foundation for your digital product application.',
          style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13),
        ),
        const SizedBox(height: 16),
        ListView.separated(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: state.projectTypes.length,
          separatorBuilder: (_, __) => const SizedBox(height: 12),
          itemBuilder: (context, index) {
            final type = state.projectTypes[index];
            final isSelected = state.selectedProjectType?['slug'] == type['slug'];

            return CustomCard(
              color: isSelected ? AppColors.primaryBlue.withOpacity(0.15) : AppColors.cardDark,
              border: Border.all(
                color: isSelected ? AppColors.primaryBlue : AppColors.borderDark,
                width: isSelected ? 2 : 1,
              ),
              onTap: () {
                ref.read(builderProvider.notifier).selectProjectType(type);
              },
              child: Row(
                children: [
                  Radio<String>(
                    value: type['slug'] ?? '',
                    groupValue: state.selectedProjectType?['slug'],
                    activeColor: AppColors.primaryBlue,
                    onChanged: (_) {
                      ref.read(builderProvider.notifier).selectProjectType(type);
                    },
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          type['name'] ?? '',
                          style: const TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          type['description'] ?? '',
                          style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12.5),
                        ),
                        const SizedBox(height: 8),
                        Row(
                          children: [
                            Text('Base Price: ₹${type['basePrice'] ?? 4999}', style: const TextStyle(color: AppColors.goldAccent, fontSize: 12, fontWeight: FontWeight.bold)),
                            const SizedBox(width: 16),
                            Text('Est: ${type['baseDays'] ?? 5} Days', style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12)),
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
      ],
    );
  }

  Widget _buildStep2Modules(BuilderState state) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Select Included Modules',
          style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 6),
        const Text(
          'Customize your software by selecting functional features.',
          style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13),
        ),
        const SizedBox(height: 16),
        ListView.separated(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: state.modules.length,
          separatorBuilder: (_, __) => const SizedBox(height: 10),
          itemBuilder: (context, index) {
            final mod = state.modules[index];
            final modId = mod['id'].toString();
            final isSelected = state.selectedModuleIds.contains(modId);

            return CustomCard(
              color: isSelected ? AppColors.primaryBlue.withOpacity(0.12) : AppColors.cardDark,
              border: Border.all(
                color: isSelected ? AppColors.primaryBlue : AppColors.borderDark,
              ),
              onTap: () {
                ref.read(builderProvider.notifier).toggleModule(modId);
              },
              child: Row(
                children: [
                  Checkbox(
                    value: isSelected,
                    activeColor: AppColors.primaryBlue,
                    onChanged: (_) {
                      ref.read(builderProvider.notifier).toggleModule(modId);
                    },
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              mod['name'] ?? '',
                              style: const TextStyle(color: Colors.white, fontSize: 14.5, fontWeight: FontWeight.bold),
                            ),
                            Text(
                              '+₹${mod['price'] ?? 1499}',
                              style: const TextStyle(color: AppColors.goldAccent, fontWeight: FontWeight.bold, fontSize: 13),
                            ),
                          ],
                        ),
                        const SizedBox(height: 4),
                        Text(
                          mod['description'] ?? '',
                          style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            );
          },
        ),
      ],
    );
  }

  Widget _buildStep3SummaryPrompt(BuilderState state) {
    final selectedMods = state.modules.where((m) => state.selectedModuleIds.contains(m['id'])).toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Configuration Summary',
          style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 6),
        const Text(
          'Review your selected architecture before calculating final quotation details.',
          style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13),
        ),
        const SizedBox(height: 16),
        CustomCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('Selected Base Type:', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 12)),
              const SizedBox(height: 4),
              Text(
                state.selectedProjectType?['name'] ?? 'Custom Software',
                style: const TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 12),
              Text('Modules Selected (${selectedMods.length}):', style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12)),
              const SizedBox(height: 6),
              if (selectedMods.isEmpty)
                const Text('No extra modules selected (Base features only).', style: TextStyle(color: Colors.white, fontSize: 13))
              else
                Wrap(
                  spacing: 6,
                  runSpacing: 6,
                  children: selectedMods.map((m) {
                    return Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: AppColors.primaryBlue.withOpacity(0.15),
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Text(
                        m['name'] ?? '',
                        style: const TextStyle(color: AppColors.primaryBlue, fontSize: 12, fontWeight: FontWeight.w600),
                      ),
                    );
                  }).toList(),
                ),
            ],
          ),
        ),
        const SizedBox(height: 24),
        CustomButton(
          text: 'Generate Formal Quotation',
          icon: Icons.assignment_turned_in,
          onPressed: () => context.push('/builder/quote'),
        ),
      ],
    );
  }
}
