import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/api/api_endpoints.dart';
import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../../core/widgets/custom_card.dart';
import '../../core/widgets/custom_text_field.dart';
import '../../core/widgets/status_badge.dart';
import '../auth/auth_provider.dart';

class PaymentsScreen extends ConsumerStatefulWidget {
  const PaymentsScreen({super.key});

  @override
  ConsumerState<PaymentsScreen> createState() => _PaymentsScreenState();
}

class _PaymentsScreenState extends ConsumerState<PaymentsScreen> {
  final _amountController = TextEditingController(text: '2499');
  final _projectCodeController = TextEditingController(text: 'PRJ-2026-1029');
  bool _isProcessing = false;
  Map<String, dynamic>? _createdOrder;

  @override
  void dispose() {
    _amountController.dispose();
    _projectCodeController.dispose();
    super.dispose();
  }

  Future<void> _initiatePaymentOrder() async {
    final amount = double.tryParse(_amountController.text.trim()) ?? 0;
    if (amount <= 0) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please enter a valid payment amount')),
      );
      return;
    }

    setState(() {
      _isProcessing = true;
    });

    final apiClient = ref.read(apiClientProvider);

    try {
      final res = await apiClient.post(
        ApiEndpoints.razorpayOrder,
        data: {
          'amount': amount,
          'currency': 'INR',
          'projectCode': _projectCodeController.text.trim(),
          'description': 'MBD Solutions Advance Project Payment',
        },
      );

      if (res.statusCode == 200 && res.data != null && res.data['success'] == true) {
        setState(() {
          _createdOrder = Map<String, dynamic>.from(res.data['data']);
          _isProcessing = false;
        });

        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('Payment order initialized securely with backend.'),
              backgroundColor: AppColors.success,
            ),
          );
        }
      } else {
        setState(() {
          _isProcessing = false;
        });
      }
    } catch (e) {
      setState(() {
        _isProcessing = false;
      });
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Failed to generate payment order: ${e.toString()}')),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text('Payments & Invoices'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Security Notice Card
            CustomCard(
              color: AppColors.surfaceDark,
              border: Border.all(color: AppColors.primaryBlue.withOpacity(0.4)),
              child: const Row(
                children: [
                  Icon(Icons.security_rounded, color: AppColors.goldAccent, size: 28),
                  SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Secure Payment Gateway',
                          style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 14),
                        ),
                        SizedBox(height: 2),
                        Text(
                          'Transactions are generated via backend API. Zero payment secrets stored locally.',
                          style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 12),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),

            const Text(
              'Initiate Milestone Payment',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            CustomCard(
              child: Column(
                children: [
                  CustomTextField(
                    label: 'Project / Invoice Code',
                    hint: 'PRJ-2026-XXXX',
                    controller: _projectCodeController,
                  ),
                  const SizedBox(height: 14),
                  CustomTextField(
                    label: 'Payment Amount (₹ INR)',
                    hint: '2499',
                    controller: _amountController,
                    keyboardType: TextInputType.number,
                  ),
                  const SizedBox(height: 20),
                  CustomButton(
                    text: 'Generate Secure Razorpay Order',
                    icon: Icons.payment_rounded,
                    isLoading: _isProcessing,
                    onPressed: _initiatePaymentOrder,
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),

            if (_createdOrder != null) ...[
              CustomCard(
                color: AppColors.cardDark,
                border: Border.all(color: AppColors.success.withOpacity(0.5)),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          'RAZORPAY ORDER DETAILS',
                          style: TextStyle(color: AppColors.success, fontWeight: FontWeight.bold, fontSize: 12),
                        ),
                        StatusBadge(status: 'READY'),
                      ],
                    ),
                    const Divider(color: AppColors.borderDark, height: 20),
                    Text('Order ID: ${_createdOrder!['orderId']}', style: const TextStyle(color: Colors.white, fontSize: 13.5, fontWeight: FontWeight.w600)),
                    const SizedBox(height: 4),
                    Text('Receipt Ref: ${_createdOrder!['receipt']}', style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 12)),
                    const SizedBox(height: 4),
                    Text('Amount in Paise: ${_createdOrder!['amount']} (${_createdOrder!['currency']})', style: const TextStyle(color: AppColors.goldAccent, fontSize: 12)),
                  ],
                ),
              ),
              const SizedBox(height: 24),
            ],

            // Sample Invoice History
            const Text(
              'Payment History & Receipts',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            CustomCard(
              padding: const EdgeInsets.all(12),
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('PRJ-2026-1029 Advance Deposit', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 14)),
                          SizedBox(height: 2),
                          Text('18 Dec 2026 • Razorpay UPI', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 12)),
                        ],
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          const Text('₹2,499', style: TextStyle(color: AppColors.success, fontWeight: FontWeight.bold, fontSize: 15)),
                          const SizedBox(height: 2),
                          StatusBadge(status: 'PAID'),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
