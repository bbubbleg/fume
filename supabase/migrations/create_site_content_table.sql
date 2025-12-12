-- ============================================
-- FumeRecycle Site Content Table
-- ============================================
-- This table stores editable content for client-facing pages
-- Managed through the admin dashboard

-- Drop table if exists (use with caution in production)
-- DROP TABLE IF EXISTS public.site_content;

-- Create site_content table
CREATE TABLE IF NOT EXISTS public.site_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    page_key VARCHAR(50) UNIQUE NOT NULL,  -- Unique identifier for each page (e.g., 'about', 'landing', 'contact')
    content JSONB NOT NULL,                -- Flexible JSON structure for all page content
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add comments
COMMENT ON TABLE public.site_content IS 'Stores editable content for client-facing web pages';
COMMENT ON COLUMN public.site_content.page_key IS 'Unique identifier for the page (e.g., about, landing, contact)';
COMMENT ON COLUMN public.site_content.content IS 'JSON object containing all page content fields';

-- Create index on page_key for faster lookups
CREATE INDEX IF NOT EXISTS idx_site_content_page_key ON public.site_content(page_key);

-- Enable Row Level Security
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public read access (client website needs to read)
CREATE POLICY "Allow public read access" ON public.site_content
    FOR SELECT
    USING (true);

-- Policy: Allow authenticated users (admins) to insert
CREATE POLICY "Allow authenticated insert" ON public.site_content
    FOR INSERT
    WITH CHECK (auth.role() = 'authenticated');

-- Policy: Allow authenticated users (admins) to update
CREATE POLICY "Allow authenticated update" ON public.site_content
    FOR UPDATE
    USING (auth.role() = 'authenticated')
    WITH CHECK (auth.role() = 'authenticated');

-- Policy: Allow authenticated users (admins) to delete
CREATE POLICY "Allow authenticated delete" ON public.site_content
    FOR DELETE
    USING (auth.role() = 'authenticated');

-- Insert default content for "About" page
INSERT INTO public.site_content (page_key, content)
VALUES (
    'about',
    jsonb_build_object(
        'mission', 'Facilitar la eliminación responsable y segura de dispositivos electrónicos mediante un programa de reciclaje accesible, seguro y remunerador que beneficie tanto al medio ambiente como a nuestros usuarios.',
        'values', jsonb_build_array(
            'Sostenibilidad ambiental en cada acción',
            'Transparencia en nuestros procesos',
            'Innovación tecnológica continua',
            'Inclusión comunitaria'
        ),
        'about', 'FUMÉ nace de la necesidad de crear una solución integral para el reciclaje de dispositivos electrónicos en América Central. Trabajamos directamente con tiendas minoristas y centros de distribución para ofrecer un sistema conveniente y rewarding. Nuestro enfoque combina tecnología moderna con incentivos reales para motivar a los usuarios a reciclar responsablemente, creando un impacto positivo en el medio ambiente y generando valor para toda la comunidad.',
        'contact', jsonb_build_object(
            'email', 'contacto@fumé.com',
            'phone', '+504 1234 5678',
            'address', 'San Pedro Sula, Honduras'
        )
    )
)
ON CONFLICT (page_key) DO NOTHING;

-- Insert default content for "Landing" page (used by ClientWebConfig)
INSERT INTO public.site_content (page_key, content)
VALUES (
    'landing',
    jsonb_build_object(
        'hero_image_url', NULL,
        'hero_alt_text', 'Programa de reciclaje FUMÉ',
        'problem_text_1', 'Otros fabricantes de cigarrillos electrónicos no brindan a los consumidores instrucciones claras sobre cómo manejar adecuadamente los desechos de los cigarrillos electrónicos. Dejan la responsabilidad de descubrir cómo deshacerse de los cigarrillos electrónicos de manera segura al consumidor.',
        'problem_text_2', 'Un vaporizador, al igual que un teléfono celular, contiene una placa de circuito conteniendo Aluminio y Litio. Debido a esto, los cigarrillos electrónicos desechables no deben tirarse a la basura.',
        'solution_text_1', 'FUMÉ colocará cajas de reciclaje en todos los puntos de venta, en la cual nuestros clientes podrán colocar sus FUMÉs vacíos para ser reciclados.',
        'solution_text_2', 'La empresa de reciclaje especializada recolectarán las cajas conteniendo las baterías, y de ellas separarán el cobalto, sales de litio, acero inoxidable, cobre, aluminio y plástico.',
        'rewards_text_1', '¡Ganá reciclando con nosotros! Por cada FUMÉ o cigarro electrónico que recicles, recibirás una oportunidad para ganar premios al instante en nuestra ruleta interactiva o acumular puntos para canjear recompensas.',
        'rewards_text_2', 'El lanzamiento de este nuevo programa de reciclaje es una solución proactiva para tratar de proteger el medio ambiente contra los desechos plásticos, peligrosos y electrónicos presentes en los dispositivos.'
    )
)
ON CONFLICT (page_key) DO NOTHING;

-- Function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_site_content_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to call the function on UPDATE
DROP TRIGGER IF EXISTS trigger_update_site_content_timestamp ON public.site_content;
CREATE TRIGGER trigger_update_site_content_timestamp
    BEFORE UPDATE ON public.site_content
    FOR EACH ROW
    EXECUTE FUNCTION update_site_content_updated_at();

-- Grant permissions (adjust as needed for your setup)
-- GRANT SELECT ON public.site_content TO anon, authenticated;
-- GRANT INSERT, UPDATE, DELETE ON public.site_content TO authenticated;

-- ============================================
-- Usage Examples
-- ============================================

-- Get About page content
-- SELECT content FROM public.site_content WHERE page_key = 'about';

-- Update About page mission
-- UPDATE public.site_content 
-- SET content = jsonb_set(content, '{mission}', '"New mission text"')
-- WHERE page_key = 'about';

-- Update About page values array
-- UPDATE public.site_content 
-- SET content = jsonb_set(content, '{values}', '["Value 1", "Value 2", "Value 3"]'::jsonb)
-- WHERE page_key = 'about';

-- Update contact email
-- UPDATE public.site_content 
-- SET content = jsonb_set(content, '{contact,email}', '"new@email.com"')
-- WHERE page_key = 'about';

-- Get all pages
-- SELECT page_key, content, updated_at FROM public.site_content;
