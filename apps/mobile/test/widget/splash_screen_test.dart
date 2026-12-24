import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mbd_mobile/features/splash/splash_screen.dart';

void main() {
  testWidgets('SplashScreen displays brand title and subtitle', (WidgetTester tester) async {
    await tester.pumpWidget(
      const ProviderScope(
        child: MaterialApp(
          home: SplashScreen(),
        ),
      ),
    );

    expect(find.text('MBD SOLUTIONS'), findsOneWidget);
    expect(find.text('Enterprise Software & Mobile Architecture'), findsOneWidget);

    await tester.pump(const Duration(milliseconds: 1600));
  });
}
