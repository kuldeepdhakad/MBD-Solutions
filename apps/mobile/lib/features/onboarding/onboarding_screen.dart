import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_colors.dart';
import '../../core/widgets/custom_button.dart';
import '../auth/auth_provider.dart';

class OnboardingScreen extends ConsumerStatefulWidget {
  const OnboardingScreen({super.key});

  @override
  ConsumerState<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends ConsumerState<OnboardingScreen> {
  final PageController _pageController = PageController();
  int _currentPage = 0;

  final List<Map<String, String>> _pages = [
    {
      'title': 'Innovative Digital Solutions',
      'subtitle': 'Build high-performance web and mobile applications tailored to your business needs with MBD Solutions.',
      'icon': 'code_rounded',
    },
    {
      'title': 'Turnkey Enterprise Software',
      'subtitle': 'Explore our ready-to-deploy platforms like DoctorCare Pro, FitZone Pro, FoodHub SaaS & Custom ERPs.',
      'icon': 'apps_rounded',
    },
    {
      'title': 'Instant Project Builder',
      'subtitle': 'Select modules, calculate real-time quotations, track development milestones and connect with developers.',
      'icon': 'rocket_launch_rounded',
    },
  ];

  Future<void> _completeOnboarding(String route) async {
    final storage = ref.read(secureStorageProvider);
    await storage.setOnboardingCompleted(true);
    if (!mounted) return;
    context.go(route);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.backgroundDark,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
          child: Column(
            children: [
              // Header Skip Button
              Align(
                alignment: Alignment.centerRight,
                child: TextButton(
                  onPressed: () => _completeOnboarding('/home'),
                  child: const Text(
                    'Skip',
                    style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 14),
                  ),
                ),
              ),
              Expanded(
                child: PageView.builder(
                  controller: _pageController,
                  onPageChanged: (index) {
                    setState(() {
                      _currentPage = index;
                    });
                  },
                  itemCount: _pages.length,
                  itemBuilder: (context, index) {
                    final item = _pages[index];
                    return Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Container(
                          height: 120,
                          width: 120,
                          decoration: BoxDecoration(
                            color: AppColors.surfaceDark,
                            shape: BoxShape.circle,
                            border: Border.all(color: AppColors.primaryBlue.withOpacity(0.4), width: 2),
                            boxShadow: [
                              BoxShadow(
                                color: AppColors.primaryBlue.withOpacity(0.25),
                                blurRadius: 20,
                              ),
                            ],
                          ),
                          child: Icon(
                            _getIconData(item['icon']!),
                            size: 56,
                            color: AppColors.goldAccent,
                          ),
                        ),
                        const SizedBox(height: 36),
                        Text(
                          item['title']!,
                          textAlign: TextAlign.center,
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 24,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        const SizedBox(height: 16),
                        Text(
                          item['subtitle']!,
                          textAlign: TextAlign.center,
                          style: const TextStyle(
                            color: AppColors.textSecondaryDark,
                            fontSize: 14.5,
                            height: 1.5,
                          ),
                        ),
                      ],
                    );
                  },
                ),
              ),
              // Page Indicators
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: List.generate(
                  _pages.length,
                  (index) => AnimatedContainer(
                    duration: const Duration(milliseconds: 300),
                    margin: const EdgeInsets.symmetric(horizontal: 4),
                    height: 8,
                    width: _currentPage == index ? 24 : 8,
                    decoration: BoxDecoration(
                      color: _currentPage == index ? AppColors.primaryBlue : AppColors.borderDark,
                      borderRadius: BorderRadius.circular(4),
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 32),
              // CTA Buttons
              CustomButton(
                text: 'Get Started (Register)',
                onPressed: () => _completeOnboarding('/register'),
              ),
              const SizedBox(height: 12),
              CustomButton(
                text: 'Login to Account',
                isOutlined: true,
                onPressed: () => _completeOnboarding('/login'),
              ),
              const SizedBox(height: 12),
              TextButton(
                onPressed: () => _completeOnboarding('/home'),
                child: const Text(
                  'Continue as Guest',
                  style: TextStyle(color: AppColors.textSecondaryDark, fontSize: 13.5),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  IconData _getIconData(String iconName) {
    switch (iconName) {
      case 'code_rounded':
        return Icons.code_rounded;
      case 'apps_rounded':
        return Icons.apps_rounded;
      case 'rocket_launch_rounded':
        return Icons.rocket_launch_rounded;
      default:
        return Icons.star_rounded;
    }
  }
}
