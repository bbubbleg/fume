class SupabaseConfig {
  static const String supabaseUrl = String.fromEnvironment(
    'SUPABASE_URL',
    defaultValue: 'https://xvvebfggpkqsewyahhre.supabase.co',
  );

  static const String supabaseAnonKey = String.fromEnvironment(
    'SUPABASE_ANON_KEY',
    defaultValue:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2dmViZmdncGtxc2V3eWFoaHJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5Mzk1MjYsImV4cCI6MjA3NTUxNTUyNn0.K_VqUpgW9Qr_DRqtXNU3HkqYJAkpChfglTs0UYgguyI',
  );
}
