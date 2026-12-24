import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/api/api_endpoints.dart';
import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_card.dart';
import '../auth/auth_provider.dart';

class ProductsScreen extends ConsumerStatefulWidget {
  const ProductsScreen({super.key});

  @override
  ConsumerState<ProductsScreen> createState() => _ProductsScreenState();
}

class _ProductsScreenState extends ConsumerState<ProductsScreen> {
  bool _isLoading = false;
  List<Map<String, dynamic>> _products = [];
  String _searchQuery = '';

  @override
  void initState() {
    super.initState();
    _fetchProducts();
  }

  Future<void> _fetchProducts() async {
    setState(() {
      _isLoading = true;
    });

    final apiClient = ref.read(apiClientProvider);

    try {
      final res = await apiClient.get(ApiEndpoints.products);
      if (res.statusCode == 200 && res.data != null) {
        List items = [];
        if (res.data is List) {
          items = res.data;
        } else if (res.data is Map && res.data['data'] is List) {
          items = res.data['data'];
        }

        if (items.isNotEmpty) {
          setState(() {
            _products = items.map((e) => Map<String, dynamic>.from(e)).toList();
            _isLoading = false;
          });
          return;
        }
      }
    } catch (_) {}

    // Fallback static high quality catalog if DB API is empty/unseeded
    setState(() {
      _products = [
        {
          'id': 'p1',
          'name': 'DoctorCare Pro',
          'slug': 'doctorcare-pro',
          'tagline': 'Complete Hospital, Clinic & Health Records Platform',
          'description': 'End-to-end OPD/IPD management, doctor appointments, digital prescriptions, lab reporting, and pharmacy billing.',
          'price': 14999,
          'category': 'Healthcare',
          'features': ['Appointment Booking', 'Patient Records (EMR)', 'Billing & Invoicing', 'Lab & Pharmacy Module', 'WhatsApp Alerts'],
          'isFeatured': true,
        },
        {
          'id': 'p2',
          'name': 'FitZone Pro',
          'slug': 'fitzone-pro',
          'tagline': 'Smart Gym & Fitness Management Suite',
          'description': 'Manage member subscriptions, attendance, trainer assignments, workout routines, and automated renewal reminders.',
          'price': 9999,
          'category': 'Fitness',
          'features': ['Member Management', 'Biometric & QR Attendance', 'Renewal Reminders', 'Trainer Schedules', 'Financial Reports'],
          'isFeatured': true,
        },
        {
          'id': 'p3',
          'name': 'FoodHub SaaS',
          'slug': 'foodhub-saas',
          'tagline': 'Digital Restaurant Menu & Online Ordering',
          'description': 'Digital QR code menus, table ordering, KDS (Kitchen Display System), inventory control, and multi-branch POS.',
          'price': 12499,
          'category': 'Restaurant',
          'features': ['QR Code Digital Menu', 'Live Kitchen Display', 'POS Billing', 'Inventory Tracking', 'Analytics Dashboard'],
          'isFeatured': true,
        },
        {
          'id': 'p4',
          'name': 'MBD Enterprise ERP',
          'slug': 'enterprise-erp',
          'tagline': 'Integrated Enterprise Resource Planning',
          'description': 'Streamline operations, human resources, payroll, inventory, supplier accounting, and real-time executive reporting.',
          'price': 29999,
          'category': 'Enterprise',
          'features': ['HR & Payroll', 'Inventory Management', 'Accounting & Invoices', 'Supplier Management', 'Executive BI Reports'],
          'isFeatured': true,
        },
      ];
      _isLoading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    final filtered = _products.where((p) {
      final name = p['name'].toString().toLowerCase();
      final tagline = (p['tagline'] ?? '').toString().toLowerCase();
      final query = _searchQuery.toLowerCase();
      return name.contains(query) || tagline.contains(query);
    }).toList();

    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      appBar: AppBar(
        title: const Text('MBD Products Catalog'),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            onPressed: _fetchProducts,
          ),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
        child: Column(
          children: [
            // Search Input
            TextField(
              onChanged: (val) {
                setState(() {
                  _searchQuery = val;
                });
              },
              style: const TextStyle(color: Colors.white),
              decoration: InputDecoration(
                hintText: 'Search DoctorCare, FitZone, FoodHub...',
                prefixIcon: const Icon(Icons.search, color: AppColors.textSecondaryDark),
                fillColor: AppColors.surfaceDark,
                filled: true,
                contentPadding: const EdgeInsets.symmetric(vertical: 12),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                  borderSide: const BorderSide(color: AppColors.borderDark),
                ),
              ),
            ),
            const SizedBox(height: 16),
            Expanded(
              child: _isLoading
                  ? const Center(child: CircularProgressIndicator())
                  : filtered.isEmpty
                      ? const Center(
                          child: Text(
                            'No products match your search.',
                            style: TextStyle(color: AppColors.textSecondaryDark),
                          ),
                        )
                      : ListView.separated(
                          itemCount: filtered.length,
                          separatorBuilder: (_, __) => const SizedBox(height: 16),
                          itemBuilder: (context, index) {
                            final product = filtered[index];
                            final features = (product['features'] is List) ? List<String>.from(product['features']) : <String>[];

                            return CustomCard(
                              onTap: () => context.push('/product-detail/${product['id']}', extra: product),
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                    children: [
                                      Container(
                                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                                        decoration: BoxDecoration(
                                          color: AppColors.primaryBlue.withOpacity(0.15),
                                          borderRadius: BorderRadius.circular(8),
                                        ),
                                        child: Text(
                                          product['category'] ?? 'Software',
                                          style: const TextStyle(
                                            color: AppColors.primaryBlue,
                                            fontWeight: FontWeight.bold,
                                            fontSize: 11,
                                          ),
                                        ),
                                      ),
                                      Text(
                                        '₹${product['price'] ?? 'Contact'}',
                                        style: const TextStyle(
                                          color: AppColors.goldAccent,
                                          fontSize: 16,
                                          fontWeight: FontWeight.bold,
                                        ),
                                      ),
                                    ],
                                  ),
                                  const SizedBox(height: 10),
                                  Text(
                                    product['name'] ?? '',
                                    style: const TextStyle(
                                      color: Colors.white,
                                      fontSize: 18,
                                      fontWeight: FontWeight.bold,
                                    ),
                                  ),
                                  const SizedBox(height: 4),
                                  Text(
                                    product['tagline'] ?? '',
                                    style: const TextStyle(
                                      color: AppColors.textSecondaryDark,
                                      fontSize: 13,
                                      fontWeight: FontWeight.w500,
                                    ),
                                  ),
                                  const SizedBox(height: 12),
                                  Text(
                                    product['description'] ?? '',
                                    maxLines: 2,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(
                                      color: AppColors.textSecondaryDark,
                                      fontSize: 12.5,
                                      height: 1.4,
                                    ),
                                  ),
                                  if (features.isNotEmpty) ...[
                                    const SizedBox(height: 14),
                                    Wrap(
                                      spacing: 8,
                                      runSpacing: 6,
                                      children: features.take(3).map((f) {
                                        return Container(
                                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                                          decoration: BoxDecoration(
                                            color: AppColors.surfaceDark,
                                            borderRadius: BorderRadius.circular(6),
                                            border: Border.all(color: AppColors.borderDark),
                                          ),
                                          child: Row(
                                            mainAxisSize: MainAxisSize.min,
                                            children: [
                                              const Icon(Icons.check, size: 12, color: AppColors.success),
                                              const SizedBox(width: 4),
                                              Text(
                                                f,
                                                style: const TextStyle(color: Colors.white, fontSize: 11),
                                              ),
                                            ],
                                          ),
                                        );
                                      }).toList(),
                                    ),
                                  ],
                                ],
                              ),
                            );
                          },
                        ),
            ),
          ],
        ),
      ),
    );
  }
}
