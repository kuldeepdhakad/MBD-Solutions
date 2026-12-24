import 'package:flutter_test/flutter_test.dart';
import 'package:mbd_mobile/features/auth/auth_provider.dart';

void main() {
  group('AuthState Unit Tests', () {
    test('Initial AuthState is unauthenticated and not loading', () {
      const state = AuthState();
      expect(state.isLoading, false);
      expect(state.isAuthenticated, false);
      expect(state.user, isNull);
      expect(state.errorMessage, isNull);
    });

    test('AuthState copyWith maintains state immutability', () {
      const state = AuthState();
      final updated = state.copyWith(
        isAuthenticated: true,
        user: {'id': 'usr_1', 'name': 'Kuldeep Dhakad', 'email': 'admin@monbaidhakad.in'},
      );

      expect(updated.isAuthenticated, true);
      expect(updated.user?['name'], 'Kuldeep Dhakad');
      expect(updated.errorMessage, isNull);
    });
  });
}
