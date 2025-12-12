-- Insertar usuario de prueba
INSERT INTO auth.users (id, email) VALUES
('123e4567-e89b-12d3-a456-426614174000', 'test@example.com');

INSERT INTO profiles (id, dni, full_name, email, birthdate, total_points) VALUES
('123e4567-e89b-12d3-a456-426614174000', '0801199900001', 'Usuario de Prueba', 'test@example.com', '1999-01-01', 50);
