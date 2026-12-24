import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mbd_mobile/core/widgets/custom_button.dart';
import 'package:mbd_mobile/core/widgets/status_badge.dart';

void main() {
  testWidgets('CustomButton renders text and responds to tap', (WidgetTester tester) async {
    bool tapped = false;

    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: CustomButton(
            text: 'Submit Requirement',
            onPressed: () {
              tapped = true;
            },
          ),
        ),
      ),
    );

    expect(find.text('Submit Requirement'), findsOneWidget);
    await tester.tap(find.text('Submit Requirement'));
    expect(tapped, true);
  });

  testWidgets('StatusBadge renders status text properly formatted', (WidgetTester tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        home: Scaffold(
          body: StatusBadge(status: 'IN_PROGRESS'),
        ),
      ),
    );

    expect(find.text('IN PROGRESS'), findsOneWidget);
  });
}
