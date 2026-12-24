import 'package:flutter_test/flutter_test.dart';
import 'package:mbd_mobile/features/builder/builder_provider.dart';

void main() {
  group('BuilderState Unit Tests', () {
    test('Initial BuilderState defaults are correct', () {
      const state = BuilderState();
      expect(state.isLoading, false);
      expect(state.isCalculating, false);
      expect(state.isSubmitting, false);
      expect(state.projectTypes, isEmpty);
      expect(state.modules, isEmpty);
      expect(state.selectedModuleIds, isEmpty);
      expect(state.quoteData, isNull);
    });

    test('BuilderState copyWith updates fields properly', () {
      const state = BuilderState();
      final updated = state.copyWith(
        isLoading: true,
        selectedModuleIds: ['mod-1', 'mod-2'],
      );

      expect(updated.isLoading, true);
      expect(updated.selectedModuleIds, ['mod-1', 'mod-2']);
      expect(updated.projectTypes, isEmpty);
    });
  });
}
