import 'package:flutter/material.dart';

import '../theme/app_colors.dart';

class StatusBadge extends StatelessWidget {
  final String status;

  const StatusBadge({super.key, required this.status});

  @override
  Widget build(BuildContext context) {
    Color bg;
    Color text;

    switch (status.toUpperCase()) {
      case 'COMPLETED':
      case 'APPROVED':
      case 'PAID':
      case 'DELIVERED':
        bg = AppColors.success.withOpacity(0.15);
        text = AppColors.success;
        break;
      case 'IN_PROGRESS':
      case 'BUILDING':
      case 'REVIEW':
      case 'IN_REVIEW':
        bg = AppColors.info.withOpacity(0.15);
        text = AppColors.info;
        break;
      case 'SUBMITTED':
      case 'PENDING':
      case 'RECEIVED':
        bg = AppColors.warning.withOpacity(0.15);
        text = AppColors.warning;
        break;
      case 'CANCELLED':
      case 'FAILED':
      case 'REJECTED':
        bg = AppColors.danger.withOpacity(0.15);
        text = AppColors.danger;
        break;
      default:
        bg = AppColors.primaryBlue.withOpacity(0.15);
        text = AppColors.primaryBlue;
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: text.withOpacity(0.3), width: 1),
      ),
      child: Text(
        status.replaceAll('_', ' ').toUpperCase(),
        style: TextStyle(
          color: text,
          fontWeight: FontWeight.bold,
          fontSize: 11,
          letterSpacing: 0.5,
        ),
      ),
    );
  }
}
