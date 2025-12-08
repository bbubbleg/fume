class Store {
  final String id;
  final String name;
  final String? address;
  final double latitude;
  final double longitude;
  final String qrCode;
  final String? phone;
  final String? email;
  final String status;
  final String? imageUrl;
  final DateTime createdAt;

  Store({
    required this.id,
    required this.name,
    this.address,
    required this.latitude,
    required this.longitude,
    required this.qrCode,
    this.phone,
    this.email,
    required this.status,
    this.imageUrl,
    required this.createdAt,
  });

  factory Store.fromJson(Map<String, dynamic> json) {
    return Store(
      id: json['id'],
      name: json['name'],
      address: json['address'],
      latitude: (json['latitude'] as num).toDouble(),
      longitude: (json['longitude'] as num).toDouble(),
      qrCode: json['qr_code'],
      phone: json['phone'],
      email: json['email'],
      status: json['status'],
      imageUrl: json['image_url'],
      createdAt: DateTime.parse(json['created_at']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'address': address,
      'latitude': latitude,
      'longitude': longitude,
      'qr_code': qrCode,
      'phone': phone,
      'email': email,
      'status': status,
      'image_url': imageUrl,
      'created_at': createdAt.toIso8601String(),
    };
  }
}
