import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/api/api_client.dart';
import '../../core/api/api_endpoints.dart';
import '../auth/auth_provider.dart';

class ProjectsState {
  final bool isLoading;
  final List<Map<String, dynamic>> projects;
  final String? error;

  const ProjectsState({
    this.isLoading = false,
    this.projects = const [],
    this.error,
  });

  ProjectsState copyWith({
    bool? isLoading,
    List<Map<String, dynamic>>? projects,
    String? error,
  }) {
    return ProjectsState(
      isLoading: isLoading ?? this.isLoading,
      projects: projects ?? this.projects,
      error: error,
    );
  }
}

final projectsProvider = StateNotifierProvider<ProjectsNotifier, ProjectsState>((ref) {
  final apiClient = ref.watch(apiClientProvider);
  return ProjectsNotifier(apiClient);
});

class ProjectsNotifier extends StateNotifier<ProjectsState> {
  final ApiClient _apiClient;

  ProjectsNotifier(this._apiClient) : super(const ProjectsState());

  Future<void> fetchMyProjects() async {
    state = state.copyWith(isLoading: true, error: null);

    try {
      final res = await _apiClient.get(ApiEndpoints.builderMyProjects);
      if (res.statusCode == 200 && res.data != null && res.data['success'] == true) {
        final list = List<Map<String, dynamic>>.from(res.data['data'] ?? []);
        state = state.copyWith(isLoading: false, projects: list);
      } else {
        state = state.copyWith(isLoading: false, projects: []);
      }
    } on ApiException catch (e) {
      state = state.copyWith(isLoading: false, error: e.message);
    } catch (e) {
      state = state.copyWith(isLoading: false, error: 'Failed to load projects');
    }
  }
}
