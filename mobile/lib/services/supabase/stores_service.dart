import 'package:supabase_flutter/supabase_flutter.dart';
import '../../models/store.dart';
import 'supabase_service.dart';

class StoresService {
  final _supabase = SupabaseService.client;

  Future<List<Store>> getAllStores() async {
    final response = await _supabase
        .from('stores')
        .select()
        .eq('status', 'active')
        .order('name');

    return (response as List).map((json) => Store.fromJson(json)).toList();
  }

  Future<List<Store>> getNearbyStores({
    required double latitude,
    required double longitude,
    int radiusMeters = 5000,
  }) async {
    final response = await _supabase.rpc('get_nearby_stores', params: {
      'user_lat': latitude,
      'user_lng': longitude,
      'radius_meters': radiusMeters,
    });

    return (response as List).map((json) => Store.fromJson(json)).toList();
  }

  Future<Store> getStoreById(String id) async {
    final response = await _supabase
        .from('stores')
        .select()
        .eq('id', id)
        .single();

    return Store.fromJson(response);
  }
}
