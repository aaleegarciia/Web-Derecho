const productos = [
    // --- COCINA (6 productos) ---
    { id: 1, nombre: "Sartén Aluminio Antiadherente 24cm", precio: 29.99, categoria: "cocina", imagen: "https://alza.es/wp-content/uploads/2026/01/ALZA_SARTENES_EASY_PORTADA-AMB.webp", ref: "COC-001", stock: "En stock", dimen: "24 cm de diámetro x 5 cm de alto", materiales: "Aluminio forjado con recubrimiento antiadherente libre de PFOA.", cuidados: "Apta para inducción y lavavajillas." },
    { id: 2, nombre: "Olla de Hierro Esmaltado 4L", precio: 59.99, categoria: "cocina", imagen: "https://media.adeo.com/mkp/e79a27a2e898d7d7963fd8d4d22c5b21/media.jpg?width=3000&height=3000&format=jpg&quality=80&fit=bounds", ref: "COC-002", stock: "En stock", dimen: "22 cm de diámetro / Capacidad: 4 Litros", materiales: "Hierro fundido con esmalte vitrificado.", cuidados: "Lavar a mano." },
    { id: 3, nombre: "Set de 3 Cuchillos Profesionales", precio: 49.99, categoria: "cocina", imagen: "https://losutensiliosdelchef.com/cdn/shop/files/juego-3-Cuchillos-de-Cocina.jpg?v=1736296334", ref: "COC-003", stock: "En stock", dimen: "Cocinero 20cm, panero 20cm y puntilla 9cm", materiales: "Acero inoxidable alemán.", cuidados: "No apto para lavavajillas." },
    { id: 4, nombre: "Tabla de Cortar de Madera de Roble", precio: 29.99, categoria: "cocina", imagen: "https://claudiaandjulia.com/cdn/shop/products/TablaparacortarmaderadeAcaciadeWMF_5.jpg?v=1623919814", ref: "COC-004", stock: "En stock", dimen: "40 cm x 30 cm x 2.5 cm", materiales: "Madera maciza de roble.", cuidados: "No sumergir en agua." },
    { id: 5, nombre: "Mortero de Granito Natural", precio: 19.99, categoria: "cocina", imagen: "https://media.adeo.com/mkp/29e52095c5e7e50f1e6b594d3cc605a6/media.jpg?width=3000&height=3000&format=jpg&quality=80&fit=bounds", ref: "COC-005", stock: "En stock", dimen: "16 cm de diámetro exterior", materiales: "Piedra de granito natural maciza.", cuidados: "Lavar a mano sin jabón." },
    { id: 6, nombre: "Organizador Extensible de Sartenes", precio: 29.99, categoria: "cocina", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-si-QccuQQCF7bOZOYNEmS_ZGofkqyaUyXvzvfi2vlfJ9NLLaQdx3ugjr&s=10", ref: "COC-006", stock: "En stock", dimen: "Extensible de 30 cm a 58 cm", materiales: "Acero al carbono cromado.", cuidados: "Limpiar con paño húmedo." },

    // --- COMEDOR (6 productos) ---
    { id: 7, nombre: "Vajilla de Cerámica Mate 18 Piezas", precio: 89.99, categoria: "comedor", imagen: "https://image.made-in-china.com/365f3j00CjibDZKyPHoO/Juego-de-vajilla-de-cer-mica-mate-para-uso-en-casa-Set4-10-5-Plato.webp", ref: "COM-001", stock: "En stock", dimen: "6 llanos, 6 hondos, 6 postre", materiales: "Cerámica de gres esmaltada.", cuidados: "Apta microondas y lavavajillas." },
    { id: 8, nombre: "Cubertería Acabado Dorado 24 Piezas", precio: 59.99, categoria: "comedor", imagen: "https://www.alambique.com/17507-thickbox_default/cuberteria-dorada-inox.jpg", ref: "COM-002", stock: "En stock", dimen: "Servicio para 6 comensales", materiales: "Acero inoxidable 18/10 dorado.", cuidados: "Lavar a mano con esponja suave." },
    { id: 9, nombre: "Set de 4 Copas de Vino", precio: 39.99, categoria: "comedor", imagen: "https://medias.maisonsdumonde.com/images/ar_1:1,c_pad,f_auto,q_auto,w_1000/v1/mkp/M25146881_4/set-de-4-copas-de-vino-tinto-de-vidrio-transparente-h21.jpg", ref: "COM-003", stock: "En stock", dimen: "Capacidad: 480 ml", materiales: "Cristal sin plomo.", cuidados: "Apto lavavajillas delicado." },
    { id: 10, nombre: "Servilleteros de Ratán Natural", precio: 19.99, categoria: "comedor", imagen: "https://i.etsystatic.com/60230176/r/il/72b34d/8003349620/il_340x270.8003349620_jcvx.jpg", ref: "COM-004", stock: "En stock", dimen: "Pack de 4 unidades", materiales: "Fibra natural de ratán.", cuidados: "Limpiar con paño seco." },
    { id: 11, nombre: "Mantel de Lino Lavado Natural", precio: 39.99, categoria: "comedor", imagen: "https://cdn.laredoute.com/products/8/1/7/81764ff271c5ff75afccca20ef6ae760.jpg", ref: "COM-005", stock: "En stock", dimen: "150 cm x 250 cm", materiales: "100% Lino natural europeo.", cuidados: "Lavado a máquina 30ºC." },
    { id: 12, nombre: "Camino de Mesa de Algodón", precio: 19.99, categoria: "comedor", imagen: "https://www.textura-interiors.com/cdn/shop/files/unnamed_fbb6b4ea-8bde-49f1-93ff-cf39c74da061.jpg?v=1779723601", ref: "COM-006", stock: "En stock", dimen: "40 cm x 140 cm", materiales: "100% Algodón orgánico.", cuidados: "Lavado delicado 30ºC." },

    // --- CAFÉ Y TÉ (6 productos) ---
    { id: 13, nombre: "Cafetera Italiana Clásica 6 Tazas", precio: 29.99, categoria: "café y té", imagen: "https://www.lacasadelelectrodomestico.com/blog/wp-content/uploads/2022/03/istockphoto-1213474639-612x612-1.jpg", ref: "CAF-001", stock: "En stock", dimen: "6 tazas espresso", materiales: "Aluminio alimentario.", cuidados: "Lavar sin detergentes." },
    { id: 14, nombre: "Tetera de Hierro Fundido Japonés", precio: 49.99, categoria: "café y té", imagen: "https://decoracionalcazaba.com/cdn/shop/files/juego-te-japones-hierro-800-lifestyle_1200x.jpg?v=1782922790", ref: "CAF-002", stock: "En stock", dimen: "Capacidad: 0.8 Litros", materiales: "Hierro colado interior esmaltado.", cuidados: "Secar totalmente tras lavar." },
    { id: 15, nombre: "Caja de Madera para Infusiones", precio: 19.99, categoria: "café y té", imagen: "https://i.etsystatic.com/19538294/r/il/5fde82/7217814203/il_570xN.7217814203_einb.jpg", ref: "CAF-003", stock: "En stock", dimen: "24 cm x 24 cm", materiales: "Madera de pino natural y cristal.", cuidados: "Limpiar con paño seco." },
    { id: 16, nombre: "Set 2 Tazas Café Doble Pared", precio: 19.99, categoria: "café y té", imagen: "https://incapto.com/cdn/shop/files/vasos-doble-fondo-cortado-en-uso.jpg?v=1778661246&width=1200", ref: "CAF-004", stock: "En stock", dimen: "Capacidad: 250 ml por taza", materiales: "Vidrio de borosilicato.", cuidados: "Aptas microondas y lavavajillas." },
    { id: 17, nombre: "Espumador de Leche Eléctrico", precio: 9.99, categoria: "café y té", imagen: "https://media.adeo.com/mkp/e61fc70a01074e5448baf29de7506cd8/media.jpg?width=650&height=650&format=jpg&quality=80&fit=bounds", ref: "CAF-005", stock: "En stock", dimen: "Longitud: 21 cm", materiales: "Acero inoxidable y ABS.", cuidados: "Lavar varilla con agua templada." },
    { id: 18, nombre: "Molinillo de Café Manual", precio: 29.99, categoria: "café y té", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRkTg2GSIp4UVF9gPEj2kFqRCI7DcKNrVqe8Y0qsO7kBqGS0Kbs5tbkYCV&s=10", ref: "CAF-006", stock: "En stock", dimen: "16 cm de alto", materiales: "Madera de pino y muelas cerámicas.", cuidados: "Limpiar con brocha seca." },

    // --- NIÑOS (6 productos) ---
    { id: 19, nombre: "Set Vajilla Infantil Fibra de Bambú", precio: 19.99, categoria: "ninos", imagen: "https://image.made-in-china.com/202f0j00soNkGtygrnbH/8PCS-Children-s-Tableware-Food-Bamboo-Fiber-Baby-Bowl-Plate-Eating-Weaning-Set-Kids-Dining-for-Baby-Feeding-Set.webp", ref: "NIN-001", stock: "En stock", dimen: "Plato, bol, vaso, cubiertos", materiales: "Fibra de bambú natural.", cuidados: "Lavavajillas sí, microondas no." },
    { id: 20, nombre: "Plato Silicona con Ventosa", precio: 9.99, categoria: "ninos", imagen: "https://m.media-amazon.com/images/I/61UgAOxlPyL._AC_UF1000,1000_QL80_.jpg", ref: "NIN-002", stock: "En stock", dimen: "19 cm de diámetro", materiales: "Silicona alimentaria platino.", cuidados: "Apto esterilizador y microondas." },
    { id: 21, nombre: "Fiambrera Térmica Infantil", precio: 19.99, categoria: "ninos", imagen: "https://www.aupaorganics.com/19800-product_zoom/fiambrera-hermetica-de-acero-inoxidable-900-ml-liewood-all-together.jpg", ref: "NIN-003", stock: "En stock", dimen: "Capacidad: 350 ml", materiales: "Doble pared acero inoxidable.", cuidados: "Lavar a mano." },
    { id: 22, nombre: "Vaso Antiderrame de Silicona", precio: 9.99, categoria: "ninos", imagen: "https://m.media-amazon.com/images/I/71LQz2o3-IL._AC_UF894,1000_QL80_.jpg", ref: "NIN-004", stock: "En stock", dimen: "Capacidad: 200 ml", materiales: "Silicona alimentaria.", cuidados: "Apto microondas." },
    { id: 23, nombre: "Bolsa Térmica para Merienda", precio: 19.99, categoria: "ninos", imagen: "https://www.mumuchu.com/media/catalog/product/cache/babc9c3930426724bed95a50193e0e01/b/o/bolsa-almuerzo-termica-jardin-hadas-little-dutch-1.jpg", ref: "NIN-005", stock: "En stock", dimen: "22 cm x 18 cm", materiales: "Poliéster y forro isotérmico.", cuidados: "Paño húmedo." },
    { id: 24, nombre: "Babero Silicona Recogemigas", precio: 9.99, categoria: "ninos", imagen: "https://nattou.eu/cdn/shop/files/5414673874403A_58421f2c-5873-4b07-a7e4-34f1cf3895a8.jpg?v=1753284241", ref: "NIN-006", stock: "En stock", dimen: "Cierre ajustable", materiales: "Silicona alimentaria flexible.", cuidados: "Apto lavavajillas." }
];

const preguntasNavidad = [
    {
        pregunta: "¿Qué ley española regula principalmente los servicios de la sociedad de la información y el comercio electrónico?",
        correcta: "LSSI",
        opciones: ["LSSI", "LOPDGDD", "TRLCU"]
    },
    {
        pregunta: "¿Cómo se llaman las siglas del comercio electrónico entre empresario y consumidor?",
        correcta: "B2C",
        opciones: ["B2C", "B2B", "C2C"]
    },
    {
        pregunta: "¿Cómo se denomina el comercio electrónico entre empresas o profesionales?",
        correcta: "B2B",
        opciones: ["B2B", "B2C", "C2C"]
    },
    {
        pregunta: "¿Qué tipo de contrato electrónico se perfecciona haciendo clic en un botón de \"Acepto\"?",
        correcta: "Contrato clic",
        opciones: ["Contrato clic", "Contrato browse", "Contrato mixto"]
    },
    {
        pregunta: "¿Cuál es el plazo general para que un consumidor ejerza su derecho de desistimiento en compras online?",
        correcta: "14 días naturales",
        opciones: ["14 días naturales", "7 días hábiles", "30 días naturales"]
    },
    {
        pregunta: "¿A cuántos meses se amplía el plazo de desistimiento si la empresa no informa sobre este derecho?",
        correcta: "A 12 meses adicionales",
        opciones: ["A 12 meses adicionales", "A 3 meses adicionales", "A 6 meses adicionales"]
    },
    {
        pregunta: "¿De qué plazo máximo dispone el empresario para enviar el acuse de recibo tras una compra web?",
        correcta: "24 horas",
        opciones: ["24 horas", "48 horas", "72 horas"]
    },
    {
        pregunta: "¿En qué lugar se presume celebrado un contrato electrónico cuando interviene un consumidor?",
        correcta: "En el lugar de residencia habitual del consumidor",
        opciones: [
            "En el lugar de residencia habitual del consumidor",
            "En el domicilio social del vendedor",
            "En el país donde esté alojado el servidor"
        ]
    },
    {
        pregunta: "¿A partir de qué edad puede un menor prestar consentimiento por sí mismo para el tratamiento de sus datos personales en España?",
        correcta: "A partir de los 14 años",
        opciones: ["A partir de los 14 años", "A partir de los 16 años", "A partir de los 12 años"]
    },
    {
        pregunta: "¿Qué significa la sigla RGPD?",
        correcta: "Reglamento General de Protección de Datos",
        opciones: [
            "Reglamento General de Protección de Datos",
            "Registro General de Privacidad Digital",
            "Régimen Garantizado de Protección de Derechos"
        ]
    },
    {
        pregunta: "¿Cuál es el plazo máximo para notificar una brecha de seguridad de datos personales a la AEPD?",
        correcta: "72 horas",
        opciones: ["72 horas", "24 horas", "14 días naturales"]
    },
    {
        pregunta: "¿Qué nombre reciben los archivos pequeños que las webs guardan en el navegador para rastrear o recordar al usuario?",
        correcta: "Cookies",
        opciones: ["Cookies", "Galletas", "Biscuits"]
    },
    {
        pregunta: "¿Cómo se llama el derecho que permite a un usuario pedir que borren sus datos personales cuando ya no son necesarios?",
        correcta: "Derecho de supresión o derecho al olvido",
        opciones: [
            "Derecho de supresión o derecho al olvido",
            "Derecho de portabilidad",
            "Derecho de limitación del tratamiento"
        ]
    },
    {
        pregunta: "¿Qué tipo de firma electrónica tiene exactamente el mismo valor jurídico que una firma manuscrita?",
        correcta: "La firma electrónica cualificada",
        opciones: [
            "La firma electrónica cualificada",
            "La firma electrónica simple",
            "La firma electrónica avanzada"
        ]
    },
    {
        pregunta: "¿Qué reglamento europeo regula la identificación electrónica y los servicios de confianza?",
        correcta: "El Reglamento eIDAS",
        opciones: ["El Reglamento eIDAS", "El RGPD", "El Reglamento DSA"]
    },
    {
        pregunta: "¿Están permitidas en las tiendas online las casillas premarcadas para cobrar servicios adicionales?",
        correcta: "No",
        opciones: ["No", "Sí", "Sí, en pedidos superiores a 50 €"]
    },
    {
        pregunta: "¿Qué consecuencia jurídica tiene una cláusula abusiva incluida en un contrato con consumidores?",
        correcta: "Es nula de pleno derecho y se tiene por no puesta.",
        opciones: [
            "Es nula de pleno derecho y se tiene por no puesta.",
            "El contrato es ineficaz",
            "El contrato es inexistente"
        ]
    },
    {
        pregunta: "¿Cómo se llama la plataforma gratuita de la Unión Europea para resolver litigios de consumo en línea?",
        correcta: "Plataforma ODR",
        opciones: ["Plataforma ODR", "Plataforma AEPD", "Plataforma INCIBE"]
    }
];

let carrito = [];
let favoritos = [];
let cookiesGestionadas = false;
let privacidadAceptada = false;
let modalPendiente = null;

// Estado del reto navideño emergente al tramitar pedido
let preguntaNavidadActual = null;
let retoNavidadRespondido = false;
let descuentoNavidadAplicado = false;

function actualizarBreadcrumbs(items) {
    const breadcrumbs = document.getElementById('breadcrumbs');
    if(!breadcrumbs) return;
    
    if(!items || items.length <= 1) {
        breadcrumbs.style.display = 'none';
        return;
    }
    
    breadcrumbs.style.display = 'inline-block';
    let html = '';
    items.forEach((item, index) => {
        if(index > 0) {
            html += `<span class="breadcrumb-separator"> › </span>`;
        }
        if(item.onclick) {
            html += `<span onclick="${item.onclick}" style="cursor:pointer; color:var(--primary-color);">${item.texto}</span>`;
        } else {
            html += `<span style="color:var(--text-color); font-weight:600;">${item.texto}</span>`;
        }
    });
    breadcrumbs.innerHTML = html;
}

function showSection(sectionId) {
    document.querySelectorAll('.section-content').forEach(sec => sec.classList.remove('active'));
    const targetSection = document.getElementById(sectionId);
    if(targetSection) targetSection.classList.add('active');
    
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    const navItem = document.getElementById('nav-' + sectionId);
    if(navItem) navItem.classList.add('active');

    if (sectionId === 'carrito') {
        ocultarBannerCesta();
    }
    
    const nombresSeccion = {
        'inicio': 'Inicio',
        'carrito': 'Cesta',
        'checkout': 'Datos Personales',
        'favoritos': 'Favoritos',
        'quienes-somos': 'Quiénes Somos',
        'faq': 'Preguntas Frecuentes',
        'aviso-legal': 'Aviso Legal',
        'terminos-condiciones': 'Términos y Condiciones',
        'politica-privacidad': 'Política de Privacidad y Cookies',
        'envios-pagos': 'Envíos y Pagos',
        'politica-compra': 'Política de Compra',
        'reclamaciones': 'Contacto y Reclamaciones'
    };
    
    actualizarBreadcrumbs([
        { texto: 'Inicio', onclick: "showSection('inicio')" },
        { texto: nombresSeccion[sectionId] || 'Sección' }
    ]);
    
    window.scrollTo(0, 0);
    const navbar = document.getElementById('navbar');
    if(navbar) navbar.classList.remove('show');
}

function showCatalog(categoria) {
    document.querySelectorAll('.section-content').forEach(sec => sec.classList.remove('active'));
    const catSection = document.getElementById('catalogo');
    if(catSection) catSection.classList.add('active');
    
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    const navItem = document.getElementById('nav-' + categoria.replace(/\s+/g, '-'));
    if(navItem) navItem.classList.add('active');
    
    const titulo = document.getElementById('catalogo-titulo');
    const contenedor = document.getElementById('catalogo-productos');
    
    if(!contenedor || !titulo) return;
    
    const nombresCategorias = {
        'todos': 'Catálogo',
        'cocina': 'Cocina',
        'comedor': 'Comedor',
        'café y té': 'Café y Té',
        'ninos': 'Niños'
    };
    
    contenedor.innerHTML = '';
    let filtrados = categoria === 'todos' ? productos : productos.filter(p => p.categoria === categoria);
    titulo.textContent = nombresCategorias[categoria] || (categoria.charAt(0).toUpperCase() + categoria.slice(1));
    
    filtrados.forEach(p => contenedor.appendChild(createProductCard(p)));
    
    actualizarBreadcrumbs([
        { texto: 'Inicio', onclick: "showSection('inicio')" },
        { texto: titulo.textContent }
    ]);
    
    window.scrollTo(0, 0);
    
    const navbar = document.getElementById('navbar');
    if(navbar) navbar.classList.remove('show');
}

function createProductCard(p) {
    const isFav = favoritos.some(f => f.id === p.id);
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${p.imagen}" alt="${p.nombre}" onclick="verDetalle(${p.id})">
        <button class="btn-fav ${isFav ? 'active' : ''}" onclick="toggleFavorito(event, ${p.id})">♥</button>
        <h3 onclick="verDetalle(${p.id})">${p.nombre}</h3>
        <div class="price">${p.precio.toFixed(2)} € <span style="font-size: 0.8rem; color:#888;">(IVA Inc.)</span></div>
        <button class="btn" onclick="agregarAlCarrito(event, ${p.id}, 1)">Añadir a la Cesta</button>
    `;
    return card;
}

function verDetalle(id) {
    const p = productos.find(item => item.id === id);
    if(!p) return;
    
    const isFav = favoritos.some(f => f.id === p.id);
    const detalleSec = document.getElementById('detalle-producto');
    if(!detalleSec) return;
    
    detalleSec.innerHTML = `
        <div class="product-detail-layout">
            <div class="product-detail-img">
                <div style="position: relative;">
                    <img src="${p.imagen}" alt="${p.nombre}" style="display: block;">
                    <button class="btn-fav ${isFav ? 'active' : ''}" style="top: 15px; right: 15px; background: rgba(255,255,255,0.9);" onclick="toggleFavorito(event, ${p.id})">♥</button>
                </div>
            </div>
            <div class="product-detail-info">
                <h2 style="font-size: 2rem; margin-bottom: 10px; margin-top: 0; font-family:'Georgia',serif;">${p.nombre}</h2>
                <div class="price" style="font-size: 1.8rem; margin-bottom: 20px;">${p.precio.toFixed(2)} € <span style="font-size: 1rem; color: #888;">(IVA 21% Incluido)</span></div>
                
                <p><strong>Dimensiones:</strong> ${p.dimen}</p>
                <p><strong>Materiales:</strong> ${p.materiales}</p>
                <p style="margin-bottom: 20px;"><strong>Cuidados:</strong> ${p.cuidados}</p>
                
                <p class="legal-notice" style="margin: 0 0 18px 0; padding: 12px; background: var(--bg-color); border-left: 4px solid var(--text-color);">Ref: ${p.ref} | <strong>${p.stock}</strong></p>

                <!-- CARACTERÍSTICAS LEGALES A LA DERECHA DESPUÉS DE "EN STOCK" -->
                <div style="background-color: var(--bg-color); padding: 15px; border-radius: 8px; border-left: 4px solid var(--primary-color); font-size: 0.85rem; line-height: 1.55;">
                    <p style="margin: 0 0 6px 0;"><strong>Envíos y Pagos:</strong> Entrega estimada en 48/72h laborables en España peninsular (plazo máximo legal de 30 días naturales). Envío estándar 3,99 € (gratis a partir de 50,00 € IVA incluido). Pago con tarjeta Visa, Mastercard o Maestro (simulado). Ver <a onclick="showSection('envios-pagos')" style="color:var(--primary-color); text-decoration:underline; cursor:pointer;">Envíos y Pagos</a>.</p>
                    <p style="margin: 0 0 6px 0;"><strong>Derecho de Desistimiento:</strong> Dispones de 14 días naturales desde la recepción del pedido para desistir sin justificación ni penalización (asumiendo el coste directo de devolución; reembolso en máx. 14 días naturales). Ver <a onclick="showSection('politica-compra')" style="color:var(--primary-color); text-decoration:underline; cursor:pointer;">Política de Compra</a>.</p>
                    <p style="margin: 0;"><strong>Garantía Legal de Conformidad:</strong> 3 años de garantía legal desde la entrega conforme al TRLCU (presunción de falta de conformidad durante los 2 primeros años; reparación o sustitución gratuita; excluidos daños por incumplir los cuidados indicados). Ver <a onclick="showSection('politica-compra')" style="color:var(--primary-color); text-decoration:underline; cursor:pointer;">Política de Compra</a>.</p>
                </div>

                <!-- SELECTOR DE CANTIDAD TIPO PÍLDORA + BOTÓN AÑADIR A LA CESTA -->
                <div class="detail-purchase-row">
                    <div class="detail-qty-pill">
                        <button type="button" id="detail-minus-${p.id}" class="detail-qty-btn is-min" onclick="cambiarCantidadDetalle(${p.id}, -1)" title="Reducir cantidad">−</button>
                        <span id="detail-qty-${p.id}" class="detail-qty-val">1</span>
                        <button type="button" class="detail-qty-btn" onclick="cambiarCantidadDetalle(${p.id}, 1)" title="Aumentar cantidad">+</button>
                    </div>
                    <button type="button" class="btn-detail-add" onclick="agregarDesdeDetalle(event, ${p.id})">Añadir a la Cesta</button>
                </div>
            </div>
        </div>
    `;
    
    const nombresCategorias = {
        'cocina': 'Cocina',
        'comedor': 'Comedor',
        'café y té': 'Café y Té',
        'ninos': 'Niños'
    };
    
    const nombreCat = nombresCategorias[p.categoria] || 'Catálogo';
    
    actualizarBreadcrumbs([
        { texto: 'Inicio', onclick: "showSection('inicio')" },
        { texto: nombreCat, onclick: `showCatalog('${p.categoria}')` },
        { texto: p.nombre }
    ]);
    
    document.querySelectorAll('.section-content').forEach(sec => sec.classList.remove('active'));
    detalleSec.classList.add('active');
    window.scrollTo(0, 0);
}

function cambiarCantidadDetalle(id, delta) {
    const qtyEl = document.getElementById(`detail-qty-${id}`);
    const minusBtn = document.getElementById(`detail-minus-${id}`);
    if (!qtyEl) return;

    let actual = parseInt(qtyEl.textContent, 10) || 1;
    actual += delta;
    if (actual < 1) actual = 1;

    qtyEl.textContent = actual;
    if (minusBtn) {
        if (actual <= 1) {
            minusBtn.classList.add('is-min');
        } else {
            minusBtn.classList.remove('is-min');
        }
    }
}

function agregarDesdeDetalle(event, id) {
    const qtyEl = document.getElementById(`detail-qty-${id}`);
    const minusBtn = document.getElementById(`detail-minus-${id}`);
    const cantidad = qtyEl ? (parseInt(qtyEl.textContent, 10) || 1) : 1;

    agregarAlCarrito(event, id, cantidad);

    if (qtyEl) qtyEl.textContent = '1';
    if (minusBtn) minusBtn.classList.add('is-min');
}

/* AÑADIR DIRECTAMENTE A LA CESTA Y MOSTRAR BANNER SUPERIOR */
function agregarAlCarrito(event, id, cantidad = 1) {
    if (event) event.stopPropagation();

    const p = productos.find(item => item.id === id);
    if (!p) return;

    const existente = carrito.find(item => item.id === id);
    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carrito.push({ ...p, cantidad: cantidad });
    }

    actualizarContadores();
    mostrarBannerCesta(p.nombre, cantidad);
}

function mostrarBannerCesta(nombreProducto, cantidad = 1) {
    const banner = document.getElementById('added-cart-banner');
    const textEl = document.getElementById('added-cart-text');
    if (!banner || !textEl) return;

    if (cantidad > 1) {
        textEl.textContent = `${cantidad} × «${nombreProducto}» se han añadido a tu cesta.`;
    } else {
        textEl.textContent = `«${nombreProducto}» se ha añadido a tu cesta.`;
    }
    banner.style.display = 'flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function ocultarBannerCesta() {
    const banner = document.getElementById('added-cart-banner');
    if (banner) banner.style.display = 'none';
}

function irAVerCestaDesdeBanner() {
    ocultarBannerCesta();
    showSection('carrito');
}

function toggleFavorito(event, id) {
    if(event) {
        event.stopPropagation();
        event.target.classList.toggle('active');
    }
    
    const p = productos.find(item => item.id === id);
    if(!p) return;
    
    const index = favoritos.findIndex(f => f.id === id);
    if(index > -1) {
        favoritos.splice(index, 1);
    } else {
        favoritos.push(p);
    }
    actualizarContadores();
    renderFavoritos();
}

function actualizarContadores() {
    const cartCount = document.getElementById('cart-count');
    const favCount = document.getElementById('fav-count');
    const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    
    if(cartCount) {
        cartCount.textContent = totalUnidades;
        cartCount.style.display = totalUnidades > 0 ? 'inline-block' : 'none';
    }
    
    if(favCount) {
        favCount.textContent = favoritos.length;
        favCount.style.display = favoritos.length > 0 ? 'inline-block' : 'none';
    }
    renderCarrito();
}

function renderCarrito() {
    const container = document.getElementById('cart-items-container');
    const summaryContainer = document.getElementById('cart-summary-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    const ivaEl = document.getElementById('cart-iva');
    const discountRowEl = document.getElementById('cart-discount-row');
    const discountAmountEl = document.getElementById('cart-discount-amount');
    const totalEl = document.getElementById('cart-total');
    
    if(!container) return;
    
    if(carrito.length === 0) {
        container.innerHTML = '<p class="legal-notice" style="text-align:center;">Tu cesta está vacía actualmente.</p>';
        if(summaryContainer) summaryContainer.style.display = 'none';
        return;
    }
    
    container.innerHTML = `
        <div class="cart-table-header">
            <span>Producto</span>
            <span>Total</span>
        </div>
    `;

    let totalOriginalConIva = 0;
    
    carrito.forEach((item) => {
        const subtotalLinea = item.precio * item.cantidad;
        totalOriginalConIva += subtotalLinea;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.imagen}" alt="${item.nombre}">
            <div class="cart-item-info">
                <h4>${item.nombre}</h4>
                <span class="cart-unit-price">${item.precio.toFixed(2)} €</span>
                <div class="cart-qty-actions">
                    <div class="qty-selector">
                        <button type="button" class="qty-btn" onclick="cambiarCantidadCarrito(${item.id}, -1)" title="Reducir cantidad">−</button>
                        <span class="qty-value">${item.cantidad}</span>
                        <button type="button" class="qty-btn" onclick="cambiarCantidadCarrito(${item.id}, 1)" title="Aumentar cantidad">+</button>
                    </div>
                    <button type="button" class="btn-trash" onclick="eliminarProductoCarrito(${item.id})" title="Eliminar producto">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                            <path d="M10 11v6"></path>
                            <path d="M14 11v6"></path>
                            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="cart-item-total">${subtotalLinea.toFixed(2)} €</div>
        `;
        container.appendChild(div);
    });
    
    const ahorro = descuentoNavidadAplicado ? (totalOriginalConIva * 0.10) : 0;
    const totalFinalConIva = totalOriginalConIva - ahorro;
    const subtotal = totalFinalConIva / 1.21;
    const iva = totalFinalConIva - subtotal;
    
    if(subtotalEl) subtotalEl.textContent = subtotal.toFixed(2) + ' €';
    if(ivaEl) ivaEl.textContent = iva.toFixed(2) + ' €';
    if(discountRowEl && discountAmountEl) {
        if (descuentoNavidadAplicado) {
            discountRowEl.style.display = 'flex';
            discountAmountEl.textContent = '-' + ahorro.toFixed(2) + ' €';
        } else {
            discountRowEl.style.display = 'none';
        }
    }
    if(totalEl) totalEl.textContent = totalFinalConIva.toFixed(2) + ' €';
    if(summaryContainer) summaryContainer.style.display = 'block';
}

function cambiarCantidadCarrito(id, delta) {
    const index = carrito.findIndex(item => item.id === id);
    if (index === -1) return;

    carrito[index].cantidad += delta;
    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }

    if (carrito.length === 0) {
        preguntaNavidadActual = null;
        retoNavidadRespondido = false;
        descuentoNavidadAplicado = false;
    }

    actualizarContadores();
}

function eliminarProductoCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    if (carrito.length === 0) {
        preguntaNavidadActual = null;
        retoNavidadRespondido = false;
        descuentoNavidadAplicado = false;
    }
    actualizarContadores();
}

function renderFavoritos() {
    const container = document.getElementById('fav-items-container');
    if(!container) return;
    
    if(favoritos.length === 0) {
        container.innerHTML = '<p class="legal-notice" style="grid-column: 1/-1; text-align:center;">No tienes productos guardados.</p>';
        return;
    }
    container.innerHTML = '';
    favoritos.forEach(p => container.appendChild(createProductCard(p)));
}

function limpiarErrorCgcCesta() {
    const box = document.getElementById('cart-cgc-box');
    const errorMsg = document.getElementById('cgc-cesta-error');
    if (box) box.classList.remove('error');
    if (errorMsg) errorMsg.style.display = 'none';
}

/* FLUJO AL PULSAR "TRAMITAR PEDIDO SEGURO" EN LA CESTA */
function irAlCheckout() {
    if (carrito.length === 0) return;

    // Comprobar aceptación de los Términos y Condiciones Generales de Contratación en la cesta
    const checkCgc = document.getElementById('check-acepto-cgc-cesta');
    const boxCgc = document.getElementById('cart-cgc-box');
    const errorMsg = document.getElementById('cgc-cesta-error');

    if (!checkCgc || !checkCgc.checked) {
        if (boxCgc) boxCgc.classList.add('error');
        if (errorMsg) errorMsg.style.display = 'block';
        if (checkCgc) checkCgc.focus();
        return;
    }

    limpiarErrorCgcCesta();

    // Mostrar el mensaje emergente navideño antes de que el cliente introduzca sus datos de compra/pago
    if (!retoNavidadRespondido) {
        abrirModalRetoNavidad();
        return;
    }

    continuarACheckout();
}

function abrirModalRetoNavidad() {
    const modal = document.getElementById('christmas-quiz-modal');
    const questionEl = document.getElementById('christmas-question-text');
    const optionsEl = document.getElementById('christmas-options-container');
    const feedbackEl = document.getElementById('christmas-quiz-feedback');
    const skipBtn = document.getElementById('btn-skip-christmas');
    const continueBtn = document.getElementById('btn-continue-christmas');

    if (!modal || !questionEl || !optionsEl || !feedbackEl) {
        continuarACheckout();
        return;
    }

    if (!preguntaNavidadActual) {
        const indiceAleatorio = Math.floor(Math.random() * preguntasNavidad.length);
        preguntaNavidadActual = preguntasNavidad[indiceAleatorio];
    }

    questionEl.textContent = preguntaNavidadActual.pregunta;
    feedbackEl.style.display = 'none';
    feedbackEl.className = 'christmas-feedback';
    feedbackEl.textContent = '';

    if (skipBtn) skipBtn.style.display = 'inline-block';
    if (continueBtn) continueBtn.style.display = 'none';

    // Mezclar aleatoriamente las opciones
    const opcionesMezcladas = [...preguntaNavidadActual.opciones].sort(() => Math.random() - 0.5);

    optionsEl.innerHTML = '';
    opcionesMezcladas.forEach((opcion) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'christmas-option-btn';
        btn.textContent = opcion;
        btn.onclick = () => responderRetoNavidad(opcion, btn);
        optionsEl.appendChild(btn);
    });

    modal.style.display = 'flex';
    document.body.classList.add('no-scroll');
}

function cerrarModalRetoNavidad() {
    const modal = document.getElementById('christmas-quiz-modal');
    if (modal) modal.style.display = 'none';
    document.body.classList.remove('no-scroll');
}

function responderRetoNavidad(opcionElegida, botonPulsado) {
    if (retoNavidadRespondido || !preguntaNavidadActual) return;
    retoNavidadRespondido = true;

    const feedbackEl = document.getElementById('christmas-quiz-feedback');
    const skipBtn = document.getElementById('btn-skip-christmas');
    const continueBtn = document.getElementById('btn-continue-christmas');
    const botones = document.querySelectorAll('#christmas-options-container .christmas-option-btn');
    const esCorrecta = opcionElegida === preguntaNavidadActual.correcta;

    botones.forEach((btn) => {
        btn.disabled = true;
        if (btn.textContent === preguntaNavidadActual.correcta) {
            btn.classList.add('correct');
        }
    });

    if (esCorrecta) {
        descuentoNavidadAplicado = true;
        if (feedbackEl) {
            feedbackEl.style.display = 'block';
            feedbackEl.className = 'christmas-feedback success';
            feedbackEl.textContent = "🎄 ¡Enhorabuena! Has acertado la pregunta navideña y se ha aplicado un 10 % de descuento a tu pedido.";
        }
        mostrarToast("🎄 ¡10 % de descuento navideño aplicado!");
    } else {
        descuentoNavidadAplicado = false;
        if (botonPulsado) botonPulsado.classList.add('wrong');
        if (feedbackEl) {
            feedbackEl.style.display = 'block';
            feedbackEl.className = 'christmas-feedback error';
            feedbackEl.textContent = `🎄 ¡Casi! La respuesta correcta era: "${preguntaNavidadActual.correcta}". Puedes continuar con tu pedido.`;
        }
    }

    if (skipBtn) skipBtn.style.display = 'none';
    if (continueBtn) continueBtn.style.display = 'block';

    renderCarrito();
    actualizarTotalPasarela();
}

function continuarACheckout() {
    cerrarModalRetoNavidad();
    showSection('checkout');

    const pasoDatos = document.getElementById('paso-datos-personales');
    const pasoPago = document.getElementById('paso-pasarela-pago');
    const step1 = document.getElementById('step-ind-1');
    const step2 = document.getElementById('step-ind-2');
    const avisoDescuento = document.getElementById('checkout-descuento-aviso');

    if (pasoDatos) pasoDatos.style.display = 'block';
    if (pasoPago) pasoPago.style.display = 'none';
    if (avisoDescuento) {
        avisoDescuento.style.display = descuentoNavidadAplicado ? 'block' : 'none';
    }

    if (step1) {
        step1.classList.add('active');
        step1.classList.remove('completed');
    }
    if (step2) {
        step2.classList.remove('active', 'completed');
    }

    actualizarTotalPasarela();

    actualizarBreadcrumbs([
        { texto: 'Inicio', onclick: "showSection('inicio')" },
        { texto: 'Cesta', onclick: "showSection('carrito')" },
        { texto: 'Datos Personales' }
    ]);
}

function actualizarTotalPasarela() {
    const totalOriginal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    const totalImporteEl = document.getElementById('pasarela-total-importe');
    const originalImporteEl = document.getElementById('pasarela-original-importe');
    const descuentoBadgeEl = document.getElementById('pasarela-descuento-badge');

    if (!totalImporteEl) return;

    if (descuentoNavidadAplicado) {
        const totalConDescuento = totalOriginal * 0.90;
        if (originalImporteEl) {
            originalImporteEl.textContent = totalOriginal.toFixed(2) + ' €';
            originalImporteEl.style.display = 'inline';
        }
        if (descuentoBadgeEl) {
            descuentoBadgeEl.style.display = 'block';
        }
        totalImporteEl.textContent = totalConDescuento.toFixed(2) + ' €';
    } else {
        if (originalImporteEl) originalImporteEl.style.display = 'none';
        if (descuentoBadgeEl) descuentoBadgeEl.style.display = 'none';
        totalImporteEl.textContent = totalOriginal.toFixed(2) + ' €';
    }
}

function irAPasarelaPago(event) {
    event.preventDefault();

    const nombre = document.getElementById('checkout-nombre').value.trim();
    const email = document.getElementById('checkout-email').value.trim();
    const direccion = document.getElementById('checkout-direccion').value.trim();
    const cp = document.getElementById('checkout-cp').value.trim();
    const ciudad = document.getElementById('checkout-ciudad').value.trim();

    const resumenCliente = document.getElementById('resumen-cliente');
    const resumenEmail = document.getElementById('resumen-email');
    const resumenDireccion = document.getElementById('resumen-direccion');
    const pagoTitular = document.getElementById('pago-titular');

    if (resumenCliente) resumenCliente.textContent = nombre;
    if (resumenEmail) resumenEmail.textContent = email;
    if (resumenDireccion) resumenDireccion.textContent = `${direccion}, ${cp} ${ciudad}`;
    if (pagoTitular && !pagoTitular.value) pagoTitular.value = nombre;

    actualizarTotalPasarela();

    const pasoDatos = document.getElementById('paso-datos-personales');
    const pasoPago = document.getElementById('paso-pasarela-pago');
    const step1 = document.getElementById('step-ind-1');
    const step2 = document.getElementById('step-ind-2');

    if (pasoDatos) pasoDatos.style.display = 'none';
    if (pasoPago) pasoPago.style.display = 'block';

    if (step1) {
        step1.classList.remove('active');
        step1.classList.add('completed');
    }
    if (step2) {
        step2.classList.add('active');
    }

    actualizarBreadcrumbs([
        { texto: 'Inicio', onclick: "showSection('inicio')" },
        { texto: 'Cesta', onclick: "showSection('carrito')" },
        { texto: 'Datos Personales', onclick: "volverADatosPersonales()" },
        { texto: 'Pasarela de Pago' }
    ]);

    window.scrollTo(0, 0);
}

function volverADatosPersonales() {
    const pasoDatos = document.getElementById('paso-datos-personales');
    const pasoPago = document.getElementById('paso-pasarela-pago');
    const step1 = document.getElementById('step-ind-1');
    const step2 = document.getElementById('step-ind-2');

    if (pasoDatos) pasoDatos.style.display = 'block';
    if (pasoPago) pasoPago.style.display = 'none';

    if (step1) {
        step1.classList.add('active');
        step1.classList.remove('completed');
    }
    if (step2) {
        step2.classList.remove('active', 'completed');
    }

    actualizarBreadcrumbs([
        { texto: 'Inicio', onclick: "showSection('inicio')" },
        { texto: 'Cesta', onclick: "showSection('carrito')" },
        { texto: 'Datos Personales' }
    ]);

    window.scrollTo(0, 0);
}

function procesarPago(event) {
    event.preventDefault();

    const mensajeConfirmacion = `¡Pedido tramitado! Recibirás la confirmación en tu correo en unos minutos.`;

    mostrarAvisoModal(mensajeConfirmacion);

    const datosForm = document.getElementById('datos-personales-form');
    const paymentForm = document.getElementById('payment-form');
    const checkCgc = document.getElementById('check-acepto-cgc-cesta');
    if (datosForm) datosForm.reset();
    if (paymentForm) paymentForm.reset();
    if (checkCgc) checkCgc.checked = false;

    // Reiniciar cesta y reto navideño para futuros pedidos
    carrito = [];
    preguntaNavidadActual = null;
    retoNavidadRespondido = false;
    descuentoNavidadAplicado = false;

    actualizarContadores();
    showSection('inicio');
}

function mostrarAvisoModal(mensaje) {
    let modalExistente = document.getElementById('aviso-modal-custom');
    if(modalExistente) modalExistente.remove();

    const overlay = document.createElement('div');
    overlay.id = 'aviso-modal-custom';
    overlay.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.4); display:flex; justify-content:center; align-items:center; z-index:99999;";

    overlay.innerHTML = `
        <div style="background:white; width:450px; border-radius:6px; box-shadow:0 4px 20px rgba(0,0,0,0.15); overflow:hidden; font-family:'Segoe UI',sans-serif;">
            <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 20px; font-size:1rem; color:#333;">
                <span>Aviso</span>
                <span onclick="document.getElementById('aviso-modal-custom').remove()" style="cursor:pointer; font-size:1.2rem; color:#666;">×</span>
            </div>
            <div style="padding:25px 20px; font-size:0.95rem; color:#222; border-top:1px solid #eee; border-bottom:1px solid #eee;">
                ${mensaje}
            </div>
            <div style="padding:12px 20px; text-align:right;">
                <button onclick="document.getElementById('aviso-modal-custom').remove()" style="background:#0067c0; color:white; border:none; padding:6px 20px; border-radius:4px; font-weight:500; cursor:pointer;">Aceptar</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
}

function mostrarToast(texto = "Producto añadido a la cesta") {
    const toast = document.getElementById('toast');
    if(toast) {
        toast.textContent = texto;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }
}

function toggleMenu() {
    const navbar = document.getElementById('navbar');
    if(navbar) navbar.classList.toggle('show');
}

/* GESTIÓN DE COOKIES Y ACEPTACIÓN DE POLÍTICA DE PRIVACIDAD */
function mostrarPanelConfiguracionCookies() {
    const mainView = document.getElementById('cookie-main-view');
    const configView = document.getElementById('cookie-config-view');
    if (mainView) mainView.style.display = 'none';
    if (configView) configView.style.display = 'block';
}

function volverVistaPrincipalCookies() {
    const mainView = document.getElementById('cookie-main-view');
    const configView = document.getElementById('cookie-config-view');
    if (configView) configView.style.display = 'none';
    if (mainView) mainView.style.display = 'block';
}

function aceptarCookies() {
    const pref = document.getElementById('cookie-pref');
    const analytics = document.getElementById('cookie-analytics');
    const ads = document.getElementById('cookie-ads');
    if (pref) pref.checked = true;
    if (analytics) analytics.checked = true;
    if (ads) ads.checked = true;

    cookiesGestionadas = true;
    volverVistaPrincipalCookies();

    const banner = document.getElementById('cookie-banner');
    if (banner) banner.style.display = 'none';

    abrirModalPrivacidadSiPendiente();
}

function rechazarCookies() {
    const pref = document.getElementById('cookie-pref');
    const analytics = document.getElementById('cookie-analytics');
    const ads = document.getElementById('cookie-ads');
    if (pref) pref.checked = false;
    if (analytics) analytics.checked = false;
    if (ads) ads.checked = false;

    cookiesGestionadas = true;
    volverVistaPrincipalCookies();

    const banner = document.getElementById('cookie-banner');
    if (banner) banner.style.display = 'none';

    abrirModalPrivacidadSiPendiente();
}

function guardarConfiguracionCookies() {
    cookiesGestionadas = true;
    volverVistaPrincipalCookies();

    const banner = document.getElementById('cookie-banner');
    if (banner) banner.style.display = 'none';

    abrirModalPrivacidadSiPendiente();
}

function abrirModalPrivacidadSiPendiente() {
    if (!privacidadAceptada) {
        const privacyBanner = document.getElementById('privacy-banner');
        if (privacyBanner) {
            privacyBanner.style.display = 'flex';
            document.body.classList.add('no-scroll');
        }
    } else {
        document.body.classList.remove('no-scroll');
    }
}

function toggleBotonPrivacidad() {
    const check = document.getElementById('check-acepto-privacidad');
    const btn = document.getElementById('btn-aceptar-privacidad');
    if (!check || !btn) return;

    if (check.checked) {
        btn.disabled = false;
        btn.classList.remove('btn-cookie-disabled');
    } else {
        btn.disabled = true;
        btn.classList.add('btn-cookie-disabled');
    }
}

function aceptarPoliticaPrivacidad() {
    const check = document.getElementById('check-acepto-privacidad');
    if (!check || !check.checked) return;

    privacidadAceptada = true;
    modalPendiente = null;

    const privacyBanner = document.getElementById('privacy-banner');
    const readingBar = document.getElementById('legal-reading-bar');
    if (privacyBanner) privacyBanner.style.display = 'none';
    if (readingBar) readingBar.style.display = 'none';

    document.body.classList.remove('no-scroll');
    mostrarToast("Preferencias de Cookies y Política de Privacidad Aceptadas");
}

function verPoliticaDesdeModal(origen) {
    modalPendiente = origen;

    const cookieBanner = document.getElementById('cookie-banner');
    const privacyBanner = document.getElementById('privacy-banner');
    const readingBar = document.getElementById('legal-reading-bar');

    if (cookieBanner) cookieBanner.style.display = 'none';
    if (privacyBanner) privacyBanner.style.display = 'none';
    if (readingBar) readingBar.style.display = 'flex';

    document.body.classList.remove('no-scroll');
    showSection('politica-privacidad');
}

function volverAlModalPendiente() {
    const readingBar = document.getElementById('legal-reading-bar');
    if (readingBar) readingBar.style.display = 'none';

    if (modalPendiente === 'cookies' && !cookiesGestionadas) {
        const cookieBanner = document.getElementById('cookie-banner');
        if (cookieBanner) {
            cookieBanner.style.display = 'flex';
            document.body.classList.add('no-scroll');
        }
    } else if (!privacidadAceptada) {
        const privacyBanner = document.getElementById('privacy-banner');
        if (privacyBanner) {
            privacyBanner.style.display = 'flex';
            document.body.classList.add('no-scroll');
        }
    }
}

function initHomeProducts() {
    const homeGrid = document.getElementById('home-products');
    if (!homeGrid) return;

    // Creamos una copia de los 24 productos y la mezclamos aleatoriamente (Fisher-Yates)
    const productosMezclados = [...productos];
    for (let i = productosMezclados.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [productosMezclados[i], productosMezclados[j]] = [productosMezclados[j], productosMezclados[i]];
    }

    homeGrid.innerHTML = '';
    productosMezclados.slice(0, 3).forEach(p => homeGrid.appendChild(createProductCard(p)));
}

window.addEventListener('DOMContentLoaded', () => {
    initHomeProducts();
    
    const banner = document.getElementById('cookie-banner');
    if (banner) {
        banner.style.display = 'flex';
        document.body.classList.add('no-scroll');
    }
});