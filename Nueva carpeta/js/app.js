/* =====================================================
   APLICACIÓN - TIENDA NATURISTA
   ===================================================== */

// Datos de productos (simulando base de datos)
// Moneda: Soles (PEN) - Perú
const productos = [
    {
        id: 1,
        nombre: "Vitamina C 1000mg",
        descripcion_corta: "Suplemento de vitamina C para fortalecer el sistema inmunológico",
        precio: 45.00,
        precio_oferta: 39.90,
        imagen: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect fill='%232E7D32' width='300' height='300'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='24' fill='white' text-anchor='middle'%3EVitamina C%3C/text%3E%3Ctext x='150' y='170' font-family='Arial' font-size='16' fill='white' text-anchor='middle'%3E1000mg%3C/text%3E%3Ctext x='150' y='200' font-family='Arial' font-size='14' fill='%23A5D6A7' text-anchor='middle'%3ES/ 39.90%3C/text%3E%3C/svg%3E",
        id_categoria: 1,
        categoria: "Vitaminas y Suplementos",
        destacado: true,
        nuevo: false,
        stock: 50,
        calificacion: 5,
        reseñas: 12
    },
    {
        id: 2,
        nombre: "Omega 3 Fish Oil",
        descripcion_corta: "Aceite de pescado rico en ácidos grasos omega-3",
        precio: 65.00,
        precio_oferta: null,
        imagen: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect fill='%231E88E5' width='300' height='300'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='24' fill='white' text-anchor='middle'%3EOmega 3%3C/text%3E%3Ctext x='150' y='170' font-family='Arial' font-size='16' fill='white' text-anchor='middle'%3EFish Oil%3C/text%3E%3Ctext x='150' y='200' font-family='Arial' font-size='14' fill='%23BBDEFB' text-anchor='middle'%3ES/ 65.00%3C/text%3E%3C/svg%3E",
        id_categoria: 1,
        categoria: "Vitaminas y Suplementos",
        destacado: true,
        nuevo: false,
        stock: 30,
        calificacion: 4,
        reseñas: 8
    },
    {
        id: 3,
        nombre: "Valeriana 500mg",
        descripcion_corta: "Hierba natural para promover la relajación y el sueño",
        precio: 28.00,
        precio_oferta: 22.90,
        imagen: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect fill='%237B5544' width='300' height='300'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='24' fill='white' text-anchor='middle'%3EValeriana%3C/text%3E%3Ctext x='150' y='170' font-family='Arial' font-size='16' fill='white' text-anchor='middle'%3E500mg%3C/text%3E%3Ctext x='150' y='200' font-family='Arial' font-size='14' fill='%23D7CCC8' text-anchor='middle'%3ES/ 22.90%3C/text%3E%3C/svg%3E",
        id_categoria: 2,
        categoria: "Hierbas Medicinales",
        destacado: false,
        nuevo: true,
        stock: 45,
        calificacion: 5,
        reseñas: 20
    },
    {
        id: 4,
        nombre: "Crema de Aloe Vera",
        descripcion_corta: "Crema hidratante con aloe vera puro para la piel",
        precio: 35.00,
        precio_oferta: null,
        imagen: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect fill='%234CAF50' width='300' height='300'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='24' fill='white' text-anchor='middle'%3EAloe Vera%3C/text%3E%3Ctext x='150' y='170' font-family='Arial' font-size='16' fill='white' text-anchor='middle'%3ECrema%3C/text%3E%3Ctext x='150' y='200' font-family='Arial' font-size='14' fill='%23C8E6C9' text-anchor='middle'%3ES/ 35.00%3C/text%3E%3C/svg%3E",
        id_categoria: 3,
        categoria: "Cremas y Ungüentos",
        destacado: true,
        nuevo: false,
        stock: 60,
        calificacion: 4,
        reseñas: 15
    },
    {
        id: 5,
        nombre: "Té Verde Orgánico",
        descripcion_corta: "Té verde 100% orgánico de alta calidad",
        precio: 22.00,
        precio_oferta: 18.90,
        imagen: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect fill='%23388E3C' width='300' height='300'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='24' fill='white' text-anchor='middle'%3ETé Verde%3C/text%3E%3Ctext x='150' y='170' font-family='Arial' font-size='16' fill='white' text-anchor='middle'%3EOrgánico%3C/text%3E%3Ctext x='150' y='200' font-family='Arial' font-size='14' fill='%23C8E6C9' text-anchor='middle'%3ES/ 18.90%3C/text%3E%3C/svg%3E",
        id_categoria: 4,
        categoria: "Tés e Infusiones",
        destacado: false,
        nuevo: true,
        stock: 80,
        calificacion: 5,
        reseñas: 25
    },
    {
        id: 6,
        nombre: "Aceite Esencial de Lavanda",
        descripcion_corta: "Aceite esencial puro de lavanda para aromaterapia",
        precio: 42.00,
        precio_oferta: null,
        imagen: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect fill='%237E57C2' width='300' height='300'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='20' fill='white' text-anchor='middle'%3EAceite de%3C/text%3E%3Ctext x='150' y='170' font-family='Arial' font-size='24' fill='white' text-anchor='middle'%3ELavanda%3C/text%3E%3Ctext x='150' y='200' font-family='Arial' font-size='14' fill='%23D1C4E9' text-anchor='middle'%3ES/ 42.00%3C/text%3E%3C/svg%3E",
        id_categoria: 5,
        categoria: "Aceites Esenciales",
        destacado: true,
        nuevo: false,
        stock: 25,
        calificacion: 5,
        reseñas: 18
    },
    {
        id: 7,
        nombre: "Miel de Abeja Orgánica",
        descripcion_corta: "Miel 100% orgánica pura de abeja",
        precio: 38.00,
        precio_oferta: 32.90,
        imagen: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect fill='%23FF8F00' width='300' height='300'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='24' fill='white' text-anchor='middle'%3EMiel%3C/text%3E%3Ctext x='150' y='170' font-family='Arial' font-size='16' fill='white' text-anchor='middle'%3EOrgánica%3C/text%3E%3Ctext x='150' y='200' font-family='Arial' font-size='14' fill='%23FFE0B2' text-anchor='middle'%3ES/ 32.90%3C/text%3E%3C/svg%3E",
        id_categoria: 6,
        categoria: "Alimentación Saludable",
        destacado: false,
        nuevo: false,
        stock: 40,
        calificacion: 4,
        reseñas: 10
    },
    {
        id: 8,
        nombre: "Multivitamínico Complejo",
        descripcion_corta: "Complejo multivitamínico para adultos",
        precio: 55.00,
        precio_oferta: 49.90,
        imagen: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect fill='%23E91E63' width='300' height='300'/%3E%3Ctext x='150' y='140' font-family='Arial' font-size='20' fill='white' text-anchor='middle'%3EMultivitam%C3%ADnico%3C/text%3E%3Ctext x='150' y='170' font-family='Arial' font-size='16' fill='white' text-anchor='middle'%3EComplejo%3C/text%3E%3Ctext x='150' y='200' font-family='Arial' font-size='14' fill='%23F8BBD9' text-anchor='middle'%3ES/ 49.90%3C/text%3E%3C/svg%3E",
        id_categoria: 1,
        categoria: "Vitaminas y Suplementos",
        destacado: true,
        nuevo: true,
        stock: 35,
        calificacion: 4,
        reseñas: 22
    }
];

// Carrito de compras (con persistencia localStorage)
let carrito = [];

// =====================================================
// PERSISTENCIA DEL CARRITO (localStorage)
// =====================================================
function guardarCarrito() {
    localStorage.setItem('carrito_naturista', JSON.stringify(carrito));
}

function cargarCarrito() {
    const saved = localStorage.getItem('carrito_naturista');
    if (saved) {
        try {
            carrito = JSON.parse(saved);
            actualizarCarrito();
        } catch (e) {
            console.error('Error al cargar el carrito:', e);
            carrito = [];
        }
    }
}

// =====================================================
// INICIALIZACIÓN
// =====================================================
console.log('Inicializando aplicación...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado, iniciando funciones...');
    cargarCarrito(); // Cargar carrito guardado
    inicializarSlider();
    cargarProductosDestacados();
    cargarProductosNuevos();
    cargarTodosProductos();
    inicializarEventos();
    inicializarFiltrosCategoria();
    inicializarCheckout();
    console.log('Aplicación inicializada correctamente');
});

// =====================================================
// SLIDER
// =====================================================
function inicializarSlider() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    
    if (slides.length === 0) return;
    
    // Crear dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => cambiarSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    // Botones de navegación
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    if (prevBtn) prevBtn.addEventListener('click', () => cambiarSlide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => cambiarSlide(1));
    
    // Auto slide
    setInterval(() => cambiarSlide(1), 5000);
}

let slideActual = 0;

function cambiarSlide(direccion) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    
    slides[slideActual].classList.remove('active');
    dots[slideActual].classList.remove('active');
    
    if (direccion === -1) {
        slideActual = (slideActual - 1 + slides.length) % slides.length;
    } else if (typeof direccion === 'number') {
        slideActual = direccion;
    } else {
        slideActual = (slideActual + 1) % slides.length;
    }
    
    slides[slideActual].classList.add('active');
    dots[slideActual].classList.add('active');
}

// =====================================================
// PRODUCTOS
// =====================================================
function cargarProductosDestacados() {
    const container = document.getElementById('productos-destacados');
    console.log('Cargando productos destacados, container:', container);
    if (!container) return;
    
    const destacados = productos.filter(p => p.destacado);
    console.log('Productos destacados encontrados:', destacados.length);
    container.innerHTML = destacados.map(p => crearCardProducto(p)).join('');
    console.log('Productos destacados renderizados');
}

function cargarProductosNuevos() {
    const container = document.getElementById('productos-nuevos');
    if (!container) return;
    
    const nuevos = productos.filter(p => p.nuevo);
    container.innerHTML = nuevos.map(p => crearCardProducto(p)).join('');
}

function cargarTodosProductos() {
    const container = document.getElementById('todos-productos');
    if (!container) return;
    
    container.innerHTML = productos.map(p => crearCardProducto(p)).join('');
}

function crearCardProducto(producto) {
    console.log('Creando card para producto:', producto.nombre);
    const badgeHTML = producto.nuevo 
        ? '<span class="product-badge new">Nuevo</span>' 
        : producto.precio_oferta 
            ? '<span class="product-badge offer">Oferta</span>' 
            : '';
    
    const precioHTML = producto.precio_oferta
        ? `<span class="price-current">S/ ${producto.precio_oferta.toFixed(2)}</span>
           <span class="price-original">S/ ${producto.precio.toFixed(2)}</span>`
        : `<span class="price-current">S/ ${producto.precio.toFixed(2)}</span>`;
    
    const starsHTML = '★'.repeat(producto.calificacion) + '☆'.repeat(5 - producto.calificacion);
    
    return `
        <div class="product-card">
            <div class="product-image">
                ${badgeHTML}
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <div class="product-actions">
                    <button onclick="agregarFavorito(${producto.id})" title="Agregar a favoritos">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button onclick="verDetalle(${producto.id})" title="Ver detalle">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${producto.categoria}</div>
                <h3 class="product-title">
                    <a href="#">${producto.nombre}</a>
                </h3>
                <div class="product-price">
                    ${precioHTML}
                </div>
                <div class="product-rating">
                    <span class="stars">${starsHTML}</span>
                    <span>(${producto.reseñas} reseñas)</span>
                </div>
                <button class="product-btn" onclick="agregarAlCarrito(${producto.id})">
                    <i class="fas fa-shopping-cart"></i> Agregar al Carrito
                </button>
            </div>
        </div>
    `;
}

// =====================================================
// CARRITO
// =====================================================
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;
    
    const itemExistente = carrito.find(item => item.id === id);
    
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }
    
    actualizarCarrito();
    mostrarNotificacion(`"${producto.nombre}" agregado al carrito`);
}

function actualizarCarrito() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    cartCount.textContent = totalItems;
    
    // Guardar en localStorage
    guardarCarrito();
    
    // Actualizar modal del carrito
    const carritoItems = document.getElementById('carrito-items');
    if (carritoItems) {
        if (carrito.length === 0) {
            carritoItems.innerHTML = '<p style="text-align: center; padding: 20px;">Tu carrito está vacío</p>';
        } else {
            carritoItems.innerHTML = carrito.map(item => `
                <div class="carrito-item">
                    <img src="${item.imagen}" alt="${item.nombre}">
                    <div class="carrito-item-info">
                        <h4>${item.nombre}</h4>
                            <p>S/ ${(item.precio_oferta || item.precio).toFixed(2)}</p>
                        </div>
                        <div class="carrito-item-quantity">
                            <button onclick="cambiarCantidad(${item.id}, -1)">-</button>
                            <span>${item.cantidad}</span>
                            <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
                        </div>
                        <i class="fas fa-trash-alt carrito-item-remove" onclick="eliminarDelCarrito(${item.id})"></i>
                    </div>
                `).join('');
            }
            
            // Actualizar total
            const total = carrito.reduce((sum, item) => sum + (item.precio_oferta || item.precio) * item.cantidad, 0);
            const totalElement = document.getElementById('carrito-total');
            if (totalElement) {
                totalElement.textContent = `S/ ${total.toFixed(2)}`;
        eliminarDelCarrito(id);
    } else {
        actualizarCarrito();
    }
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}

function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #2E7D32;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.remove();
    }, 3000);
}

// =====================================================
// FAVORITOS
// =====================================================
function agregarFavorito(id) {
    mostrarNotificacion('Producto agregado a favoritos');
}

function verDetalle(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;
    
    mostrarNotificacion(`Ver detalle de: ${producto.nombre}`);
}

// =====================================================
// EVENTOS
// =====================================================
function inicializarEventos() {
    // Modal de login
    const btnLogin = document.getElementById('btn-login');
    const modalLogin = document.getElementById('modal-login');
    const modalCloseLogin = modalLogin?.querySelector('.modal-close');
    
    if (btnLogin && modalLogin) {
        btnLogin.addEventListener('click', (e) => {
            e.preventDefault();
            modalLogin.classList.add('active');
        });
        
        if (modalCloseLogin) {
            modalCloseLogin.addEventListener('click', () => {
                modalLogin.classList.remove('active');
            });
        }
    }
    
    // Modal de carrito
    const btnCarrito = document.getElementById('btn-carrito');
    const modalCarrito = document.getElementById('modal-carrito');
    const modalCloseCarrito = modalCarrito?.querySelector('.modal-close');
    
    if (btnCarrito && modalCarrito) {
        btnCarrito.addEventListener('click', (e) => {
            e.preventDefault();
            modalCarrito.classList.add('active');
        });
        
        if (modalCloseCarrito) {
            modalCloseCarrito.addEventListener('click', () => {
                modalCarrito.classList.remove('active');
            });
        }
    }
    
    // Cerrar modales al hacer click fuera
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
    
    // Formulario de login
    const formLogin = document.getElementById('form-login');
    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // Simulación de login
            if (email && password) {
                mostrarNotificacion('Sesión iniciada correctamente');
                modalLogin.classList.remove('active');
            }
        });
    }
    
    // Formulario de contacto
    const formContacto = document.getElementById('form-contacto');
    if (formContacto) {
        formContacto.addEventListener('submit', (e) => {
            e.preventDefault();
            mostrarNotificacion('Mensaje enviado correctamente');
            formContacto.reset();
        });
    }
    
    // Formulario de newsletter
    const formNewsletter = document.getElementById('form-newsletter');
    if (formNewsletter) {
        formNewsletter.addEventListener('submit', (e) => {
            e.preventDefault();
            mostrarNotificacion('Te has suscrito a nuestro boletín');
            formNewsletter.reset();
        });
    }
    
    // Buscador
    const btnBuscar = document.getElementById('btn-buscar');
    const buscador = document.getElementById('buscador');
    
    if (btnBuscar && buscador) {
        btnBuscar.addEventListener('click', () => {
            const termino = buscador.value.trim().toLowerCase();
            if (termino) {
                buscarProductos(termino);
            }
        });
        
        buscador.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                btnBuscar.click();
            }
        });
    }
    
    // Ordenar productos
    const ordenarSelect = document.getElementById('ordenar-productos');
    if (ordenarSelect) {
        ordenarSelect.addEventListener('change', (e) => {
            const orden = e.target.value;
            ordenarProductos(orden);
        });
    }
}

function ordenarProductos(orden) {
    const container = document.getElementById('todos-productos');
    if (!container) return;
    
    let productosOrdenados = [...productos];
    
    switch (orden) {
        case 'nombre-asc':
            productosOrdenados.sort((a, b) => a.nombre.localeCompare(b.nombre));
            break;
        case 'nombre-desc':
            productosOrdenados.sort((a, b) => b.nombre.localeCompare(a.nombre));
            break;
        case 'precio-asc':
            productosOrdenados.sort((a, b) => a.precio - b.precio);
            break;
        case 'precio-desc':
            productosOrdenados.sort((a, b) => b.precio - a.precio);
            break;
    }
    
    container.innerHTML = productosOrdenados.map(p => crearCardProducto(p)).join('');
}

// =====================================================
// BÚSQUEDA DE PRODUCTOS
// =====================================================
function buscarProductos(termino) {
    const container = document.getElementById('todos-productos');
    if (!container) {
        // Si no estamos en la página de productos, mostrar notificación
        mostrarNotificacion(`Buscando: ${termino}`);
        return;
    }
    
    const resultados = productos.filter(p => 
        p.nombre.toLowerCase().includes(termino) || 
        p.descripcion_corta.toLowerCase().includes(termino) ||
        p.categoria.toLowerCase().includes(termino)
    );
    
    if (resultados.length > 0) {
        container.innerHTML = resultados.map(p => crearCardProducto(p)).join('');
        mostrarNotificacion(`Se encontraron ${resultados.length} productos`);
    } else {
        container.innerHTML = '<p style="text-align: center; padding: 40px; grid-column: 1/-1;">No se encontraron productos que coincidan con tu búsqueda</p>';
        mostrarNotificacion('No se encontraron productos');
    }
}

// =====================================================
// FILTRO DE CATEGORÍAS
// =====================================================
function filtrarPorCategoria(categoria) {
    const container = document.getElementById('todos-productos');
    if (!container) return;
    
    let resultados;
    if (categoria === 'todos') {
        resultados = productos;
    } else {
        resultados = productos.filter(p => p.categoria === categoria);
    }
    
    container.innerHTML = resultados.map(p => crearCardProducto(p)).join('');
    mostrarNotificacion(`Mostrando: ${categoria === 'todos' ? 'Todos los productos' : categoria}`);
}

// Inicializar listeners de categorías
function inicializarFiltrosCategoria() {
    const categoryLinks = document.querySelectorAll('.category-list a');
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const categoria = link.getAttribute('data-categoria');
            
            // Actualizar clase active
            categoryLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            filtrarPorCategoria(categoria);
        });
    });
}

// =====================================================
// EXPORTAR FUNCIONES
// =====================================================
window.agregarAlCarrito = agregarAlCarrito;
window.agregarFavorito = agregarFavorito;
window.verDetalle = verDetalle;
window.cambiarCantidad = cambiarCantidad;
window.eliminarDelCarrito = eliminarDelCarrito;
window.buscarProductos = buscarProductos;
window.filtrarPorCategoria = filtrarPorCategoria;

// =====================================================
// CHECKOUT / PAGO
// =====================================================
function inicializarCheckout() {
    const btnCheckout = document.getElementById('btn-checkout');
    if (btnCheckout) {
        btnCheckout.addEventListener('click', () => {
            if (carrito.length === 0) {
                mostrarNotificacion('Tu carrito está vacío');
                return;
            }
            
            // Calcular total
            const total = carrito.reduce((sum, item) => sum + (item.precio_oferta || item.precio) * item.cantidad, 0);
            
            // Mostrar confirmación
            const confirmacion = confirm(`¿Confirmar compra por S/ ${total.toFixed(2)}?\n\nSe procesará tu pedido y te contactaremos.`);
            
            if (confirmacion) {
                // Limpiar carrito
                carrito = [];
                guardarCarrito();
                actualizarCarrito();
                
                // Cerrar modal
                const modalCarrito = document.getElementById('modal-carrito');
                if (modalCarrito) {
                    modalCarrito.classList.remove('active');
                }
                
                mostrarNotificacion('¡Pedido confirmado! Te contactaremos pronto');
            }
        });
    }
}