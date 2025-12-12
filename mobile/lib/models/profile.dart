class Profile {
  final String id;
  final String fullName;
  final String? dni;
  final String? email;
  final int totalPoints;
  final String status;

  Profile({
    required this.id,
    required this.fullName,
    this.dni,
    this.email,
    required this.totalPoints,
    required this.status,
  });

  factory Profile.fromJson(Map<String, dynamic> json) {
    return Profile(
      id: json['id'] as String,
      fullName: json['full_name'] as String? ?? 'Usuario',
      dni: json['dni'] as String?,
      email: json['email'] as String?,
      totalPoints: json['total_points'] as int? ?? 0,
      status: json['status'] as String? ?? 'active',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'full_name': fullName,
      'dni': dni,
      'email': email,
      'total_points': totalPoints,
      'status': status,
    };
  }
}
