-- Add optional auth support columns for DNI-based login
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS birthdate date,
  ADD COLUMN IF NOT EXISTS email text;

-- Ensure DNI is unique to safely map to auth accounts
CREATE UNIQUE INDEX IF NOT EXISTS profiles_dni_unique ON profiles (dni);
