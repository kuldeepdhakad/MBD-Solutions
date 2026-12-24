import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/api/api_client.dart';
import '../../core/api/api_endpoints.dart';
import '../auth/auth_provider.dart';

class BuilderState {
  final bool isLoading;
  final bool isCalculating;
  final bool isSubmitting;
  final List<Map<String, dynamic>> projectTypes;
  final List<Map<String, dynamic>> modules;
  final Map<String, List<Map<String, dynamic>>> categories;

  // Selection state
  final Map<String, dynamic>? selectedProjectType;
  final List<String> selectedModuleIds;
  final Map<String, dynamic>? quoteData;
  final Map<String, dynamic>? submissionResult;
  final String? error;

  const BuilderState({
    this.isLoading = false,
    this.isCalculating = false,
    this.isSubmitting = false,
    this.projectTypes = const [],
    this.modules = const [],
    this.categories = const {},
    this.selectedProjectType,
    this.selectedModuleIds = const [],
    this.quoteData,
    this.submissionResult,
    this.error,
  });

  BuilderState copyWith({
    bool? isLoading,
    bool? isCalculating,
    bool? isSubmitting,
    List<Map<String, dynamic>>? projectTypes,
    List<Map<String, dynamic>>? modules,
    Map<String, List<Map<String, dynamic>>>? categories,
    Map<String, dynamic>? selectedProjectType,
    List<String>? selectedModuleIds,
    Map<String, dynamic>? quoteData,
    Map<String, dynamic>? submissionResult,
    String? error,
  }) {
    return BuilderState(
      isLoading: isLoading ?? this.isLoading,
      isCalculating: isCalculating ?? this.isCalculating,
      isSubmitting: isSubmitting ?? this.isSubmitting,
      projectTypes: projectTypes ?? this.projectTypes,
      modules: modules ?? this.modules,
      categories: categories ?? this.categories,
      selectedProjectType: selectedProjectType ?? this.selectedProjectType,
      selectedModuleIds: selectedModuleIds ?? this.selectedModuleIds,
      quoteData: quoteData ?? this.quoteData,
      submissionResult: submissionResult ?? this.submissionResult,
      error: error,
    );
  }
}

final builderProvider = StateNotifierProvider<BuilderNotifier, BuilderState>((ref) {
  final apiClient = ref.watch(apiClientProvider);
  return BuilderNotifier(apiClient);
});

class BuilderNotifier extends StateNotifier<BuilderState> {
  final ApiClient _apiClient;

  BuilderNotifier(this._apiClient) : super(const BuilderState());

  Future<void> fetchOptions() async {
    state = state.copyWith(isLoading: true, error: null);
    try {
      final res = await _apiClient.get(ApiEndpoints.builderOptions);
      if (res.statusCode == 200 && res.data != null && res.data['success'] == true) {
        final data = res.data['data'];
        final types = List<Map<String, dynamic>>.from(data['projectTypes'] ?? []);
        final mods = List<Map<String, dynamic>>.from(data['modules'] ?? []);

        Map<String, List<Map<String, dynamic>>> cats = {};
        if (data['categories'] is Map) {
          (data['categories'] as Map).forEach((k, v) {
            cats[k.toString()] = List<Map<String, dynamic>>.from(v);
          });
        }

        Map<String, dynamic>? defaultType = types.isNotEmpty ? types.first : null;

        state = state.copyWith(
          isLoading: false,
          projectTypes: types,
          modules: mods,
          categories: cats,
          selectedProjectType: defaultType,
        );

        if (defaultType != null) {
          await calculateQuote();
        }
      } else {
        state = state.copyWith(isLoading: false, error: 'Failed to load options');
      }
    } catch (e) {
      state = state.copyWith(isLoading: false, error: e.toString());
    }
  }

  void selectProjectType(Map<String, dynamic> type) {
    state = state.copyWith(selectedProjectType: type);
    calculateQuote();
  }

  void toggleModule(String moduleId) {
    final current = List<String>.from(state.selectedModuleIds);
    if (current.contains(moduleId)) {
      current.remove(moduleId);
    } else {
      current.add(moduleId);
    }
    state = state.copyWith(selectedModuleIds: current);
    calculateQuote();
  }

  Future<void> calculateQuote() async {
    if (state.selectedProjectType == null) return;
    state = state.copyWith(isCalculating: true);

    try {
      final slug = state.selectedProjectType!['slug'];
      final res = await _apiClient.post(
        ApiEndpoints.builderCalculateQuote,
        data: {
          'projectTypeSlug': slug,
          'selectedModuleIds': state.selectedModuleIds,
        },
      );

      if (res.statusCode == 200 && res.data != null && res.data['success'] == true) {
        state = state.copyWith(
          isCalculating: false,
          quoteData: Map<String, dynamic>.from(res.data['data']),
        );
      } else {
        state = state.copyWith(isCalculating: false);
      }
    } catch (e) {
      state = state.copyWith(isCalculating: false);
    }
  }

  Future<bool> submitProject({
    required String title,
    required String clientName,
    required String clientEmail,
    required String clientPhone,
    String? companyName,
    String? customRequirements,
    String? referenceUrls,
  }) async {
    state = state.copyWith(isSubmitting: true, error: null);

    try {
      final selectedModuleNames = state.modules
          .where((m) => state.selectedModuleIds.contains(m['id']))
          .map((m) => m['name'].toString())
          .toList();

      final estimatedPrice = state.quoteData?['estimatedTotal'] ?? state.selectedProjectType?['basePrice'] ?? 9999;
      final estimatedDays = state.quoteData?['estimatedDaysTotal'] ?? state.selectedProjectType?['baseDays'] ?? 14;
      final projectType = state.selectedProjectType?['name'] ?? 'Custom Software';

      final res = await _apiClient.post(
        ApiEndpoints.builderSubmit,
        data: {
          'title': title.trim(),
          'clientName': clientName.trim(),
          'clientEmail': clientEmail.trim(),
          'clientPhone': clientPhone.trim(),
          'companyName': companyName?.trim(),
          'projectType': projectType,
          'selectedModules': selectedModuleNames,
          'customRequirements': customRequirements?.trim(),
          'referenceUrls': referenceUrls?.trim(),
          'estimatedPrice': estimatedPrice,
          'estimatedDays': estimatedDays,
        },
      );

      if ((res.statusCode == 200 || res.statusCode == 201) && res.data != null) {
        final data = Map<String, dynamic>.from(res.data);
        state = state.copyWith(
          isSubmitting: false,
          submissionResult: data,
        );
        return true;
      }

      state = state.copyWith(isSubmitting: false, error: 'Project submission failed');
      return false;
    } on ApiException catch (e) {
      state = state.copyWith(isSubmitting: false, error: e.message);
      return false;
    } catch (e) {
      state = state.copyWith(isSubmitting: false, error: 'An unexpected error occurred during submission');
      return false;
    }
  }

  void resetSubmission() {
    state = state.copyWith(submissionResult: null, error: null);
  }
}
