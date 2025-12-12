# Script SQL para Supabase

## Instrucciones

1. Ve a tu proyecto de Supabase: https://app.supabase.com
2. Selecciona tu proyecto
3. Ve a **SQL Editor** en el sidebar
4. Copia y pega el siguiente script en el editor
5. Ejecuta el script

## Script SQL

```sql
-- Tabla para configuración de la página de inicio (landing page)
CREATE TABLE IF NOT EXISTS landing_page_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Hero Section
  hero_image_url TEXT,
  hero_alt_text TEXT DEFAULT 'Programa de reciclaje FUMÉ',

  -- Problema Section
  problem_text_1 TEXT DEFAULT 'Otros fabricantes de cigarrillos electrónicos no brindan a los consumidores instrucciones claras sobre cómo manejar adecuadamente los desechos de los cigarrillos electrónicos. Dejan la responsabilidad de descubrir cómo deshacerse de los cigarrillos electrónicos de manera segura al consumidor.',
  problem_text_2 TEXT DEFAULT 'Un vaporizador, al igual que un teléfono celular, contiene una placa de circuito conteniendo Aluminio y Litio. Debido a esto, los cigarrillos electrónicos desechables no deben tirarse a la basura.',

  -- Solución Section
  solution_text_1 TEXT DEFAULT 'FUMÉ colocará cajas de reciclaje en todos los puntos de venta, en la cual nuestros clientes podrán colocar sus FUMÉs vacíos para ser reciclados.',
  solution_text_2 TEXT DEFAULT 'La empresa de reciclaje especializada recolectarán las cajas conteniendo las baterías, y de ellas separarán el cobalto, sales de litio, acero inoxidable, cobre, aluminio y plástico.',

  -- Rewards Section
  rewards_text_1 TEXT DEFAULT '¡Ganá reciclando con nosotros! Por cada FUMÉ o cigarro electrónico que recicles, recibirás una oportunidad para ganar premios al instante en nuestra ruleta interactiva o acumular puntos para canjear recompensas.',
  rewards_text_2 TEXT DEFAULT 'El lanzamiento de este nuevo programa de reciclaje es una solución proactiva para tratar de proteger el medio ambiente contra los desechos plásticos, peligrosos y electrónicos presentes en los dispositivos.',

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_by UUID REFERENCES auth.users(id)
);

-- Agregar comentarios a la tabla
COMMENT ON TABLE landing_page_config IS 'Configuración de la página de inicio (landing page) del cliente web';
COMMENT ON COLUMN landing_page_config.hero_image_url IS 'URL de la imagen principal del hero section';
COMMENT ON COLUMN landing_page_config.hero_alt_text IS 'Texto alternativo para la imagen del hero (accesibilidad)';
COMMENT ON COLUMN landing_page_config.problem_text_1 IS 'Primer párrafo de la sección PROBLEMA';
COMMENT ON COLUMN landing_page_config.problem_text_2 IS 'Segundo párrafo de la sección PROBLEMA';
COMMENT ON COLUMN landing_page_config.solution_text_1 IS 'Primer párrafo de la sección SOLUCIÓN';
COMMENT ON COLUMN landing_page_config.solution_text_2 IS 'Segundo párrafo de la sección SOLUCIÓN';
COMMENT ON COLUMN landing_page_config.rewards_text_1 IS 'Primer párrafo de la sección GANÁ RECICLANDO';
COMMENT ON COLUMN landing_page_config.rewards_text_2 IS 'Segundo párrafo de la sección GANÁ RECICLANDO';

-- Habilitar RLS
ALTER TABLE landing_page_config ENABLE ROW LEVEL SECURITY;

-- Política para leer (público)
CREATE POLICY landing_page_config_read ON landing_page_config
  FOR SELECT USING (true);

-- Política para actualizar (solo admins con rol authenticated)
CREATE POLICY landing_page_config_update ON landing_page_config
  FOR UPDATE USING (auth.jwt() ->> 'role' = 'authenticated')
  WITH CHECK (auth.jwt() ->> 'role' = 'authenticated');

-- Crear índices para optimización
CREATE INDEX idx_landing_page_config_updated_at ON landing_page_config(updated_at DESC);

-- Insertar configuración por defecto (una sola fila)
INSERT INTO landing_page_config (id)
VALUES ('00000000-0000-0000-0000-000000000001')
ON CONFLICT (id) DO NOTHING;

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_landing_page_config_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER landing_page_config_updated_at_trigger
  BEFORE UPDATE ON landing_page_config
  FOR EACH ROW
  EXECUTE FUNCTION update_landing_page_config_timestamp();
```

## También necesitas crear un Storage Bucket

1. Ve a **Storage** en el sidebar de Supabase
2. Haz click en **New Bucket**
3. Nombre: `landing-page-images`
4. Marca **Public bucket** para hacer las imágenes públicas
5. Click en **Create bucket**

## Paso Optional: Configurar CORS

Si tienes problemas al cargar/acceder a las imágenes desde tu app:

1. Ve a **Storage** → **landing-page-images**
2. Click en **Settings**
3. Configura CORS si es necesario

---

Después de esto, tu admin dashboard tendrá acceso a:
✅ Gestión de contenido de landing page
✅ Carga de imagen hero
✅ Edición de todos los textos
✅ Guardado automático a Supabase
