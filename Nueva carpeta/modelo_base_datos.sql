-- =====================================================
-- MODELO DE BASE DE DATOS - TIENDA NATURISTA
-- =====================================================

-- =====================================================
-- TABLA: USUARIOS (Inicio de sesión y gestión de clientes)
-- =====================================================
CREATE TABLE usuarios (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    telefono VARCHAR(20),
    direccion VARCHAR(255),
    rol ENUM('admin', 'cliente', 'vendedor') DEFAULT 'cliente',
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('activo', 'inactivo', 'suspendido') DEFAULT 'activo'
);

-- =====================================================
-- TABLA: CATEGORIAS (Categorías de productos naturistas)
-- =====================================================
CREATE TABLE categorias (
    id_categoria INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    imagen VARCHAR(255),
    estado ENUM('activa', 'inactiva') DEFAULT 'activa'
);

-- =====================================================
-- TABLA: PRODUCTOS (Productos naturistas)
-- =====================================================
CREATE TABLE productos (
    id_producto INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    descripcion_corta VARCHAR(255),
    precio DECIMAL(10, 2) NOT NULL,
    precio_oferta DECIMAL(10, 2),
    imagen_principal VARCHAR(255),
    imagenes_secundarias TEXT,
    id_categoria INT,
    stock INT DEFAULT 0,
    unidad_medida VARCHAR(20) DEFAULT 'unidad',
    peso DECIMAL(10, 2),
    marca VARCHAR(100),
    origen VARCHAR(100),
    certificaciones VARCHAR(255),
    ingredientes TEXT,
    modo_uso TEXT,
    contraindicaciones TEXT,
    estado ENUM('disponible', 'no_disponible', 'agotado') DEFAULT 'disponible',
    destacado BOOLEAN DEFAULT FALSE,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);

-- =====================================================
-- TABLA: INVENTARIO (Control de stock)
-- =====================================================
CREATE TABLE inventario (
    id_inventario INT PRIMARY KEY AUTO_INCREMENT,
    id_producto INT UNIQUE NOT NULL,
    cantidad_stock INT DEFAULT 0,
    stock_minimo INT DEFAULT 10,
    stock_maximo INT DEFAULT 100,
    fecha_ultima_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);

-- =====================================================
-- TABLA: PEDIDOS (Gestión de pedidos)
-- =====================================================
CREATE TABLE pedidos (
    id_pedido INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario INT NOT NULL,
    fecha_pedido DATETIME DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('pendiente', 'confirmado', 'procesando', 'enviado', 'entregado', 'cancelado') DEFAULT 'pendiente',
    subtotal DECIMAL(10, 2) NOT NULL,
    igv DECIMAL(10, 2) DEFAULT 0,
    descuento DECIMAL(10, 2) DEFAULT 0,
    total DECIMAL(10, 2) NOT NULL,
    metodo_pago ENUM('efectivo', 'tarjeta', 'transferencia', 'yape', 'plin') DEFAULT 'efectivo',
    direccion_envio VARCHAR(255),
    notas TEXT,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

-- =====================================================
-- TABLA: DETALLES_PEDIDO (Detalles de cada pedido)
-- =====================================================
CREATE TABLE detalles_pedido (
    id_detalle INT PRIMARY KEY AUTO_INCREMENT,
    id_pedido INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido),
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);

-- =====================================================
-- TABLA: RESEÑAS (Reseñas de productos)
-- =====================================================
CREATE TABLE resenas (
    id_resena INT PRIMARY KEY AUTO_INCREMENT,
    id_producto INT NOT NULL,
    id_usuario INT NOT NULL,
    calificacion INT CHECK (calificacion BETWEEN 1 AND 5),
    comentario TEXT,
    fecha_resena DATETIME DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('publicada', 'pendiente', 'oculta') DEFAULT 'pendiente',
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto),
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

-- =====================================================
-- TABLA: FAVORITOS (Productos favoritos de usuarios)
-- =====================================================
CREATE TABLE favoritos (
    id_favorito INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario INT NOT NULL,
    id_producto INT NOT NULL,
    fecha_agregado DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto),
    UNIQUE KEY unique_favorito (id_usuario, id_producto)
);

-- =====================================================
-- TABLA: SLIDER (Imágenes del slider principal)
-- =====================================================
CREATE TABLE slider (
    id_slider INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(150),
    descripcion TEXT,
    imagen VARCHAR(255) NOT NULL,
    enlace VARCHAR(255),
    orden INT DEFAULT 0,
    estado ENUM('activo', 'inactivo') DEFAULT 'activo'
);

-- =====================================================
-- TABLA: CONTACTO (Mensajes de contacto)
-- =====================================================
CREATE TABLE contacto (
    id_mensaje INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    telefono VARCHAR(20),
    mensaje TEXT NOT NULL,
    fecha_mensaje DATETIME DEFAULT CURRENT_TIMESTAMP,
    leido BOOLEAN DEFAULT FALSE,
    respuesta TEXT
);

-- =====================================================
-- INSERTAR DATOS DE EJEMPLO
-- =====================================================

-- Categorías de ejemplo
INSERT INTO categorias (nombre, descripcion, estado) VALUES
('Vitaminas y Suplementos', 'Vitaminas y suplementos para tu salud', 'activa'),
('Hierbas Medicinales', 'Hierbas naturales para tratamientos alternativos', 'activa'),
('Cremas y Ungüentos', 'Productos tópicos naturales', 'activa'),
('Tés e Infusiones', 'Tés e infusiones naturales', 'activa'),
('Aceites Esenciales', 'Aceites puros y naturales', 'activa'),
('Alimentación Saludable', 'Productos orgánicos y saludables', 'activa');

-- Usuario administrador de ejemplo (password: admin123)
INSERT INTO usuarios (nombre, apellido, email, password, telefono, rol, estado) VALUES
('Admin', 'Naturista', 'admin@naturista.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '999999999', 'admin', 'activo');

-- Slider de ejemplo
INSERT INTO slider (titulo, descripcion, imagen, enlace, orden, estado) VALUES
('Bienvenido a Tu Tienda Naturista', 'Los mejores productos naturales para tu bienestar', 'slider1.jpg', 'productos', 1, 'activo'),
('Productos 100% Naturales', 'Calidad garantizada para tu salud', 'slider2.jpg', 'productos', 2, 'activo'),
('Envíos a Todo el País', 'Recibe tus productos en la comodidad de tu hogar', 'slider3.jpg', 'contacto', 3, 'activo');