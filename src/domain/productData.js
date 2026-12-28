export const PRODUCT_DATA = {
    brand: "Control de Negocio",
    owner: "Navarro",
    priceUsd: 130,
    priceNote: "Referencia BCV en bolívares · Pago único sin alquiler mensual · Entrega digital",
    whatsapp: {
        phone: "5804249137526",
        defaultMessage: "Hola, quiero información sobre Control de Negocio ($130 USD ref. BCV)."
    },
    video: {
        youtubeId: "",
        localSrc: "./assets/video/demo-almacen.mp4",
        placeholderText: "No se pudo cargar el video demo local (demo-almacen.mp4)."
    },
    modules: [
        {
            id: "pedidos",
            title: "Pedidos y WhatsApp",
            summary: "Catálogo con foto y precio, menú descargable en PDF, cálculo con tasa del día (Bs. / $), ticket cliente o comanda de cocina (58 mm / 80 mm) y pase directo a caja."
        },
        {
            id: "caja",
            title: "Caja e Historial",
            summary: "Cuadre diario de ingresos, salidas y movimientos sin conexión ni rentas mensuales."
        },
        {
            id: "fiados",
            title: "Fiados",
            summary: "Saldos por cobrar, abonos parciales, cuentas activas y avisos de vencimiento para cobrar con respaldo."
        },
        {
            id: "almacen",
            title: "Stock / Almacén",
            summary: "Entradas por pacas, bultos o unidades con SKU, umbral mínimo, conteo de agotados y descuento automático al vender."
        },
        {
            id: "recetas",
            title: "Productos / Recetas",
            summary: "Alta de artículos, categorías, lotes o tandas y detalle de insumos para mantener el catálogo ordenado."
        },
        {
            id: "costos-graficos",
            title: "Costos, Simulador y Gráficos",
            summary: "Costo por tanda o lote, margen y ganancia neta estimada, junto con ranking visual de rotación por unidades o ingresos."
        }
    ],
    licenses: [
        {
            title: "Licencia digital para Windows",
            body: "Aplicación de escritorio para Windows 10 y 11 con archivo SQLite en tu equipo; $130 USD ref. BCV una sola vez, sin mensualidades. Se envía por correo o Google Drive e incluye ayuda para montar tus primeros productos."
        },
        {
            title: "Condiciones y alcance",
            body: "Uso exclusivo para el negocio titular. Cubre arranque, carga guiada del catálogo inicial y 15 días de soporte técnico. Las copias de seguridad corren por cuenta del comercio; ajustes a medida, averías de PC o borrados externos quedan fuera."
        }
    ],
    faq: [
        {
            q: "¿Funciona sin internet?",
            a: "Sí, la operación diaria de caja, inventario, fiados y registros corre directo en tu PC."
        },
        {
            q: "¿Incluye soporte técnico y carga inicial?",
            a: "Sí, 15 días de soporte técnico para instalar, subir el catálogo base y resolver dudas (sin visitas presenciales ni guardia 24/7)."
        },
        {
            q: "¿Cómo se entrega el software?",
            a: "Por correo electrónico o enlace de Google Drive."
        },
        {
            q: "¿Cómo se manejan los respaldos?",
            a: "Guarda copias periódicas de tu archivo de trabajo en un pendrive, disco externo o carpeta aparte."
        },
        {
            q: "¿Cuál es el precio y qué pasa si cambio de PC?",
            a: "El monto anclado a tasa BCV cubre la licencia; si migras de equipo o necesitas revisar una copia, consúltalo con Navarro en tu ventana inicial."
        }
    ]
};
