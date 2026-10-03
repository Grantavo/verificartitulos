CREATE TABLE IF NOT EXISTS titulos (
    id SERIAL PRIMARY KEY,
    codigo_verificacion_hash VARCHAR(64) UNIQUE NOT NULL,
    nombre_titular VARCHAR(255) NOT NULL,
    tipo_documento VARCHAR(50) NOT NULL,
    documento_enmascarado VARCHAR(100) NOT NULL,
    programa VARCHAR(255) NOT NULL,
    titulo_otorgado VARCHAR(255) NOT NULL,
    fecha_grado DATE NOT NULL,
    numero_acta VARCHAR(100) NOT NULL,
    numero_registro VARCHAR(100) NOT NULL,
    estado VARCHAR(50) NOT NULL DEFAULT 'VIGENTE',
    documento_pdf VARCHAR(500),
    hash_pdf VARCHAR(128),
    fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT check_estado CHECK (estado IN ('VIGENTE', 'ANULADO', 'SUSTITUIDO', 'EN_REVISION'))
);
