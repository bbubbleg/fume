import 'package:flutter/material.dart';
import '../../services/supabase/supabase_service.dart';
import '../../models/profile.dart';
import '../qr/qr_scanner_screen.dart';
import '../profile/profile_screen.dart';
// import 'package:supabase_flutter/supabase_flutter.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  Profile? _profile;
  bool _isLoading = true;
  List<Map<String, dynamic>> _rewards = [];
  List<Map<String, dynamic>> _history = [];
  int _currentIndex = 0;

  @override
  void initState() {
    super.initState();
    _loadInitialData();
  }

  Future<void> _loadInitialData() async {
    setState(() => _isLoading = true);
    try {
      final user = SupabaseService.currentUser;
      if (user != null) {
        final data = await SupabaseService.client
            .from('profiles')
            .select()
            .eq('id', user.id)
            .single();

        _profile = Profile.fromJson(data);

        await Future.wait([
          _loadAvailableRewards(),
          _loadHistory(),
        ]);

        setState(() {
          _isLoading = false;
        });
      }
    } catch (e) {
      setState(() => _isLoading = false);
    }
  }

  Future<void> _loadAvailableRewards() async {
    final user = SupabaseService.currentUser;
    if (user == null) return;
    // Fetch rewards available globally (could be per store later)
    final rows = await SupabaseService.client
        .from('rewards')
        .select('id,name,type,points_required,image_url,status')
        .eq('status', 'active')
        .order('points_required');
    _rewards = List<Map<String, dynamic>>.from(rows);
  }

  Future<void> _loadHistory() async {
    final user = SupabaseService.currentUser;
    if (user == null) return;
    // Pull recent points history
    final pointsRows = await SupabaseService.client
        .from('points_history')
        .select('points_delta,reason,created_at')
        .eq('user_id', user.id)
        .order('created_at', ascending: false)
        .limit(10);

    // Pull recent recycle logs
    final recycleRows = await SupabaseService.client
        .from('recycle_logs')
        .select('product_id,reward_won,created_at')
        .eq('user_id', user.id)
        .order('created_at', ascending: false)
        .limit(10);

    final merged = [
      ...List<Map<String, dynamic>>.from(pointsRows).map((e) => {
            'type': 'points',
            'created_at': e['created_at'],
            'title': (e['points_delta'] ?? 0) >= 0
                ? 'Puntos +${e['points_delta']}'
                : 'Puntos ${e['points_delta']}',
            'subtitle': e['reason'] ?? 'Transacción de puntos',
          }),
      ...List<Map<String, dynamic>>.from(recycleRows).map((e) => {
            'type': 'recycle',
            'created_at': e['created_at'],
            'title': e['reward_won'] != null
                ? 'Reciclaje + Premio'
                : 'Reciclaje registrado',
            'subtitle': e['product_id'] != null
                ? 'Producto: ${e['product_id']}'
                : 'Actividad registrada',
          }),
    ];

    merged.sort((a, b) {
      final ad = DateTime.tryParse(a['created_at'] ?? '') ??
          DateTime.fromMillisecondsSinceEpoch(0);
      final bd = DateTime.tryParse(b['created_at'] ?? '') ??
          DateTime.fromMillisecondsSinceEpoch(0);
      return bd.compareTo(ad);
    });
    _history = merged.take(10).toList();
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return const Scaffold(
        body: Center(child: CircularProgressIndicator()),
      );
    }

    final screens = [
      _buildDashboard(),
      const QRScannerScreen(),
      ProfileScreen(profile: _profile),
    ];

    return Scaffold(
      body: IndexedStack(
        index: _currentIndex,
        children: screens,
      ),
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _currentIndex,
        onTap: (index) => setState(() => _currentIndex = index),
        selectedItemColor: const Color(0xFF2563EB),
        items: const [
          BottomNavigationBarItem(
            icon: Icon(Icons.home),
            label: 'Inicio',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.qr_code_scanner),
            label: 'Escanear',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.person),
            label: 'Perfil',
          ),
        ],
      ),
    );
  }

  Widget _buildDashboard() {
    final points = _profile?.totalPoints ?? 0;

    return SafeArea(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Welcome header
            Text(
              'Hola, ${_profile?.fullName ?? 'Usuario'}',
              style: const TextStyle(
                fontSize: 22,
                fontWeight: FontWeight.w700,
              ),
            ),
            const SizedBox(height: 6),
            Text(
              'Bienvenido a FUMÉ',
              style: TextStyle(
                fontSize: 13,
                color: Colors.black54,
              ),
            ),
            const SizedBox(height: 12),
            _SectionTitle('Tu resumen'),
            const SizedBox(height: 8),

            // Points Card
            _PointsCard(
                points: points,
                onScan: () => setState(() => _currentIndex = 1)),
            const SizedBox(height: 16),

            _SectionTitle('Recompensas disponibles'),
            const SizedBox(height: 8),
            _RewardsList(rewards: _rewards, userPoints: points),
            const SizedBox(height: 16),

            _SectionTitle('Actividad reciente'),
            const SizedBox(height: 8),
            _HistoryList(history: _history),
          ],
        ),
      ),
    );
  }

  // Deprecated helpers removed as design was refactored
}

class _SectionTitle extends StatelessWidget {
  final String title;
  const _SectionTitle(this.title);

  @override
  Widget build(BuildContext context) {
    return Text(
      title,
      style: const TextStyle(
        fontSize: 16,
        fontWeight: FontWeight.w700,
      ),
    );
  }
}

class _PointsCard extends StatelessWidget {
  final int points;
  final VoidCallback onScan;
  const _PointsCard({required this.points, required this.onScan});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: Colors.grey[200]!),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.04),
            blurRadius: 8,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'Puntos acumulados',
            style: TextStyle(fontSize: 12, color: Colors.black54),
          ),
          const SizedBox(height: 6),
          Text(
            '$points',
            style: const TextStyle(
              fontSize: 32,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 12),
          ClipRRect(
            borderRadius: BorderRadius.circular(6),
            child: LinearProgressIndicator(
              value: (points % 200) / 200,
              minHeight: 8,
              backgroundColor: Colors.grey[200],
              valueColor:
                  const AlwaysStoppedAnimation<Color>(Color(0xFF2563EB)),
            ),
          ),
          const SizedBox(height: 6),
          // 50/100/150 markers
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: const [
              _Tick(label: '50'),
              _Tick(label: '100'),
              _Tick(label: '150'),
            ],
          ),
          const SizedBox(height: 12),
          SizedBox(
            width: double.infinity,
            height: 44,
            child: ElevatedButton(
              onPressed: onScan,
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF2563EB),
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(10),
                ),
                elevation: 0,
              ),
              child: const Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.qr_code_scanner, size: 20),
                  SizedBox(width: 8),
                  Text(
                    'Canjear puntos',
                    style: TextStyle(fontSize: 15, fontWeight: FontWeight.w600),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _RewardsList extends StatelessWidget {
  final List<Map<String, dynamic>> rewards;
  final int userPoints;
  const _RewardsList({required this.rewards, required this.userPoints});

  @override
  Widget build(BuildContext context) {
    if (rewards.isEmpty) {
      return _EmptyCard(message: 'No hay recompensas disponibles.');
    }
    return Column(
      children: rewards.map((r) {
        final canRedeem = (r['points_required'] ?? 0) <= userPoints;
        return Container(
          margin: const EdgeInsets.only(bottom: 8),
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: Colors.grey[200]!),
          ),
          child: Row(
            children: [
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  color: Colors.grey[100],
                  borderRadius: BorderRadius.circular(10),
                ),
                child:
                    const Icon(Icons.card_giftcard, color: Color(0xFF2563EB)),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      r['name'] ?? 'Recompensa',
                      style: const TextStyle(
                          fontSize: 15, fontWeight: FontWeight.w600),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      '${r['points_required'] ?? 0} pts',
                      style:
                          const TextStyle(fontSize: 12, color: Colors.black54),
                    ),
                  ],
                ),
              ),
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                decoration: BoxDecoration(
                  color: canRedeem ? const Color(0xFF10B981) : Colors.grey[200],
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Text(
                  canRedeem ? 'Disponible' : 'Insuficiente',
                  style: TextStyle(
                    color: canRedeem ? Colors.white : Colors.black54,
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
            ],
          ),
        );
      }).toList(),
    );
  }
}

class _HistoryList extends StatelessWidget {
  final List<Map<String, dynamic>> history;
  const _HistoryList({required this.history});

  @override
  Widget build(BuildContext context) {
    if (history.isEmpty) {
      return _EmptyCard(message: 'Sin actividad reciente.');
    }
    return Column(
      children: history.map((h) {
        return Container(
          margin: const EdgeInsets.only(bottom: 8),
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: Colors.grey[200]!),
          ),
          child: Row(
            children: [
              Icon(
                h['type'] == 'points' ? Icons.trending_up : Icons.recycling,
                color: const Color(0xFF2563EB),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      h['title'] ?? 'Actividad',
                      style: const TextStyle(
                          fontSize: 15, fontWeight: FontWeight.w600),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      h['subtitle'] ?? '',
                      style:
                          const TextStyle(fontSize: 12, color: Colors.black54),
                    ),
                  ],
                ),
              ),
            ],
          ),
        );
      }).toList(),
    );
  }
}

class _EmptyCard extends StatelessWidget {
  final String message;
  const _EmptyCard({required this.message});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: Colors.grey[200]!),
      ),
      child: Row(
        children: [
          const Icon(Icons.info_outline, color: Colors.black45),
          const SizedBox(width: 10),
          Expanded(
            child: Text(
              message,
              style: const TextStyle(fontSize: 13, color: Colors.black54),
            ),
          ),
        ],
      ),
    );
  }
}

class _Tick extends StatelessWidget {
  final String label;
  const _Tick({required this.label});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          width: 2,
          height: 10,
          decoration: BoxDecoration(
            color: Colors.black26,
            borderRadius: BorderRadius.circular(2),
          ),
        ),
        const SizedBox(height: 4),
        Text(
          label,
          style: const TextStyle(fontSize: 11, color: Colors.black54),
        ),
      ],
    );
  }
}
