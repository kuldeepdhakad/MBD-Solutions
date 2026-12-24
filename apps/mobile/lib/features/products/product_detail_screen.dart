import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../../core/widgets/custom_card.dart';

class ProductDetailScreen extends StatelessWidget {
  final String productId;
  final Map<String, dynamic>? productData;

  const ProductDetailScreen({
    super.key,
    required this.productId,
    this.productData,
  });

  @override
  Widget build(BuildContext context) {
    final product = productData ?? {
      'name': 'DoctorCare Pro',
      'tagline': 'Enterprise Healthcare Suite',
      'category': 'Healthcare',
      'price': 14999,
      'description': 'Advanced medical record, prescription, OPD/IPD, and clinic billing platform engineered for hospitals and modern clinics.',
      'features': ['Appointment Booking', 'Patient EMR', 'OPD / IPD Billing', 'Pharmacy & Lab', 'WhatsApp Reminders', 'Analytics & Reports'],
    };

    final features = (product['features'] is List) ? List<String>.from(product['features']) : <String>[];

    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: Text(product['name'] ?? 'Product Details'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header Banner
            CustomCard(
              color: AppColors.surfaceDark,
              border: Border.all(color: AppColors.primaryBlue.withOpacity(0.5)),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                    decoration: BoxDecoration(
                      color: AppColors.primaryBlue.withOpacity(0.2),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Text(
                      product['category'] ?? 'Product',
                      style: const TextStyle(color: AppColors.primaryBlue, fontWeight: FontWeight.bold, fontSize: 11),
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    product['name'] ?? '',
                    style: const TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    product['tagline'] ?? '',
                    style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 14),
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      const Text('Starting from ', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13)),
                      Text(
                        '₹${product['price'] ?? '9,999'}',
                        style: const TextStyle(color: AppColors.goldAccent, fontSize: 20, fontWeight: FontWeight.bold),
                      ),
                      const Text(' / license', style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13)),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),

            const Text(
              'Product Overview',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Text(
              product['description'] ?? '',
              style: const TextStyle(color: AppColors.textSecondaryDark, fontSize: 14, height: 1.5),
            ),
            const SizedBox(height: 24),

            const Text(
              'Included Key Features',
              style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 12),
            ListView.separated(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: features.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (context, index) {
                return CustomCard(
                  padding: const EdgeInsets.all(12),
                  child: Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(6),
                        decoration: BoxDecoration(
                          color: AppColors.success.withOpacity(0.15),
                          shape: BoxShape.circle,
                        ),
                        child: const Icon(Icons.check, color: AppColors.success, size: 16),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          features[index],
                          style: const TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w500),
                        ),
                      ),
                    ],
                  ),
                );
              },
            ),
            const SizedBox(height: 32),

            // Action CTAs
            CustomButton(
              text: 'Request Custom Deployment',
              icon: Icons.rocket_launch,
              onPressed: () => context.go('/builder'),
            ),
            const SizedBox(height: 12),
            CustomButton(
              text: 'Speak with Product Specialist',
              isOutlined: true,
              icon: Icons.phone,
              onPressed: () => context.push('/support'),
            ),
          ],
        ),
      ),
    );
  }
}
