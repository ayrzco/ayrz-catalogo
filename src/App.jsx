import React, { useState, useEffect, useMemo, useRef } from 'react';

// ============================================================================
// ÍCONOS INTEGRADOS (SIN DEPENDENCIAS EXTERNAS)
// ============================================================================

const makeSvgIcon = (paths) => ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {paths}
  </svg>
);

const Search = makeSvgIcon(
  <>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </>
);

const ShoppingBag = makeSvgIcon(
  <>
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </>
);

const Plus = makeSvgIcon(
  <>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </>
);

const Minus = makeSvgIcon(<line x1="5" y1="12" x2="19" y2="12" />);

const X = makeSvgIcon(
  <>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </>
);

const Check = makeSvgIcon(<polyline points="20 6 9 17 4 12" />);

const Edit3 = makeSvgIcon(
  <>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </>
);

const Trash2 = makeSvgIcon(
  <>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </>
);

const Download = makeSvgIcon(
  <>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </>
);

const Upload = makeSvgIcon(
  <>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </>
);

const Package = makeSvgIcon(
  <>
    <path d="M16.5 9.4l-9-5.19" />
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </>
);

const AlertTriangle = makeSvgIcon(
  <>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </>
);

const TrendingUp = makeSvgIcon(
  <>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </>
);

const Layers = makeSvgIcon(
  <>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </>
);

const DollarSign = makeSvgIcon(
  <>
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </>
);

const ExternalLink = makeSvgIcon(
  <>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </>
);

const RefreshCw = makeSvgIcon(
  <>
    <polyline points="23 4 23 10 17 10" />
    <polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </>
);

const Tag = makeSvgIcon(
  <>
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </>
);

const FileSpreadsheet = makeSvgIcon(
  <>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="16" y2="17" />
  </>
);

const ChevronDown = makeSvgIcon(<polyline points="6 9 12 15 18 9" />);
const ChevronUp = makeSvgIcon(<polyline points="18 15 12 9 6 15" />);

const Sparkles = makeSvgIcon(
  <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
);

const Sun = makeSvgIcon(
  <>
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
  </>
);

const Moon = makeSvgIcon(
  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
);

const ShieldCheck = makeSvgIcon(
  <>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </>
);

const Info = makeSvgIcon(
  <>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </>
);

const ImageIcon = makeSvgIcon(
  <>
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </>
);

const MessageCircle = makeSvgIcon(
  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
);

const Copy = makeSvgIcon(
  <>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </>
);

// ============================================================================
// CLAVES DE ALMACENAMIENTO LOCAL Y CONFIGURACIÓN INICIAL
// ============================================================================

const STORAGE_KEY_PRODUCTS = 'ayrz_skincare_products_v2';
const STORAGE_KEY_STORE = 'ayrz_skincare_store_v2';
const STORAGE_KEY_FAQS = 'ayrz_skincare_faqs_v2';

// Pega aquí tu enlace publicado en la web (CSV) de Google Sheets si quieres fijarlo en el código
const DEFAULT_SHEET_CSV_URL = '';
const WHOLESALE_MIN_ITEMS = 3;

const INITIAL_STORE_CONFIG = {
  brandName: 'ayrz.',
  logoUrl: '',
  sheetCsvUrl: DEFAULT_SHEET_CSV_URL,
  wholesaleMinUnits: WHOLESALE_MIN_ITEMS,
  instagramHandle: '@ayrz.co',
  instagramUrl: 'https://instagram.com/ayrz.co',
  tiktokHandle: '@ayrz.co',
  tiktokUrl: 'https://tiktok.com/@ayrz.co',
  heroTag: 'CATÁLOGO OFICIAL · POR MENOR & POR MAYOR',
  heroTitleLine1: 'Fórmulas reales,',
  heroTitleLine2: 'piel equilibrada.',
  heroSubtitle:
    'Skincare coreano y dermocosmética seleccionada por ayrz. Llevando 3 o más productos variados a elección accedés automáticamente al precio mayorista en todo tu pedido.',
  whatsappNumber: '5491100000000',
  currencySymbol: '$',
  faqEyebrow: '¿TIENES DUDAS?',
  faqTitle: 'Preguntas Frecuentes',
  faqSubtitle:
    'Todo lo que necesitas saber sobre compras por menor y mayor, envíos, autenticidad y compatibilidad de activos.',
  footerNote: 'Catálogo interactivo con precios por menor, mayorista (3+ u.) y guía de activos.'
};

const INITIAL_FAQS = [
  {
    id: 'faq-wholesale',
    question: '¿Cómo funciona la compra por mayor de 3 productos variados?',
    answer:
      '¡Es súper simple! No necesitás llevar 3 unidades del mismo producto: podés combinar 3 o más productos distintos a tu elección (por ejemplo: 1 limpiador + 1 sérum + 1 crema). Apenas sumás 3 unidades en "Mi Pedido", el carrito activa automáticamente la tarifa mayorista en todos los productos y te muestra el ahorro total.'
  },
  {
    id: 'faq-1',
    question: '¿Los productos son 100% originales e importados?',
    answer:
      'Sí, todos nuestros productos son 100% originales, sellados de fábrica y adquiridos directamente a distribuidores oficiales de Corea del Sur y laboratorios autorizados. Cada envase cuenta con su código de lote y fecha de vencimiento vigente.'
  },
  {
    id: 'faq-2',
    question: '¿Cómo sé si puedo combinar dos sérums en la misma rutina?',
    answer:
      'Al hacer clic en cualquier producto del catálogo verás su "Semáforo de Compatibilidad de Activos". Allí indicamos exactamente con qué ingredientes potencia sus resultados y cuáles conviene alternar (por ejemplo, usar vitamina C de día y retinol o ácidos exfoliantes de noche).'
  },
  {
    id: 'faq-3',
    question: '¿Cómo realizo mi pedido y qué medios de pago aceptan?',
    answer:
      'Agrega todos los productos que quieras a "Mi Pedido" usando el botón de cada tarjeta. Luego presiona "Enviar pedido por WhatsApp" para recibir confirmación de stock inmediata, coordinar el envío y abonar por transferencia, efectivo o tarjeta.'
  }
];

const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Madagascar Centella Ampoule',
    brand: 'SKIN1004',
    category: 'Sérums & Activos',
    need: 'Calmar Rojeces',
    volume: '55 ml',
    retailPrice: 32900,
    wholesalePrice: 26500,
    costPrice: 19500,
    stock: 12,
    minStock: 4,
    description:
      'Ampolla calmante y reparadora formulada con 100% extracto puro de Centella Asiática de Madagascar. Su textura acuosa ultraligera se absorbe al instante sin dejar residuos grasos, ayudando a reducir el enrojecimiento visible y fortalecer la barrera cutánea.',
    keyIngredients: ['Centella Asiática 100%', 'Asiaticósido', 'Sin Fragancia'],
    compatibleActives: ['Ácido Hialurónico', 'Niacinamida', 'Retinol', 'Vitamina C', 'Ceramidas', 'AHA / BHA'],
    incompatibleActives: ['Ninguno (es un activo universal calmante)'],
    usageTime: 'AM / PM',
    routineStep: 'Paso 3 · Sérum (después del tónico)',
    skinType: 'Piel Sensible · Todo tipo de piel',
    stickerText: 'TOP FAVORITO',
    stickerColor: 'pink',
    bottleShape: 'dropper',
    accentTint: '#E3D7FF',
    imageUrl: '',
    featured: true
  },
  {
    id: 'prod-2',
    name: 'Bean Essence Exfoliante & Hidratante',
    brand: 'Mixsoon',
    category: 'Tónicos & Esencias',
    need: 'Hidratación Profunda',
    volume: '50 ml',
    retailPrice: 38500,
    wholesalePrice: 31200,
    costPrice: 23000,
    stock: 7,
    minStock: 3,
    description:
      'Esencia multifunción de textura elástica rica en aminoácidos provenientes de fermento de soja, granada, cebada y pera. Hidrata en profundidad revitalizando pieles apagadas y, aplicada con masaje circular sobre piel seca, ayuda a remover células muertas y exceso de sebo.',
    keyIngredients: ['Fermento de Soja', 'Extracto de Granada', 'Aminoácidos'],
    compatibleActives: ['Centella Asiática', 'Ácido Hialurónico', 'Ceramidas', 'Péptidos', 'Niacinamida'],
    incompatibleActives: ['Exfoliantes físicos fuertes el mismo día'],
    usageTime: 'AM / PM',
    routineStep: 'Paso 2 · Esencia (2 a 3 veces/semana si exfolias)',
    skinType: 'Piel Mixta · Piel Opaca o con Textura',
    stickerText: 'VIRAL K-BEAUTY',
    stickerColor: 'yellow',
    bottleShape: 'pump',
    accentTint: '#FFE9CE',
    imageUrl: '',
    featured: true
  },
  {
    id: 'prod-3',
    name: 'Ceramide Ato Concentrate Cream',
    brand: 'ILLIYOON',
    category: 'Hidratación',
    need: 'Barrera Cutánea',
    volume: '200 ml',
    retailPrice: 34000,
    wholesalePrice: 27800,
    costPrice: 20500,
    stock: 9,
    minStock: 3,
    description:
      'Crema hidratante intensiva con cápsulas patentadas de ceramidas vegetales que se funden con el calor de la piel para restaurar la función barrera. Fórmula hipoalergénica, libre de perfume y aceites minerales, ideal para sellar la hidratación sin obstruir poros.',
    keyIngredients: ['Ceramidas Encapsuladas', 'Ácidos Grasos', 'Colesterol'],
    compatibleActives: ['Retinol / Retinal', 'Ácidos AHA / BHA', 'Vitamina C', 'Niacinamida', 'Centella'],
    incompatibleActives: ['Ninguno (ideal para compensar activos irritantes)'],
    usageTime: 'AM / PM',
    routineStep: 'Paso 4 · Hidratante final (antes del solar de día)',
    skinType: 'Piel Seca · Sensible · Deshidratada',
    stickerText: 'PIEL SENSIBLE',
    stickerColor: 'lime',
    bottleShape: 'tube',
    accentTint: '#DDF7E3',
    imageUrl: '',
    featured: true
  },
  {
    id: 'prod-4',
    name: 'Bakuchiol Plumping Capsule Cream',
    brand: 'EQQUALBERRY',
    category: 'Hidratación',
    need: 'Barrera Cutánea',
    volume: '50 ml',
    retailPrice: 36800,
    wholesalePrice: 29900,
    costPrice: 22000,
    stock: 3,
    minStock: 3,
    description:
      'Crema en gel con cápsulas concentradas de Bakuchiol al 99% de pureza, péptidos y niacinamida. Estimula la elasticidad y suaviza líneas finas funcionando como alternativa vegetal suave al retinol, sin causar descamación ni fotosensibilidad.',
    keyIngredients: ['Bakuchiol 99%', 'Péptidos', 'Niacinamida'],
    compatibleActives: ['Ácido Hialurónico', 'Centella Asiática', 'Ceramidas', 'Péptidos'],
    incompatibleActives: ['Ácidos exfoliantes fuertes (AHA/BHA) en la misma aplicación'],
    usageTime: 'AM / PM',
    routineStep: 'Paso 4 · Crema hidratante antiedad',
    skinType: 'Todo tipo · Primeros signos de edad',
    stickerText: 'ÚLTIMAS UNIDADES',
    stickerColor: 'violet',
    bottleShape: 'jar',
    accentTint: '#EFE7FF',
    imageUrl: '',
    featured: false
  },
  {
    id: 'prod-5',
    name: 'Tranexamic Acid + Glutathione Eye Cream',
    brand: 'Mary&May',
    category: 'Contorno de Ojos',
    need: 'Manchas / Luminosidad',
    volume: '30 g',
    retailPrice: 21900,
    wholesalePrice: 17500,
    costPrice: 12800,
    stock: 10,
    minStock: 3,
    description:
      'Tratamiento despigmentante y antioxidante para el contorno de ojos formulado con 1.000 ppm de Ácido Tranexámico, Glutatión y Vitamina C derivada. Ayuda a aclarar ojeras pigmentadas (marrones/violáceas) e hidratar la zona sin textura pesada.',
    keyIngredients: ['Ácido Tranexámico', 'Glutatión', 'Vitamina C'],
    compatibleActives: ['Ácido Hialurónico', 'Ceramidas', 'Niacinamida', 'Protector Solar'],
    incompatibleActives: ['Retinol puro de alta concentración en el párpado'],
    usageTime: 'AM / PM',
    routineStep: 'Paso 3.5 · Contorno de ojos (antes de la crema)',
    skinType: 'Ojeras Pigmentadas · Todo tipo',
    stickerText: 'BEST SELLER',
    stickerColor: 'yellow',
    bottleShape: 'tube',
    accentTint: '#FFF4D2',
    imageUrl: '',
    featured: false
  },
  {
    id: 'prod-6',
    name: 'Niacinamide 10% + Zinc 1%',
    brand: 'The Ordinary',
    category: 'Sérums & Activos',
    need: 'Control de Brillo',
    volume: '30 ml',
    retailPrice: 22400,
    wholesalePrice: 17900,
    costPrice: 13200,
    stock: 14,
    minStock: 4,
    description:
      'Sérum concentrado seborregulador con Niacinamida (Vitamina B3) al 10% y Zinc PCA al 1%. Ayuda a equilibrar la producción de grasa, minimizar la apariencia de poros dilatados, mejorar la textura irregular y reforzar la barrera cutánea.',
    keyIngredients: ['Niacinamida 10%', 'Zinc PCA 1%', 'Vitamina B3'],
    compatibleActives: ['Ácido Hialurónico', 'Centella Asiática', 'Salicílico (BHA)', 'Retinol', 'Ceramidas'],
    incompatibleActives: ['Vitamina C pura (Ácido L-Ascórbico) en el mismo paso'],
    usageTime: 'AM / PM',
    routineStep: 'Paso 3 · Sérum regulador (2 gotas)',
    skinType: 'Piel Mixta · Piel Grasa',
    stickerText: 'CONTROL SEBO',
    stickerColor: 'coral',
    bottleShape: 'dropper',
    accentTint: '#E9E6F2',
    imageUrl: '',
    featured: false
  },
  {
    id: 'prod-7',
    name: 'Hyalu-Cica Water-Fit Sun Serum SPF50+',
    brand: 'SKIN1004',
    category: 'Protección Solar',
    need: 'Hidratación Profunda',
    volume: '50 ml',
    retailPrice: 31200,
    wholesalePrice: 24900,
    costPrice: 18500,
    stock: 0,
    minStock: 4,
    description:
      'Protector solar químico de amplio espectro SPF50+ PA++++ con textura de sérum acuoso. Combina Ácido Hialurónico y Centella Asiática para hidratar y calmar mientras protege contra rayos UV, sin dejar rastro blanco ni sensación grasosa.',
    keyIngredients: ['SPF50+ PA++++', 'Ácido Hialurónico', 'Centella Asiática'],
    compatibleActives: ['Vitamina C (potencia protección antioxidante)', 'Niacinamida', 'Todos los activos de día'],
    incompatibleActives: ['Ninguno (paso obligatorio final de día)'],
    usageTime: 'AM',
    routineStep: 'Paso 5 · Último paso de la rutina de día',
    skinType: 'Todo tipo de piel · Uso diario',
    stickerText: '',
    stickerColor: 'pink',
    bottleShape: 'pump',
    accentTint: '#E0F5FF',
    imageUrl: '',
    featured: false
  }
];

const STICKER_STYLES = {
  pink: 'bg-[#FF3B70] text-white',
  yellow: 'bg-[#ffd80c] text-[#1E0B2E]',
  lime: 'bg-[#3ccb09] text-[#1E0B2E]',
  violet: 'bg-[#8a53ff] text-white',
  coral: 'bg-[#fd4b38] text-white'
};

// ============================================================================
// UTILIDADES DE FORMATO Y PARSER CSV
// ============================================================================

function formatCurrency(amount, symbol = '$') {
  const num = Math.max(0, Number(amount) || 0);
  return `${symbol}${num.toLocaleString('es-AR')}`;
}

function getStockBadge(stock, minStock = 3) {
  const qty = Math.max(0, Number(stock) || 0);
  const min = Math.max(1, Number(minStock) || 3);
  if (qty === 0) {
    return {
      available: false,
      label: 'Sin stock',
      classes: 'bg-[#fd4b38]/12 text-[#a61d0f] border-[#fd4b38]/30'
    };
  }
  if (qty <= min) {
    return {
      available: true,
      label: `¡Últimas ${qty} u.!`,
      classes: 'bg-[#ffd80c]/30 text-[#1E0B2E] border-[#ffd80c]'
    };
  }
  return {
    available: true,
    label: 'Disponible',
    classes: 'bg-[#3ccb09]/12 text-[#175e00] border-[#3ccb09]/30'
  };
}

function parseCSVRows(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell.trim());
        cell = '';
      } else if (ch === '\n' || (ch === '\r' && next === '\n')) {
        row.push(cell.trim());
        if (row.some((c) => c !== '')) rows.push(row);
        row = [];
        cell = '';
        if (ch === '\r') i++;
      } else {
        cell += ch;
      }
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    if (row.some((c) => c !== '')) rows.push(row);
  }
  return rows;
}

function parseNumericPrice(raw) {
  if (typeof raw === 'number') return raw;
  const cleaned = String(raw || '').replace(/[^\d.,]/g, '').replace(/\./g, '').replace(',', '.');
  return Math.max(0, Math.round(Number(cleaned) || 0));
}

function mapCsvToProducts(csvText) {
  const rows = parseCSVRows(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) =>
    h
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '_')
  );

  const idx = (names) => {
    for (const n of names) {
      const found = headers.indexOf(n);
      if (found !== -1) return found;
    }
    return -1;
  };

  const iName = idx(['nombre', 'producto', 'name']);
  const iBrand = idx(['marca', 'brand']);
  const iCat = idx(['categoria', 'tipo', 'category']);
  const iNeed = idx(['necesidad', 'objetivo', 'need']);
  const iRetail = idx(['precio_menor', 'precio_minorista', 'precio', 'retail']);
  const iWholesale = idx(['precio_mayor', 'precio_mayorista', 'mayor', 'wholesale']);
  const iCost = idx(['costo', 'precio_costo', 'cost']);
  const iStock = idx(['stock', 'cantidad', 'unidades']);
  const iVol = idx(['volumen', 'contenido', 'tamano', 'volume']);
  const iTime = idx(['momento', 'uso', 'horario', 'time']);
  const iDesc = idx(['descripcion', 'detalle', 'description']);
  const iActives = idx(['activos', 'ingredientes', 'key_ingredients']);
  const iComb = idx(['combina_con', 'compatible_con', 'compatible']);
  const iAvoid = idx(['evitar_con', 'no_combinar', 'incompatible']);
  const iSticker = idx(['sticker', 'etiqueta', 'badge']);
  const iImg = idx(['imagen', 'foto', 'image', 'url_imagen']);
  const iIcon = idx(['icono', 'envase', 'shape']);

  const accents = ['#E3D7FF', '#FFE9CE', '#DDF7E3', '#EFE7FF', '#FFF4D2', '#E0F5FF'];
  const stickerColors = ['pink', 'yellow', 'lime', 'violet', 'coral'];

  return rows
    .slice(1)
    .map((r, rowIndex) => {
      const name = iName !== -1 ? r[iName] : '';
      if (!name) return null;

      const retail = iRetail !== -1 ? parseNumericPrice(r[iRetail]) : 0;
      const wholesaleRaw = iWholesale !== -1 ? parseNumericPrice(r[iWholesale]) : 0;
      const wholesale = wholesaleRaw > 0 ? wholesaleRaw : Math.round(retail * 0.82);

      const splitCsvList = (val) =>
        (val || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

      const rawShape = (iIcon !== -1 ? r[iIcon] : '').toLowerCase();
      const validShapes = ['dropper', 'pump', 'tube', 'jar', 'spray', 'mist'];
      const bottleShape = validShapes.includes(rawShape)
        ? rawShape === 'mist'
          ? 'spray'
          : rawShape
        : 'dropper';

      return {
        id: `sheet-prod-${rowIndex + 1}`,
        name,
        brand: (iBrand !== -1 && r[iBrand]) || 'ayrz. Selection',
        category: (iCat !== -1 && r[iCat]) || 'Sérums & Activos',
        need: (iNeed !== -1 && r[iNeed]) || 'Hidratación Profunda',
        volume: (iVol !== -1 && r[iVol]) || '',
        retailPrice: retail,
        wholesalePrice: wholesale,
        costPrice: iCost !== -1 ? parseNumericPrice(r[iCost]) : 0,
        stock: iStock !== -1 ? Math.max(0, parseInt(r[iStock], 10) || 0) : 5,
        minStock: 3,
        description:
          (iDesc !== -1 && r[iDesc]) ||
          'Fórmula dermatológica seleccionada para potenciar tu rutina diaria.',
        keyIngredients:
          iActives !== -1 && r[iActives] ? splitCsvList(r[iActives]) : ['Fórmula Activa'],
        compatibleActives:
          iComb !== -1 && r[iComb]
            ? splitCsvList(r[iComb])
            : ['Ácido Hialurónico', 'Ceramidas', 'Centella Asiática'],
        incompatibleActives:
          iAvoid !== -1 && r[iAvoid] ? splitCsvList(r[iAvoid]) : ['Ninguno'],
        usageTime: (iTime !== -1 && r[iTime]) || 'AM / PM',
        routineStep: 'Aplicar según orden de textura (ligera a densa)',
        skinType: 'Todo tipo de piel',
        stickerText: (iSticker !== -1 && r[iSticker] ? r[iSticker] : '').toUpperCase(),
        stickerColor: stickerColors[rowIndex % stickerColors.length],
        bottleShape,
        accentTint: accents[rowIndex % accents.length],
        imageUrl: (iImg !== -1 && r[iImg]) || '',
        featured: rowIndex < 3
      };
    })
    .filter(Boolean);
}

// ============================================================================
// COMPONENTES VISUALES DE MARCA E ILUSTRACIONES DE ENVASES
// ============================================================================

function AyrzWordmark({ logoUrl, brandName = 'ayrz.', variant = 'light', className = 'h-7' }) {
  if (logoUrl) {
    return <img src={logoUrl} alt={brandName} className={`${className} w-auto object-contain`} />;
  }
  const textFill = variant === 'light' ? '#E3D7FF' : '#1E0B2E';
  return (
    <span className={`inline-flex items-baseline font-black tracking-tighter select-none ${className}`}>
      <span className="text-2xl sm:text-3xl leading-none" style={{ color: textFill }}>
        {brandName.replace(/\.$/, '')}
      </span>
      <span className="text-2xl sm:text-3xl leading-none text-[#FF3B70]">.</span>
    </span>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function SkincareBottleIllustration({ shape = 'dropper', accentTint = '#E3D7FF', brand = 'ayrz.' }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden p-4"
      style={{ backgroundColor: accentTint }}
    >
      <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/40 pointer-events-none" />
      <div className="absolute -left-4 -bottom-6 w-20 h-20 rounded-full bg-white/30 pointer-events-none" />

      {shape === 'dropper' && (
        <svg viewBox="0 0 100 120" className="w-20 h-24 drop-shadow-sm">
          <path d="M44 10 C44 5, 56 5, 56 10 L57 24 L43 24 Z" fill="#1E0B2E" />
          <rect x="39" y="23" width="22" height="9" rx="3" fill="#FF3B70" />
          <rect x="30" y="32" width="40" height="74" rx="12" fill="#FFFFFF" stroke="#1E0B2E" strokeWidth="2.5" />
          <rect x="35" y="48" width="30" height="36" rx="6" fill={accentTint} />
          <circle cx="50" cy="66" r="5" fill="#FF3B70" />
        </svg>
      )}

      {shape === 'pump' && (
        <svg viewBox="0 0 100 120" className="w-20 h-24 drop-shadow-sm">
          <path d="M36 12 L62 12 L62 18 L53 18 L53 26 L45 26 L45 18 L36 18 Z" fill="#1E0B2E" />
          <rect x="38" y="25" width="24" height="10" rx="3" fill="#FF3B70" />
          <rect x="28" y="35" width="44" height="72" rx="14" fill="#FFFFFF" stroke="#1E0B2E" strokeWidth="2.5" />
          <rect x="34" y="50" width="32" height="38" rx="8" fill={accentTint} />
          <rect x="40" y="64" width="20" height="4" rx="2" fill="#1E0B2E" />
        </svg>
      )}

      {shape === 'tube' && (
        <svg viewBox="0 0 100 120" className="w-20 h-24 drop-shadow-sm">
          <path d="M26 16 L74 16 L68 90 L32 90 Z" fill="#FFFFFF" stroke="#1E0B2E" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="26" y1="22" x2="74" y2="22" stroke="#1E0B2E" strokeWidth="2" />
          <rect x="39" y="90" width="22" height="16" rx="4" fill="#1E0B2E" />
          <circle cx="50" cy="54" r="10" fill={accentTint} />
          <circle cx="50" cy="54" r="4" fill="#FF3B70" />
        </svg>
      )}

      {shape === 'jar' && (
        <svg viewBox="0 0 100 120" className="w-20 h-24 drop-shadow-sm">
          <rect x="24" y="36" width="52" height="14" rx="6" fill="#1E0B2E" />
          <rect x="22" y="50" width="56" height="52" rx="16" fill="#FFFFFF" stroke="#1E0B2E" strokeWidth="2.5" />
          <rect x="30" y="62" width="40" height="26" rx="8" fill={accentTint} />
          <circle cx="50" cy="75" r="4.5" fill="#FF3B70" />
        </svg>
      )}

      {shape === 'spray' && (
        <svg viewBox="0 0 100 120" className="w-20 h-24 drop-shadow-sm">
          <rect x="42" y="14" width="16" height="12" rx="3" fill="#FF3B70" />
          <rect x="38" y="26" width="24" height="10" rx="3" fill="#1E0B2E" />
          <rect x="31" y="36" width="38" height="70" rx="14" fill="#FFFFFF" stroke="#1E0B2E" strokeWidth="2.5" />
          <circle cx="50" cy="70" r="11" fill={accentTint} />
        </svg>
      )}

      <span className="mt-1 text-[9px] font-black uppercase tracking-widest text-[#1E0B2E]/50">
        {brand}
      </span>
    </div>
  );
}

// ============================================================================
// APLICACIÓN PRINCIPAL: PORTAFOLIO & CATÁLOGO EDITABLE AYRZ.
// ============================================================================

export default function App() {
  // --- Estados Persistentes ---
  const [storeConfig, setStoreConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STORE);
      return saved ? { ...INITIAL_STORE_CONFIG, ...JSON.parse(saved) } : INITIAL_STORE_CONFIG;
    } catch {
      return INITIAL_STORE_CONFIG;
    }
  });

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PRODUCTS);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [faqs, setFaqs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_FAQS);
      return saved ? JSON.parse(saved) : INITIAL_FAQS;
    } catch {
      return INITIAL_FAQS;
    }
  });

  // --- Acceso Oculto al Modo Admin (?admin=true o 5 clics en logo del footer) ---
  const [adminUnlocked, setAdminUnlocked] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === 'true';
  });
  const [footerLogoClicks, setFooterLogoClicks] = useState(0);

  // --- Estados de Navegación y Modo Admin ---
  const [isAdminMode, setIsAdminMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === 'true';
  });
  const [adminTab, setAdminTab] = useState('catalog'); // 'catalog' | 'inventory'
  const [isSyncingSheet, setIsSyncingSheet] = useState(false);
  const [lastSheetSync, setLastSheetSync] = useState(null);

  // --- Filtros del Catálogo ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedBrand, setSelectedBrand] = useState('Todas');
  const [selectedNeed, setSelectedNeed] = useState('Todas');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  // --- Filtro del Panel de Stock ---
  const [stockFilter, setStockFilter] = useState('all'); // 'all' | 'low' | 'out'

  // --- Carrito / Pedido Múltiple WhatsApp ---
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerNote, setCustomerNote] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // --- Modales y Acordeones ---
  const [selectedProductModal, setSelectedProductModal] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isStoreSettingsOpen, setIsStoreSettingsOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState('faq-wholesale');
  const [editingFaq, setEditingFaq] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const fileInputImportRef = useRef(null);
  const logoUploadInputRef = useRef(null);
  const productImageUploadRef = useRef(null);

  const triggerToast = (text, type = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3200);
  };

  // --- Guardado automático local ---
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STORE, JSON.stringify(storeConfig));
    } catch (e) {
      console.error(e);
    }
  }, [storeConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FAQS, JSON.stringify(faqs));
    } catch (e) {
      console.error(e);
    }
  }, [faqs]);

  // --- Sincronización Automática desde Google Sheets CSV ---
  const syncFromGoogleSheet = async (csvUrl, silent = false) => {
    const cleanUrl = (csvUrl || '').trim();
    if (!cleanUrl) return;
    setIsSyncingSheet(true);
    try {
      const separator = cleanUrl.includes('?') ? '&' : '?';
      const response = await fetch(`${cleanUrl}${separator}_cb=${Date.now()}`);
      if (!response.ok) throw new Error('Error al descargar CSV');
      const csvText = await response.text();
      const parsedProducts = mapCsvToProducts(csvText);
      if (parsedProducts.length > 0) {
        setProducts(parsedProducts);
        setLastSheetSync(
          new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
        );
        if (!silent) {
          triggerToast(`Catálogo sincronizado (${parsedProducts.length} productos desde Google Sheets)`);
        }
      } else if (!silent) {
        triggerToast('La hoja está vacía o los encabezados no coinciden', 'error');
      }
    } catch (err) {
      console.error(err);
      if (!silent) {
        triggerToast('No se pudo leer el enlace CSV. Verifica que esté "Publicado en la web".', 'error');
      }
    } finally {
      setIsSyncingSheet(false);
    }
  };

  useEffect(() => {
    const activeCsvUrl = storeConfig.sheetCsvUrl || DEFAULT_SHEET_CSV_URL;
    if (activeCsvUrl) {
      syncFromGoogleSheet(activeCsvUrl, true);
    }
  }, []);

  // --- Opciones dinámicas de filtros ---
  const categories = useMemo(
    () => ['Todos', ...Array.from(new Set(products.map((p) => p.category).filter(Boolean)))],
    [products]
  );

  const brands = useMemo(
    () => ['Todas', ...Array.from(new Set(products.map((p) => p.brand).filter(Boolean)))],
    [products]
  );

  const needs = useMemo(
    () => ['Todas', ...Array.from(new Set(products.map((p) => p.need).filter(Boolean)))],
    [products]
  );

  const featuredProducts = useMemo(() => {
    const flagged = products.filter((p) => p.featured);
    return (flagged.length >= 3 ? flagged : products).slice(0, 3);
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (selectedCategory !== 'Todos' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'Todas' && p.brand !== selectedBrand) return false;
      if (selectedNeed !== 'Todas' && p.need !== selectedNeed) return false;
      if (onlyAvailable && (Number(p.stock) || 0) <= 0) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = (p.name || '').toLowerCase().includes(q);
        const matchBrand = (p.brand || '').toLowerCase().includes(q);
        const matchDesc = (p.description || '').toLowerCase().includes(q);
        const matchActives = (p.keyIngredients || []).some((a) => a.toLowerCase().includes(q));
        if (!matchName && !matchBrand && !matchDesc && !matchActives) return false;
      }
      return true;
    });
  }, [products, selectedCategory, selectedBrand, selectedNeed, onlyAvailable, searchQuery]);

  // --- Cálculos de Inventario & Stock (Vista Vendedor con Márgenes Menor y Mayor) ---
  const inventoryStats = useMemo(() => {
    let totalUnits = 0;
    let totalCostValue = 0;
    let totalRetailValue = 0;
    let totalWholesaleValue = 0;
    let lowStockCount = 0;
    let outOfStockCount = 0;

    products.forEach((p) => {
      const qty = Math.max(0, Number(p.stock) || 0);
      const cost = Math.max(0, Number(p.costPrice) || 0);
      const retail = Math.max(0, Number(p.retailPrice ?? p.price) || 0);
      const wholesale = Math.max(0, Number(p.wholesalePrice ?? retail) || 0);
      const min = Math.max(0, Number(p.minStock) || 3);

      totalUnits += qty;
      totalCostValue += qty * cost;
      totalRetailValue += qty * retail;
      totalWholesaleValue += qty * wholesale;

      if (qty === 0) outOfStockCount += 1;
      else if (qty <= min) lowStockCount += 1;
    });

    return {
      totalProducts: products.length,
      totalUnits,
      totalCostValue,
      totalRetailValue,
      totalWholesaleValue,
      estimatedRetailProfit: totalRetailValue - totalCostValue,
      estimatedWholesaleProfit: totalWholesaleValue - totalCostValue,
      lowStockCount,
      outOfStockCount
    };
  }, [products]);

  const filteredInventoryProducts = useMemo(() => {
    return products.filter((p) => {
      const qty = Math.max(0, Number(p.stock) || 0);
      const min = Math.max(0, Number(p.minStock) || 3);
      if (stockFilter === 'out') return qty === 0;
      if (stockFilter === 'low') return qty > 0 && qty <= min;
      return true;
    });
  }, [products, stockFilter]);

  // --- Controles de Stock Rápidos ---
  const handleAdjustStock = (id, delta) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: Math.max(0, (Number(p.stock) || 0) + delta) } : p
      )
    );
  };

  const handleSetExactStock = (id, rawVal) => {
    const num = Math.max(0, parseInt(rawVal, 10) || 0);
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: num } : p)));
  };

  const handleRegisterQuickSale = (item) => {
    if ((Number(item.stock) || 0) <= 0) return;
    handleAdjustStock(item.id, -1);
    triggerToast(`Venta registrada: -1 ${item.name}`);
  };

  // --- Lógica de Carrito Inteligente (Menor vs. Mayorista a partir de 3 unidades variadas) ---
  const wholesaleThreshold = Math.max(2, Number(storeConfig.wholesaleMinUnits) || WHOLESALE_MIN_ITEMS);

  const addToCart = (product, e) => {
    if (e) e.stopPropagation();
    const maxStock = Math.max(0, Number(product.stock) || 0);
    if (maxStock <= 0) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        if (existing.quantity >= maxStock) {
          triggerToast(`Stock máximo alcanzado (${maxStock} u.)`, 'error');
          return prev;
        }
        return prev.map((item) =>
          item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId: product.id, quantity: 1 }];
    });
    triggerToast(`Agregado: ${product.name}`);
  };

  const updateCartQuantity = (productId, delta) => {
    const prod = products.find((p) => p.id === productId);
    const maxStock = Math.max(0, Number(prod?.stock) || 99);

    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId) return item;
          const nextQty = Math.min(maxStock, item.quantity + delta);
          return nextQty > 0 ? { ...item, quantity: nextQty } : null;
        })
        .filter(Boolean)
    );
  };

  const rawCartItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const retailUnit = Math.max(0, Number(product.retailPrice ?? product.price) || 0);
        const wholesaleUnit = Math.max(0, Number(product.wholesalePrice ?? retailUnit) || 0);
        return {
          ...item,
          product,
          retailUnit,
          wholesaleUnit
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartTotalUnits = useMemo(
    () => rawCartItems.reduce((acc, item) => acc + item.quantity, 0),
    [rawCartItems]
  );

  const isWholesaleActive = cartTotalUnits >= wholesaleThreshold;
  const unitsNeededForWholesale = Math.max(0, wholesaleThreshold - cartTotalUnits);

  const cartDetails = useMemo(() => {
    return rawCartItems.map((item) => {
      const activeUnitPrice = isWholesaleActive ? item.wholesaleUnit : item.retailUnit;
      const retailSubtotal = item.retailUnit * item.quantity;
      const activeSubtotal = activeUnitPrice * item.quantity;
      return {
        ...item,
        activeUnitPrice,
        retailSubtotal,
        subtotal: activeSubtotal
      };
    });
  }, [rawCartItems, isWholesaleActive]);

  const cartRetailTotal = useMemo(
    () => cartDetails.reduce((acc, item) => acc + item.retailSubtotal, 0),
    [cartDetails]
  );

  const cartTotalAmount = useMemo(
    () => cartDetails.reduce((acc, item) => acc + item.subtotal, 0),
    [cartDetails]
  );

  const cartTotalSavings = Math.max(0, cartRetailTotal - cartTotalAmount);

  const buildWhatsAppOrderUrl = () => {
    const sym = storeConfig.currencySymbol;
    const tierLabel = isWholesaleActive
      ? `TARIFA MAYORISTA (${cartTotalUnits} productos variados)`
      : `TARIFA MINORISTA (${cartTotalUnits} ${cartTotalUnits === 1 ? 'producto' : 'productos'})`;

    const lines = cartDetails.map(
      (item, idx) =>
        `${idx + 1}. *${item.product.brand}* - ${item.product.name} (x${item.quantity} · ${formatCurrency(item.activeUnitPrice, sym)} c/u) → *${formatCurrency(item.subtotal, sym)}*`
    );

    let msg = `¡Hola *${storeConfig.brandName}*! Quisiera realizar el siguiente pedido:\n`;
    msg += `🏷️ *Modalidad:* ${tierLabel}\n\n`;
    msg += lines.join('\n');
    msg += `\n\n*Total a abonar:* ${formatCurrency(cartTotalAmount, sym)}`;
    if (isWholesaleActive && cartTotalSavings > 0) {
      msg += `\n✨ *Ahorro mayorista:* ${formatCurrency(cartTotalSavings, sym)}`;
    }
    if (customerName.trim()) msg += `\n*Nombre:* ${customerName.trim()}`;
    if (customerNote.trim()) msg += `\n*Nota / Zona de envío:* ${customerNote.trim()}`;
    msg += `\n\n¿Me confirmas disponibilidad y datos de pago?`;

    const cleanPhone = (storeConfig.whatsappNumber || '').replace(/\D/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
  };

  // --- CRUD Productos ---
  const handleOpenNewProduct = () => {
    setEditingProduct({
      id: '',
      name: '',
      brand: '',
      category: 'Sérums & Activos',
      need: 'Calmar Rojeces',
      volume: '30 ml',
      retailPrice: 0,
      wholesalePrice: 0,
      costPrice: 0,
      stock: 5,
      minStock: 2,
      description: '',
      ingredientsInput: '',
      compatibleInput: 'Ácido Hialurónico, Ceramidas, Centella Asiática',
      incompatibleInput: 'Ninguno',
      usageTime: 'AM / PM',
      routineStep: 'Paso 3 · Sérum',
      skinType: 'Todo tipo de piel',
      stickerText: '',
      stickerColor: 'pink',
      bottleShape: 'dropper',
      accentTint: '#E3D7FF',
      imageUrl: '',
      featured: false
    });
  };

  const handleOpenEditProduct = (product, e) => {
    if (e) e.stopPropagation();
    const retail = Number(product.retailPrice ?? product.price) || 0;
    const wholesale = Number(product.wholesalePrice ?? retail) || 0;
    setEditingProduct({
      ...product,
      retailPrice: retail,
      wholesalePrice: wholesale,
      ingredientsInput: (product.keyIngredients || []).join(', '),
      compatibleInput: (product.compatibleActives || []).join(', '),
      incompatibleInput: (product.incompatibleActives || []).join(', ')
    });
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!editingProduct.name.trim() || !editingProduct.brand.trim()) {
      triggerToast('Completa el nombre y la marca del producto.', 'error');
      return;
    }

    const parseList = (str) =>
      (str || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

    const retail = Math.max(0, Number(editingProduct.retailPrice) || 0);
    const wholesale = Math.max(0, Number(editingProduct.wholesalePrice) || retail);

    const cleaned = {
      ...editingProduct,
      name: editingProduct.name.trim(),
      brand: editingProduct.brand.trim(),
      category: editingProduct.category.trim() || 'Sérums & Activos',
      need: editingProduct.need.trim() || 'Hidratación Profunda',
      volume: (editingProduct.volume || '').trim(),
      retailPrice: retail,
      wholesalePrice: wholesale,
      costPrice: Math.max(0, Number(editingProduct.costPrice) || 0),
      stock: Math.max(0, parseInt(editingProduct.stock, 10) || 0),
      minStock: Math.max(0, parseInt(editingProduct.minStock, 10) || 2),
      keyIngredients: parseList(editingProduct.ingredientsInput),
      compatibleActives: parseList(editingProduct.compatibleInput),
      incompatibleActives: parseList(editingProduct.incompatibleInput),
      stickerText: (editingProduct.stickerText || '').trim().toUpperCase()
    };

    delete cleaned.ingredientsInput;
    delete cleaned.compatibleInput;
    delete cleaned.incompatibleInput;

    if (cleaned.id) {
      setProducts((prev) => prev.map((p) => (p.id === cleaned.id ? cleaned : p)));
      triggerToast('Ficha del producto actualizada');
    } else {
      setProducts((prev) => [{ ...cleaned, id: `prod-${Date.now()}` }, ...prev]);
      triggerToast('¡Producto agregado al catálogo!');
    }
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id, e) => {
    if (e) e.stopPropagation();
    setProducts((prev) => prev.filter((p) => p.id !== id));
    triggerToast('Producto eliminado');
  };

  const handleDuplicateProduct = (product, e) => {
    if (e) e.stopPropagation();
    const copy = {
      ...product,
      id: `prod-${Date.now()}`,
      name: `${product.name} (Copia)`
    };
    setProducts((prev) => [copy, ...prev]);
    triggerToast('Producto duplicado');
  };

  // --- CRUD Preguntas Frecuentes ---
  const handleSaveFaq = (e) => {
    e.preventDefault();
    if (!editingFaq.question.trim() || !editingFaq.answer.trim()) return;
    if (editingFaq.id) {
      setFaqs((prev) => prev.map((f) => (f.id === editingFaq.id ? editingFaq : f)));
      triggerToast('Pregunta actualizada');
    } else {
      const created = { ...editingFaq, id: `faq-${Date.now()}` };
      setFaqs((prev) => [...prev, created]);
      setOpenFaqId(created.id);
      triggerToast('Pregunta agregada');
    }
    setEditingFaq(null);
  };

  const handleDeleteFaq = (id) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    triggerToast('Pregunta eliminada');
  };

  // --- Subida de Imágenes y Exportación JSON ---
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setEditingProduct((prev) => ({ ...prev, imageUrl: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleLogoImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setStoreConfig((prev) => ({ ...prev, logoUrl: reader.result }));
      triggerToast('Logo actualizado');
    };
    reader.readAsDataURL(file);
  };

  const handleExportJSON = () => {
    const payload = { storeConfig, products, faqs };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `catalogo-ayrz-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    triggerToast('Respaldo JSON descargado');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed.storeConfig) setStoreConfig({ ...INITIAL_STORE_CONFIG, ...parsed.storeConfig });
        if (Array.isArray(parsed.products)) setProducts(parsed.products);
        if (Array.isArray(parsed.faqs)) setFaqs(parsed.faqs);
        triggerToast('Catálogo restaurado correctamente');
      } catch {
        triggerToast('Archivo JSON inválido', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleFooterLogoSecretTap = () => {
    const nextCount = footerLogoClicks + 1;
    if (nextCount >= 5) {
      setAdminUnlocked(true);
      setIsAdminMode(true);
      setFooterLogoClicks(0);
      triggerToast('Acceso Admin desbloqueado');
    } else {
      setFooterLogoClicks(nextCount);
    }
  };

  return (
    <div
      className="min-h-screen text-[#1E0B2E] selection:bg-[#FF3B70] selection:text-white"
      style={{
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        backgroundColor: '#F2F0F8'
      }}
    >
      <style>{`
        .playful-shadow {
          box-shadow: rgba(30, 11, 46, 0.14) 0px 24px 60px 0px, rgba(30, 11, 46, 0.06) 0px 2px 8px 0px;
        }
        .playful-shadow-hover:hover {
          box-shadow: rgba(30, 11, 46, 0.22) 0px 30px 72px 0px, rgba(30, 11, 46, 0.09) 0px 4px 12px 0px;
          transform: translateY(-4px);
        }
        .fictional-yellow-ring {
          box-shadow: 0 0 0 2.5px #ffd80c;
        }
      `}</style>

      {/* TOAST FLOTANTE */}
      {toastMessage && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-full text-xs sm:text-sm font-extrabold shadow-2xl flex items-center gap-2 transition-all ${
            toastMessage.type === 'error'
              ? 'bg-[#fd4b38] text-white'
              : 'bg-[#1E0B2E] text-white fictional-yellow-ring'
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#ffd80c]" />
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* ====================================================================
          1. BARRA SUPERIOR (Partiful Dark Nav + Logo ayrz. + Redes + Bolsita)
         ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#1E0B2E] text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Logo ayrz. + Redes Sociales */}
          <div className="flex items-center gap-4 shrink-0">
            <a href="#top" className="flex items-center">
              <AyrzWordmark
                logoUrl={storeConfig.logoUrl}
                brandName={storeConfig.brandName}
                variant="light"
                className="h-7"
              />
            </a>

            <div className="hidden lg:flex items-center gap-2 border-l border-white/15 pl-4">
              <a
                href={storeConfig.instagramUrl || 'https://instagram.com/ayrz.co'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/8 hover:bg-[#FF3B70] text-xs font-semibold text-[#E3D7FF] hover:text-white transition"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>{storeConfig.instagramHandle || '@ayrz.co'}</span>
              </a>
              <a
                href={storeConfig.tiktokUrl || 'https://tiktok.com/@ayrz.co'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/8 hover:bg-[#FF3B70] text-xs font-semibold text-[#E3D7FF] hover:text-white transition"
              >
                <TikTokIcon className="w-3.5 h-3.5" />
                <span>{storeConfig.tiktokHandle || '@ayrz.co'}</span>
              </a>
            </div>
          </div>

          {/* Buscador central desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md bg-white/10 rounded-full px-3.5 py-1.5 border border-white/10 focus-within:border-[#FF3B70] focus-within:bg-white/15 transition">
            <Search className="w-4 h-4 text-[#E3D7FF]/70 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar producto, marca o activo (ej. Centella)..."
              className="w-full bg-transparent px-2.5 text-xs text-white placeholder:text-white/55 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Controles Derecha: Bolsita de Pedido + Botón Admin (Solo visible si adminUnlocked) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsCartOpen(true)}
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                isWholesaleActive
                  ? 'bg-[#3ccb09] text-[#1E0B2E] shadow-md'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              <ShoppingBag
                className={`w-4 h-4 ${isWholesaleActive ? 'text-[#1E0B2E]' : 'text-[#E3D7FF]'}`}
              />
              <span className="hidden sm:inline">
                {isWholesaleActive ? 'Pedido Mayorista' : 'Mi Pedido'}
              </span>
              {cartTotalUnits > 0 && (
                <span
                  className={`px-2 py-0.5 text-[11px] font-black rounded-full ${
                    isWholesaleActive ? 'bg-[#1E0B2E] text-white' : 'bg-[#FF3B70] text-white'
                  }`}
                >
                  {cartTotalUnits}
                </span>
              )}
            </button>

            {adminUnlocked && (
              <button
                onClick={() => {
                  const next = !isAdminMode;
                  setIsAdminMode(next);
                  if (!next) setAdminTab('catalog');
                  triggerToast(
                    next ? 'Modo Admin / Editor activado' : 'Volviste a la vista de cliente'
                  );
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  isAdminMode
                    ? 'bg-[#FF3B70] text-white fictional-yellow-ring'
                    : 'bg-white text-[#1E0B2E] hover:bg-[#E3D7FF]'
                }`}
              >
                <Edit3 className="w-4 h-4" />
                <span>{isAdminMode ? 'Admin Activo' : 'Editor / Admin'}</span>
              </button>
            )}
          </div>
        </div>

        {/* ==================================================================
            BARRA DE CONTROL DE ADMINISTRADOR (Catálogo vs. Control de Stock + Sheet)
           ================================================================== */}
        {adminUnlocked && isAdminMode && (
          <div className="bg-[#29103d] border-t border-[#ffd80c]/40 py-2.5 px-4">
            <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 bg-[#1E0B2E] p-1 rounded-full border border-white/10">
                <button
                  onClick={() => setAdminTab('catalog')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer ${
                    adminTab === 'catalog'
                      ? 'bg-[#FF3B70] text-white'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Vista Catálogo</span>
                </button>

                <button
                  onClick={() => setAdminTab('inventory')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer ${
                    adminTab === 'inventory'
                      ? 'bg-[#ffd80c] text-[#1E0B2E]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>Control de Stock ({inventoryStats.totalUnits} u.)</span>
                  {(inventoryStats.lowStockCount > 0 || inventoryStats.outOfStockCount > 0) && (
                    <span className="w-2 h-2 rounded-full bg-[#fd4b38]" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                {storeConfig.sheetCsvUrl && (
                  <button
                    onClick={() => syncFromGoogleSheet(storeConfig.sheetCsvUrl, false)}
                    disabled={isSyncingSheet}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3ccb09] text-[#1E0B2E] font-extrabold transition cursor-pointer hover:brightness-105"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncingSheet ? 'animate-spin' : ''}`} />
                    <span>{isSyncingSheet ? 'Sincronizando...' : 'Sincronizar Sheet'}</span>
                  </button>
                )}

                <button
                  onClick={handleOpenNewProduct}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF3B70] hover:bg-[#e62e60] text-white font-bold transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Nuevo Producto</span>
                </button>

                <button
                  onClick={() => setIsStoreSettingsOpen(true)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#1E0B2E] hover:bg-[#E3D7FF] font-bold transition cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-[#FF3B70]" />
                  <span>Google Sheet & Tienda</span>
                </button>

                <button
                  onClick={handleExportJSON}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold transition cursor-pointer"
                  title="Descargar respaldo JSON"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Exportar</span>
                </button>

                <button
                  onClick={() => fileInputImportRef.current?.click()}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold transition cursor-pointer"
                  title="Importar respaldo JSON"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Importar</span>
                </button>
                <input
                  ref={fileInputImportRef}
                  type="file"
                  accept=".json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          VISTA B (EXCLUSIVA ADMIN): PANEL DE CONTROL DE STOCK E INVENTARIO
         ==================================================================== */}
      {adminUnlocked && isAdminMode && adminTab === 'inventory' ? (
        <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#FF3B70] mb-1">
                PANEL PRIVADO DE VENDEDOR
              </span>
              <h1 className="font-black italic text-3xl sm:text-5xl text-[#1E0B2E] tracking-tight">
                Control de Stock e Inventario
              </h1>
            </div>
            <button
              onClick={handleOpenNewProduct}
              className="px-5 py-3 rounded-full bg-[#FF3B70] text-white font-bold text-sm flex items-center gap-2 shadow-lg fictional-yellow-ring cursor-pointer self-start"
            >
              <Plus className="w-4 h-4" />
              <span>Agregar Producto al Inventario</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            <div className="bg-white rounded-[30px] p-5 playful-shadow border border-[#1E0B2E]/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#1E0B2E]/55 uppercase">
                  Unidades Totales
                </span>
                <div className="w-8 h-8 rounded-full bg-[#E3D7FF] text-[#1E0B2E] flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
              </div>
              <p className="font-black text-3xl text-[#1E0B2E]">{inventoryStats.totalUnits}</p>
              <p className="text-xs text-[#1E0B2E]/60 mt-1">
                En {inventoryStats.totalProducts} referencias activas
              </p>
            </div>

            <div className="bg-white rounded-[30px] p-5 playful-shadow border border-[#1E0B2E]/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#1E0B2E]/55 uppercase">
                  Capital en Stock
                </span>
                <div className="w-8 h-8 rounded-full bg-[#F2F0F8] text-[#1E0B2E] flex items-center justify-center">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <p className="font-black text-2xl sm:text-3xl text-[#1E0B2E]">
                {formatCurrency(inventoryStats.totalCostValue, storeConfig.currencySymbol)}
              </p>
              <p className="text-xs text-[#1E0B2E]/60 mt-1">Valuado a costo unitario</p>
            </div>

            <div className="bg-white rounded-[30px] p-5 playful-shadow border border-[#1E0B2E]/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#1E0B2E]/55 uppercase">
                  Ganancia Estimada
                </span>
                <div className="w-8 h-8 rounded-full bg-[#3ccb09]/15 text-[#175e00] flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <p className="font-black text-2xl sm:text-3xl text-[#175e00]">
                {formatCurrency(inventoryStats.estimatedRetailProfit, storeConfig.currencySymbol)}
              </p>
              <p className="text-xs text-[#1E0B2E]/65 mt-1">
                En mayorista:{' '}
                <strong>
                  {formatCurrency(inventoryStats.estimatedWholesaleProfit, storeConfig.currencySymbol)}
                </strong>
              </p>
            </div>

            <div className="bg-white rounded-[30px] p-5 playful-shadow border border-[#1E0B2E]/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#1E0B2E]/55 uppercase">
                  Alertas de Reposición
                </span>
                <div className="w-8 h-8 rounded-full bg-[#ffd80c]/40 text-[#1E0B2E] flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-black text-3xl text-[#fd4b38]">
                  {inventoryStats.outOfStockCount}
                </span>
                <span className="text-xs font-bold text-[#1E0B2E]/70">agotados</span>
                <span className="font-black text-2xl text-[#1E0B2E]">
                  {inventoryStats.lowStockCount}
                </span>
                <span className="text-xs font-bold text-[#1E0B2E]/70">bajos</span>
              </div>
              <p className="text-xs text-[#1E0B2E]/60 mt-1">Control por mínimo configurado</p>
            </div>
          </div>

          <div className="bg-white rounded-[36px] p-5 sm:p-8 playful-shadow border border-[#1E0B2E]/5">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                {[
                  { id: 'all', label: `Todos (${products.length})` },
                  { id: 'low', label: `Stock Bajo (${inventoryStats.lowStockCount})` },
                  { id: 'out', label: `Agotados (${inventoryStats.outOfStockCount})` }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setStockFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold transition cursor-pointer ${
                      stockFilter === tab.id
                        ? 'bg-[#1E0B2E] text-white'
                        : 'bg-[#F2F0F8] text-[#1E0B2E] hover:bg-[#E3D7FF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#1E0B2E]/10 text-[11px] font-extrabold uppercase tracking-wider text-[#1E0B2E]/50">
                    <th className="py-3 pr-4">Producto & Marca</th>
                    <th className="py-3 px-3">Estado</th>
                    <th className="py-3 px-3 text-center">Stock</th>
                    <th className="py-3 px-3 text-right">Costo</th>
                    <th className="py-3 px-3 text-right">Menor</th>
                    <th className="py-3 px-3 text-right">Mayor (3+)</th>
                    <th className="py-3 pl-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E0B2E]/8 text-sm">
                  {filteredInventoryProducts.map((item) => {
                    const badge = getStockBadge(item.stock, item.minStock);
                    const cost = Number(item.costPrice) || 0;
                    const retail = Number(item.retailPrice ?? item.price) || 0;
                    const wholesale = Number(item.wholesalePrice ?? retail) || 0;

                    return (
                      <tr key={item.id} className="hover:bg-[#F2F0F8]/60 transition-colors">
                        <td className="py-4 pr-4">
                          <span className="text-[10px] font-black uppercase tracking-wider text-[#FF3B70] block">
                            {item.brand} · {item.category}
                          </span>
                          <span className="font-bold text-[#1E0B2E]">{item.name}</span>
                        </td>

                        <td className="py-4 px-3 whitespace-nowrap">
                          <span
                            className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${badge.classes}`}
                          >
                            {badge.label}
                          </span>
                        </td>

                        <td className="py-4 px-3">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => handleAdjustStock(item.id, -1)}
                              className="w-8 h-8 rounded-full bg-[#F2F0F8] hover:bg-[#E3D7FF] text-[#1E0B2E] flex items-center justify-center font-bold cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min="0"
                              value={item.stock}
                              onChange={(e) => handleSetExactStock(item.id, e.target.value)}
                              className="w-14 text-center font-black text-base py-1 rounded-xl bg-[#F2F0F8] border border-[#1E0B2E]/10 focus:outline-none focus:border-[#FF3B70]"
                            />
                            <button
                              onClick={() => handleAdjustStock(item.id, 1)}
                              className="w-8 h-8 rounded-full bg-[#F2F0F8] hover:bg-[#E3D7FF] text-[#1E0B2E] flex items-center justify-center font-bold cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                        <td className="py-4 px-3 text-right font-medium text-[#1E0B2E]/70 whitespace-nowrap">
                          {formatCurrency(cost, storeConfig.currencySymbol)}
                        </td>

                        <td className="py-4 px-3 text-right font-extrabold text-[#1E0B2E] whitespace-nowrap">
                          {formatCurrency(retail, storeConfig.currencySymbol)}
                        </td>

                        <td className="py-4 px-3 text-right font-extrabold text-[#175e00] whitespace-nowrap">
                          {formatCurrency(wholesale, storeConfig.currencySymbol)}
                        </td>

                        <td className="py-4 pl-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              onClick={() => handleRegisterQuickSale(item)}
                              disabled={(Number(item.stock) || 0) <= 0}
                              className="px-3 py-1.5 rounded-full bg-[#1E0B2E] hover:bg-[#FF3B70] disabled:opacity-35 text-white text-xs font-bold transition cursor-pointer"
                            >
                              -1 Venta
                            </button>
                            <button
                              onClick={(e) => handleOpenEditProduct(item, e)}
                              className="p-2 rounded-full bg-[#F2F0F8] hover:bg-[#E3D7FF] text-[#1E0B2E] cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      ) : (
        /* ==================================================================
            VISTA A: PORTAFOLIO & CATÁLOGO DE PRODUCTOS (CLIENTE + EDITOR)
           ================================================================== */
        <>
          {/* 2. HERO EDITORIAL */}
          <section
            id="top"
            className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 px-4 sm:px-6"
            style={{
              background:
                'linear-gradient(155deg, #F2F0F8 0%, #E3D7FF 46%, #ffe3ed 85%, #F2F0F8 100%)'
            }}
          >
            <div className="max-w-[1200px] mx-auto relative">
              <div className="md:hidden mb-6">
                <div className="flex items-center bg-white rounded-full px-4 py-2.5 playful-shadow border border-[#1E0B2E]/10">
                  <Search className="w-4 h-4 text-[#1E0B2E]/50" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar producto, marca o activo..."
                    className="w-full bg-transparent px-2.5 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="hidden md:flex items-center justify-between pointer-events-none mb-2">
                <span className="inline-block px-4 py-1.5 rounded-[10px] bg-[#ffd80c] text-[#1E0B2E] font-black text-xs tracking-wider uppercase rotate-[-5deg] shadow-sm">
                  ★ MAYORISTA DESDE 3 PRODUCTOS VARIADOS
                </span>
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#8a53ff] text-white font-black text-xs tracking-wider uppercase rotate-[4deg] shadow-sm">
                  K-BEAUTY & DERMO ORIGINAL
                </span>
              </div>

              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/85 text-[#FF3B70] font-black text-[11px] tracking-widest uppercase mb-4 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{storeConfig.heroTag}</span>
                </span>

                <h1 className="font-black italic text-4xl sm:text-6xl md:text-[72px] text-[#1E0B2E] leading-[0.98] tracking-tight">
                  {storeConfig.heroTitleLine1}
                  <span className="block text-[#FF3B70]">{storeConfig.heroTitleLine2}</span>
                </h1>

                <p className="mt-5 text-sm sm:text-base md:text-lg text-[#1E0B2E]/75 max-w-2xl mx-auto leading-relaxed font-medium">
                  {storeConfig.heroSubtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="#catalogo-grid"
                    className="px-7 py-3.5 rounded-full bg-[#FF3B70] hover:bg-[#e62e60] text-white font-extrabold text-sm shadow-lg transition"
                  >
                    Explorar Catálogo
                  </a>
                  <a
                    href="#faq-section"
                    className="px-6 py-3.5 rounded-full bg-white hover:bg-[#E3D7FF] text-[#1E0B2E] font-extrabold text-sm border border-[#1E0B2E]/10 transition"
                  >
                    Cómo comprar por mayor
                  </a>
                </div>
              </div>

              {/* Fila de 3 Productos Destacados Inclinados (Playful App Tiles) */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {featuredProducts.map((item, idx) => {
                  const rotations = [
                    'sm:rotate-[-3deg]',
                    'sm:translate-y-[-6px]',
                    'sm:rotate-[3deg]'
                  ];
                  const retail = Number(item.retailPrice ?? item.price) || 0;
                  const wholesale = Number(item.wholesalePrice ?? retail) || 0;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedProductModal(item)}
                      className={`group bg-white rounded-[34px] p-4 playful-shadow playful-shadow-hover transition-all duration-300 cursor-pointer border border-[#1E0B2E]/5 ${rotations[idx % 3]}`}
                    >
                      <div className="h-32 rounded-[22px] overflow-hidden mb-3 relative">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <SkincareBottleIllustration
                            shape={item.bottleShape}
                            accentTint={item.accentTint}
                            brand={item.brand}
                          />
                        )}
                        <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-[#1E0B2E] text-white text-[11px] font-extrabold">
                          {formatCurrency(retail, storeConfig.currencySymbol)}
                        </span>
                        <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#3ccb09] text-[#1E0B2E] text-[10px] font-black">
                          Mayor: {formatCurrency(wholesale, storeConfig.currencySymbol)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-black uppercase tracking-wider text-[#FF3B70]">
                          {item.brand}
                        </p>
                        <span className="text-[10px] font-bold text-[#1E0B2E]/55">
                          {item.usageTime}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-sm text-[#1E0B2E] line-clamp-1 mt-0.5">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#1E0B2E]/65 line-clamp-2 mt-1">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. CATÁLOGO CON BANNER DE PRECIOS MAYORISTAS Y FILTROS */}
          <section
            id="catalogo-grid"
            className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-20"
          >
            {/* Banner Informativo de Compra Mayorista (3+ productos variados) */}
            <div
              onClick={() => setIsCartOpen(true)}
              className="mb-8 rounded-[28px] p-4 sm:px-6 sm:py-4 bg-[#1E0B2E] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xl cursor-pointer border border-[#ffd80c]/40 hover:border-[#ffd80c] transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#ffd80c] text-[#1E0B2E] flex items-center justify-center shrink-0">
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-extrabold text-white">
                    ✨ ¡Precios Mayoristas activos! Llevando{' '}
                    <span className="text-[#ffd80c] underline decoration-wavy">
                      {wholesaleThreshold} o más productos (pueden ser variados a elección)
                    </span>{' '}
                    accedés automáticamente al precio por mayor en todo tu pedido.
                  </p>
                  <p className="text-[11px] text-[#E3D7FF] mt-0.5">
                    {isWholesaleActive
                      ? `¡Ya tenés ${cartTotalUnits} productos en tu bolsita! Estás ahorrando ${formatCurrency(cartTotalSavings, storeConfig.currencySymbol)}.`
                      : cartTotalUnits > 0
                      ? `Llevás ${cartTotalUnits} ${cartTotalUnits === 1 ? 'producto' : 'productos'}: sumá ${unitsNeededForWholesale} más para activar el precio mayorista.`
                      : 'Combiná limpiadores, sérums, cremas o protectores solares como prefieras.'}
                  </p>
                </div>
              </div>

              <span className="px-4 py-2 rounded-full bg-[#FF3B70] text-white text-xs font-extrabold whitespace-nowrap shrink-0">
                {isWholesaleActive
                  ? 'Ver ahorro en bolsita →'
                  : `Armar combo (${cartTotalUnits}/${wholesaleThreshold})`}
              </span>
            </div>

            {/* Píldoras de Filtro: Categorías, Marcas y Necesidades */}
            <div className="bg-white rounded-[32px] p-5 sm:p-6 playful-shadow border border-[#1E0B2E]/5 mb-9 space-y-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#1E0B2E]/45 block mb-2">
                  Filtrar por Tipo de Producto
                </span>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-extrabold transition cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-[#1E0B2E] text-white shadow-sm'
                          : 'bg-[#F2F0F8] text-[#1E0B2E] hover:bg-[#E3D7FF]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#1E0B2E]/8">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#1E0B2E]/45 block mb-2">
                    Filtrar por Marca
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {brands.map((brand) => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(brand)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                          selectedBrand === brand
                            ? 'bg-[#FF3B70] text-white'
                            : 'bg-[#F2F0F8] text-[#1E0B2E]/80 hover:bg-[#E3D7FF]'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#1E0B2E]/45 block mb-2">
                    Objetivo / Necesidad de Piel
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {needs.map((need) => (
                      <button
                        key={need}
                        onClick={() => setSelectedNeed(need)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                          selectedNeed === need
                            ? 'bg-[#8a53ff] text-white'
                            : 'bg-[#F2F0F8] text-[#1E0B2E]/80 hover:bg-[#E3D7FF]'
                        }`}
                      >
                        {need}
                      </button>
                    ))}

                    <button
                      onClick={() => setOnlyAvailable(!onlyAvailable)}
                      className={`ml-auto px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition cursor-pointer ${
                        onlyAvailable
                          ? 'bg-[#3ccb09]/20 border-[#3ccb09] text-[#175e00]'
                          : 'bg-white border-[#1E0B2E]/15 text-[#1E0B2E]/70'
                      }`}
                    >
                      {onlyAvailable ? '✓ Solo en stock' : 'Solo en stock'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Grilla de Productos */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-[38px] p-12 text-center playful-shadow">
                <p className="font-black italic text-2xl text-[#1E0B2E] mb-2">
                  No encontramos productos con esos filtros
                </p>
                <p className="text-sm text-[#1E0B2E]/65 mb-5">
                  Prueba limpiando la búsqueda o seleccionando otra categoría o marca.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('Todos');
                    setSelectedBrand('Todas');
                    setSelectedNeed('Todas');
                    setOnlyAvailable(false);
                    setSearchQuery('');
                  }}
                  className="px-6 py-3 rounded-full bg-[#FF3B70] text-white text-xs font-extrabold cursor-pointer"
                >
                  Ver todos los productos
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product, index) => {
                  const stickerStyle =
                    STICKER_STYLES[product.stickerColor] || STICKER_STYLES.pink;
                  const stockInfo = getStockBadge(product.stock, product.minStock);
                  const tiltClass = index % 2 === 0 ? 'rotate-[-4deg]' : 'rotate-[4deg]';
                  const inCartItem = cart.find((c) => c.productId === product.id);
                  const retail = Number(product.retailPrice ?? product.price) || 0;
                  const wholesale = Number(product.wholesalePrice ?? retail) || 0;

                  return (
                    <article
                      key={product.id}
                      onClick={() => setSelectedProductModal(product)}
                      className={`group relative bg-white rounded-[38px] p-5 playful-shadow playful-shadow-hover transition-all duration-300 flex flex-col justify-between cursor-pointer border border-[#1E0B2E]/5 ${
                        isAdminMode ? 'ring-2 ring-[#ffd80c]/75' : ''
                      }`}
                    >
                      {/* Sticker inclinado (Fictional) */}
                      {product.stickerText && (
                        <span
                          className={`absolute -top-3 right-5 z-10 px-3.5 py-1 rounded-[10px] text-[10px] font-black tracking-wider uppercase shadow-md ${stickerStyle} ${tiltClass}`}
                        >
                          {product.stickerText}
                        </span>
                      )}

                      {/* Controles rápidos de edición sobre la tarjeta */}
                      {adminUnlocked && isAdminMode && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute top-3 left-3 z-20 flex items-center gap-1 bg-[#1E0B2E]/90 backdrop-blur-sm p-1 rounded-full"
                        >
                          <button
                            onClick={(e) => handleOpenEditProduct(product, e)}
                            className="p-1.5 rounded-full bg-[#ffd80c] text-[#1E0B2E] cursor-pointer"
                            title="Editar ficha"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => handleDuplicateProduct(product, e)}
                            className="p-1.5 rounded-full bg-white/15 text-white hover:bg-white/30 cursor-pointer"
                            title="Duplicar"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={(e) => handleDeleteProduct(product.id, e)}
                            className="p-1.5 rounded-full bg-[#fd4b38] text-white cursor-pointer"
                            title="Eliminar"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      <div>
                        {/* Imagen o Ilustración de Envase */}
                        <div className="h-48 rounded-[26px] overflow-hidden mb-4 relative">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <SkincareBottleIllustration
                              shape={product.bottleShape}
                              accentTint={product.accentTint}
                              brand={product.brand}
                            />
                          )}

                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border backdrop-blur-sm bg-white/90 ${stockInfo.classes}`}
                            >
                              {stockInfo.label}
                            </span>

                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1E0B2E]/85 text-white text-[10px] font-bold">
                              {product.usageTime === 'AM' && <Sun className="w-3 h-3 text-[#ffd80c]" />}
                              {product.usageTime === 'PM' && <Moon className="w-3 h-3 text-[#E3D7FF]" />}
                              <span>{product.usageTime}</span>
                            </span>
                          </div>
                        </div>

                        {/* Marca, Categoría y Título */}
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[11px] font-black uppercase tracking-wider text-[#FF3B70]">
                            {product.brand}
                          </span>
                          <span className="text-[11px] font-semibold text-[#1E0B2E]/50">
                            {product.volume || product.category}
                          </span>
                        </div>

                        <h3 className="font-extrabold text-lg text-[#1E0B2E] leading-snug group-hover:text-[#FF3B70] transition-colors">
                          {product.name}
                        </h3>

                        <p className="mt-2 text-xs text-[#1E0B2E]/70 leading-relaxed line-clamp-3">
                          {product.description}
                        </p>

                        {/* Píldoras de Activos Principales */}
                        <div className="mt-3 mb-4 flex flex-wrap gap-1.5">
                          {(product.keyIngredients || []).slice(0, 3).map((ing, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-full bg-[#F2F0F8] text-[#1E0B2E] text-[10px] font-bold"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Footer Tarjeta: Precio por Menor + Precio Mayorista + Botón Agregar */}
                      <div className="pt-4 border-t border-[#1E0B2E]/8 flex items-end justify-between gap-2">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E0B2E]/45">
                              Menor:
                            </span>
                            <span
                              className={`font-black text-xl sm:text-2xl tracking-tight ${
                                isWholesaleActive
                                  ? 'line-through text-[#1E0B2E]/40 text-base'
                                  : 'text-[#1E0B2E]'
                              }`}
                            >
                              {formatCurrency(retail, storeConfig.currencySymbol)}
                            </span>
                          </div>

                          <div className="inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full bg-[#3ccb09]/15 border border-[#3ccb09]/30">
                            <span className="text-[10px] font-extrabold text-[#175e00]">
                              Mayor ({wholesaleThreshold}+ u.):
                            </span>
                            <span className="text-xs font-black text-[#175e00]">
                              {formatCurrency(wholesale, storeConfig.currencySymbol)}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={(e) => addToCart(product, e)}
                          disabled={!stockInfo.available}
                          className={`px-4 py-2.5 rounded-full text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer shrink-0 ${
                            !stockInfo.available
                              ? 'bg-[#1E0B2E]/10 text-[#1E0B2E]/40 cursor-not-allowed'
                              : inCartItem
                              ? 'bg-[#1E0B2E] text-[#ffd80c]'
                              : 'bg-[#FF3B70] hover:bg-[#e62e60] text-white shadow-sm'
                          }`}
                        >
                          {!stockInfo.available ? (
                            <span>Agotado</span>
                          ) : inCartItem ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>En pedido ({inCartItem.quantity})</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Agregar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* 4. SECCIÓN DE PREGUNTAS FRECUENTES (Estilo Playful Two-Column FAQ) */}
          <section
            id="faq-section"
            className="py-20 px-4 sm:px-6 border-t border-[#1E0B2E]/8"
            style={{
              background: 'linear-gradient(180deg, #F2F0F8 0%, #E3D7FF 100%)'
            }}
          >
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="inline-block text-xs font-black uppercase tracking-widest text-[#FF3B70] mb-2">
                  {storeConfig.faqEyebrow}
                </span>
                <h2 className="font-black italic text-3xl sm:text-5xl text-[#1E0B2E] leading-tight">
                  {storeConfig.faqTitle}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#1E0B2E]/75 leading-relaxed">
                  {storeConfig.faqSubtitle}
                </p>

                {adminUnlocked && isAdminMode && (
                  <button
                    onClick={() => setEditingFaq({ id: '', question: '', answer: '' })}
                    className="mt-6 px-5 py-2.5 rounded-full bg-[#1E0B2E] text-[#ffd80c] text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Agregar Pregunta Frecuente</span>
                  </button>
                )}
              </div>

              <div className="lg:col-span-7 space-y-4">
                {faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="bg-white rounded-[32px] p-5 sm:p-6 playful-shadow border border-[#1E0B2E]/5 transition-all"
                    >
                      <div
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <h3 className="font-bold italic text-base sm:text-lg text-[#1E0B2E]">
                          {faq.question}
                        </h3>
                        <div className="flex items-center gap-2 shrink-0">
                          {adminUnlocked && isAdminMode && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-1"
                            >
                              <button
                                onClick={() => setEditingFaq(faq)}
                                className="p-1.5 rounded-full bg-[#ffd80c] text-[#1E0B2E] cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteFaq(faq.id)}
                                className="p-1.5 rounded-full bg-[#fd4b38] text-white cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                          <span className="w-8 h-8 rounded-full bg-[#F2F0F8] flex items-center justify-center text-[#1E0B2E]">
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </span>
                        </div>
                      </div>

                      {isOpen && (
                        <p className="mt-3 pt-3 border-t border-[#1E0B2E]/8 text-xs sm:text-sm text-[#1E0B2E]/75 leading-relaxed">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ====================================================================
          FOOTER (Logo ayrz. con 5 toques secretos para Admin + Redes @ayrz.co)
         ==================================================================== */}
      <footer className="bg-[#1E0B2E] text-white py-12 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div onClick={handleFooterLogoSecretTap} className="cursor-pointer" title="ayrz.">
              <AyrzWordmark
                logoUrl={storeConfig.logoUrl}
                brandName={storeConfig.brandName}
                variant="light"
                className="h-8"
              />
            </div>
            <div className="sm:border-l sm:border-white/15 sm:pl-4">
              <p className="text-xs text-[#E3D7FF]">{storeConfig.footerNote}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={storeConfig.instagramUrl || 'https://instagram.com/ayrz.co'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#FF3B70] text-white text-xs font-bold transition"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Instagram {storeConfig.instagramHandle || '@ayrz.co'}</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>

            <a
              href={storeConfig.tiktokUrl || 'https://tiktok.com/@ayrz.co'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#FF3B70] text-white text-xs font-bold transition"
            >
              <TikTokIcon className="w-4 h-4" />
              <span>TikTok {storeConfig.tiktokHandle || '@ayrz.co'}</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>

            {adminUnlocked && (
              <button
                onClick={() => setIsAdminMode(!isAdminMode)}
                className="px-4 py-2 rounded-full bg-[#ffd80c]/15 hover:bg-[#ffd80c]/25 text-xs font-extrabold text-[#ffd80c] transition cursor-pointer"
              >
                {isAdminMode ? 'Cerrar Modo Admin' : 'Editor & Stock'}
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* ====================================================================
          MODAL 1: FICHA DETALLADA DEL PRODUCTO (MENOR + MAYOR + ACTIVOS)
         ==================================================================== */}
      {selectedProductModal && (
        <div
          onClick={() => setSelectedProductModal(null)}
          className="fixed inset-0 z-50 bg-[#1E0B2E]/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[38px] max-w-3xl w-full overflow-hidden shadow-2xl border border-[#1E0B2E]/10 max-h-[92vh] overflow-y-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative min-h-[240px]">
                {selectedProductModal.imageUrl ? (
                  <img
                    src={selectedProductModal.imageUrl}
                    alt={selectedProductModal.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <SkincareBottleIllustration
                    shape={selectedProductModal.bottleShape}
                    accentTint={selectedProductModal.accentTint}
                    brand={selectedProductModal.brand}
                  />
                )}
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-black uppercase tracking-widest text-[#FF3B70]">
                        {selectedProductModal.brand} · {selectedProductModal.category}
                      </span>
                      <h2 className="font-black italic text-2xl sm:text-3xl text-[#1E0B2E] leading-tight mt-1">
                        {selectedProductModal.name}
                      </h2>
                    </div>
                    <button
                      onClick={() => setSelectedProductModal(null)}
                      className="p-2 rounded-full bg-[#F2F0F8] hover:bg-[#E3D7FF] text-[#1E0B2E] cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Badges de rutina */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#1E0B2E] text-white text-[11px] font-bold">
                      <Info className="w-3 h-3 text-[#ffd80c]" />
                      <span>{selectedProductModal.usageTime}</span>
                    </span>
                    {selectedProductModal.volume && (
                      <span className="px-3 py-1 rounded-full bg-[#F2F0F8] text-[#1E0B2E] text-[11px] font-bold">
                        {selectedProductModal.volume}
                      </span>
                    )}
                    <span className="px-3 py-1 rounded-full bg-[#E3D7FF] text-[#1E0B2E] text-[11px] font-bold">
                      {selectedProductModal.skinType}
                    </span>
                  </div>

                  {/* Descripción del producto */}
                  <p className="mt-4 text-xs sm:text-sm text-[#1E0B2E]/80 leading-relaxed">
                    {selectedProductModal.description}
                  </p>

                  {/* Activos Estrella */}
                  <div className="mt-4">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#1E0B2E]/50 block mb-1.5">
                      Activos Principales
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(selectedProductModal.keyIngredients || []).map((ing, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full bg-[#F2F0F8] text-[#1E0B2E] text-xs font-extrabold"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* SEMÁFORO DE COMPATIBILIDAD DE ACTIVOS */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-[#3ccb09]/12 border border-[#3ccb09]/30">
                      <div className="flex items-center gap-1.5 text-xs font-black text-[#175e00] mb-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Se combina bien con:</span>
                      </div>
                      <p className="text-xs text-[#175e00]/90 leading-relaxed font-medium">
                        {(selectedProductModal.compatibleActives || []).join(' · ')}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#fd4b38]/10 border border-[#fd4b38]/25">
                      <div className="flex items-center gap-1.5 text-xs font-black text-[#a61d0f] mb-1.5">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Evitar mezclar con:</span>
                      </div>
                      <p className="text-xs text-[#a61d0f]/90 leading-relaxed font-medium">
                        {(selectedProductModal.incompatibleActives || []).join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Precios Duales (Menor vs Mayor) + Agregar al Pedido */}
                <div className="pt-4 border-t border-[#1E0B2E]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1E0B2E]/50 block">
                        Por Menor
                      </span>
                      <span className="font-black text-2xl text-[#1E0B2E]">
                        {formatCurrency(
                          selectedProductModal.retailPrice ?? selectedProductModal.price,
                          storeConfig.currencySymbol
                        )}
                      </span>
                    </div>

                    <div className="pl-4 border-l border-[#1E0B2E]/15">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#175e00] block">
                        Por Mayor ({wholesaleThreshold}+ variados)
                      </span>
                      <span className="font-black text-2xl text-[#175e00]">
                        {formatCurrency(
                          selectedProductModal.wholesalePrice ??
                            selectedProductModal.retailPrice ??
                            selectedProductModal.price,
                          storeConfig.currencySymbol
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {adminUnlocked && isAdminMode && (
                      <button
                        onClick={() => {
                          const target = selectedProductModal;
                          setSelectedProductModal(null);
                          handleOpenEditProduct(target);
                        }}
                        className="px-4 py-3 rounded-full bg-[#ffd80c] text-[#1E0B2E] font-extrabold text-xs cursor-pointer"
                      >
                        Editar
                      </button>
                    )}

                    <button
                      onClick={(e) => {
                        addToCart(selectedProductModal, e);
                        setSelectedProductModal(null);
                      }}
                      disabled={(Number(selectedProductModal.stock) || 0) <= 0}
                      className="px-6 py-3.5 rounded-full bg-[#FF3B70] hover:bg-[#e62e60] disabled:bg-[#1E0B2E]/20 text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        {(Number(selectedProductModal.stock) || 0) > 0
                          ? 'Agregar a mi pedido'
                          : 'Sin stock disponible'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 2: CREAR / EDITAR PRODUCTO (CON PRECIO MENOR, MAYOR Y COSTO)
         ==================================================================== */}
      {editingProduct && (
        <div
          onClick={() => setEditingProduct(null)}
          className="fixed inset-0 z-50 bg-[#1E0B2E]/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <form
            onSubmit={handleSaveProduct}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[36px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl fictional-yellow-ring max-h-[92vh] overflow-y-auto space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF3B70]">
                  EDITOR DE FICHA
                </span>
                <h3 className="font-black italic text-2xl text-[#1E0B2E]">
                  {editingProduct.id ? 'Editar Producto' : 'Nuevo Producto'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="p-2 rounded-full bg-[#F2F0F8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Nombre del producto *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#F2F0F8] text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Marca *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.brand}
                  onChange={(e) => setEditingProduct({ ...editingProduct, brand: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#F2F0F8] text-sm font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-2xl bg-[#F2F0F8]">
              <div>
                <label className="block text-[11px] font-extrabold mb-1">Precio Menor</label>
                <input
                  type="number"
                  min="0"
                  value={editingProduct.retailPrice}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, retailPrice: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white text-sm font-black"
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold text-[#175e00] mb-1">
                  Precio Mayor (3+)
                </label>
                <input
                  type="number"
                  min="0"
                  value={editingProduct.wholesalePrice}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, wholesalePrice: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white text-sm font-black text-[#175e00]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold text-[#1E0B2E]/60 mb-1">
                  Costo (Privado)
                </label>
                <input
                  type="number"
                  min="0"
                  value={editingProduct.costPrice}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, costPrice: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold mb-1">Stock (u.)</label>
                <input
                  type="number"
                  min="0"
                  value={editingProduct.stock}
                  onChange={(e) => setEditingProduct({ ...editingProduct, stock: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white text-sm font-black"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Categoría</label>
                <input
                  type="text"
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, category: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-2xl bg-[#F2F0F8] text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Necesidad</label>
                <input
                  type="text"
                  value={editingProduct.need}
                  onChange={(e) => setEditingProduct({ ...editingProduct, need: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-2xl bg-[#F2F0F8] text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Momento (AM/PM)</label>
                <select
                  value={editingProduct.usageTime}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, usageTime: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-2xl bg-[#F2F0F8] text-xs font-bold"
                >
                  <option value="AM / PM">AM / PM</option>
                  <option value="AM">Solo AM (Día)</option>
                  <option value="PM">Solo PM (Noche)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Descripción del producto</label>
              <textarea
                rows={3}
                value={editingProduct.description}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, description: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F2F0F8] text-xs leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Activos estrella (separados por comas)
              </label>
              <input
                type="text"
                value={editingProduct.ingredientsInput}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, ingredientsInput: e.target.value })
                }
                className="w-full px-3.5 py-2 rounded-2xl bg-[#F2F0F8] text-xs font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#175e00] mb-1">
                  Combina bien con (separado por comas)
                </label>
                <input
                  type="text"
                  value={editingProduct.compatibleInput}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, compatibleInput: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-2xl bg-[#3ccb09]/10 text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#a61d0f] mb-1">
                  Evitar mezclar con (separado por comas)
                </label>
                <input
                  type="text"
                  value={editingProduct.incompatibleInput}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, incompatibleInput: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-2xl bg-[#fd4b38]/10 text-xs font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Sticker (opcional)</label>
                <input
                  type="text"
                  placeholder="Ej. TOP FAVORITO"
                  value={editingProduct.stickerText}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, stickerText: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-2xl bg-[#F2F0F8] text-xs font-bold uppercase"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Envase ilustrado</label>
                <select
                  value={editingProduct.bottleShape}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, bottleShape: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-2xl bg-[#F2F0F8] text-xs font-bold"
                >
                  <option value="dropper">Gotero (Sérum)</option>
                  <option value="pump">Dosificador Pump</option>
                  <option value="tube">Tubo (Crema / Solar)</option>
                  <option value="jar">Pote (Crema)</option>
                  <option value="spray">Bruma / Spray</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Foto URL o Subir</label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    placeholder="https://..."
                    value={editingProduct.imageUrl}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, imageUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-2xl bg-[#F2F0F8] text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => productImageUploadRef.current?.click()}
                    className="p-2 rounded-xl bg-[#1E0B2E] text-white cursor-pointer shrink-0"
                    title="Subir imagen"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </button>
                  <input
                    ref={productImageUploadRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-5 py-2.5 rounded-full bg-[#F2F0F8] text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#FF3B70] text-white text-xs font-extrabold shadow-md cursor-pointer"
              >
                Guardar Producto
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ====================================================================
          MODAL 3: EDITAR / AGREGAR PREGUNTA FRECUENTE (FAQ)
         ==================================================================== */}
      {editingFaq && (
        <div
          onClick={() => setEditingFaq(null)}
          className="fixed inset-0 z-50 bg-[#1E0B2E]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleSaveFaq}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[32px] max-w-lg w-full p-6 shadow-2xl fictional-yellow-ring space-y-4"
          >
            <h3 className="font-black italic text-xl text-[#1E0B2E]">
              {editingFaq.id ? 'Editar Pregunta Frecuente' : 'Nueva Pregunta Frecuente'}
            </h3>
            <div>
              <label className="block text-xs font-bold mb-1">Pregunta</label>
              <input
                type="text"
                required
                value={editingFaq.question}
                onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F2F0F8] text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Respuesta</label>
              <textarea
                rows={4}
                required
                value={editingFaq.answer}
                onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F2F0F8] text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingFaq(null)}
                className="px-4 py-2 rounded-full bg-[#F2F0F8] text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#FF3B70] text-white text-xs font-extrabold cursor-pointer"
              >
                Guardar FAQ
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ====================================================================
          MODAL 4: CONEXIÓN GOOGLE SHEETS CSV, LOGO Y REDES SOCIALES
         ==================================================================== */}
      {isStoreSettingsOpen && (
        <div
          onClick={() => setIsStoreSettingsOpen(false)}
          className="fixed inset-0 z-50 bg-[#1E0B2E]/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[36px] max-w-xl w-full p-6 sm:p-8 shadow-2xl fictional-yellow-ring max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF3B70]">
                  SINCRONIZACIÓN EN VIVO & TIENDA
                </span>
                <h3 className="font-black italic text-xl text-[#1E0B2E]">
                  Google Sheets & Config de {storeConfig.brandName}
                </h3>
              </div>
              <button
                onClick={() => setIsStoreSettingsOpen(false)}
                className="p-2 rounded-full bg-[#F2F0F8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#3ccb09]/10 border border-[#3ccb09]/30 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-black text-[#175e00]">
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Enlace Google Sheets (Publicado como CSV)</span>
                  </span>
                  {lastSheetSync && (
                    <span className="text-[10px] font-bold text-[#175e00]">
                      Sincronizado {lastSheetSync}
                    </span>
                  )}
                </div>

                <input
                  type="url"
                  placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
                  value={storeConfig.sheetCsvUrl || ''}
                  onChange={(e) =>
                    setStoreConfig({ ...storeConfig, sheetCsvUrl: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-xs font-medium border border-[#175e00]/20"
                />

                <div className="text-[11px] text-[#1E0B2E]/75 leading-relaxed">
                  <strong>Columnas esperadas en Fila 1:</strong>{' '}
                  <code className="bg-white px-1.5 py-0.5 rounded text-[10px]">
                    nombre, marca, categoria, precio_menor, precio_mayor, costo, stock, volumen,
                    momento, descripcion, activos, combina_con, evitar_con, sticker, imagen, icono
                  </code>
                </div>

                {storeConfig.sheetCsvUrl && (
                  <button
                    type="button"
                    onClick={() => syncFromGoogleSheet(storeConfig.sheetCsvUrl, false)}
                    disabled={isSyncingSheet}
                    className="px-4 py-2 rounded-full bg-[#175e00] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncingSheet ? 'animate-spin' : ''}`} />
                    <span>Probar y Actualizar Ahora</span>
                  </button>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-[#1E0B2E] flex items-center justify-between gap-4">
                <AyrzWordmark
                  logoUrl={storeConfig.logoUrl}
                  brandName={storeConfig.brandName}
                  variant="light"
                  className="h-8"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => logoUploadInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-full bg-[#FF3B70] text-white text-xs font-bold cursor-pointer hover:bg-[#e62e60]"
                  >
                    Subir Logo
                  </button>
                  {storeConfig.logoUrl && (
                    <button
                      type="button"
                      onClick={() => setStoreConfig({ ...storeConfig, logoUrl: '' })}
                      className="px-2.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-semibold cursor-pointer"
                    >
                      Usar ayrz.
                    </button>
                  )}
                  <input
                    ref={logoUploadInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoImageUpload}
                    className="hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-extrabold mb-1">
                    Mín. Mayorista
                  </label>
                  <input
                    type="number"
                    min="2"
                    value={storeConfig.wholesaleMinUnits}
                    onChange={(e) =>
                      setStoreConfig({
                        ...storeConfig,
                        wholesaleMinUnits: Math.max(2, parseInt(e.target.value, 10) || 3)
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#F2F0F8] text-sm text-center font-black"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold mb-1">Moneda</label>
                  <input
                    type="text"
                    value={storeConfig.currencySymbol}
                    onChange={(e) =>
                      setStoreConfig({ ...storeConfig, currencySymbol: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#F2F0F8] text-sm text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold mb-1">WhatsApp</label>
                  <input
                    type="text"
                    value={storeConfig.whatsappNumber}
                    onChange={(e) =>
                      setStoreConfig({ ...storeConfig, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#F2F0F8] text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#F2F0F8]">
                <div>
                  <label className="block text-[11px] font-extrabold mb-1">Instagram</label>
                  <input
                    type="text"
                    value={storeConfig.instagramHandle}
                    onChange={(e) =>
                      setStoreConfig({ ...storeConfig, instagramHandle: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-white text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold mb-1">TikTok</label>
                  <input
                    type="text"
                    value={storeConfig.tiktokHandle}
                    onChange={(e) =>
                      setStoreConfig({ ...storeConfig, tiktokHandle: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-white text-xs font-bold"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setIsStoreSettingsOpen(false);
                if (storeConfig.sheetCsvUrl) {
                  syncFromGoogleSheet(storeConfig.sheetCsvUrl, false);
                } else {
                  triggerToast('Configuración de ayrz. guardada');
                }
              }}
              className="w-full mt-6 py-3 rounded-full bg-[#FF3B70] text-white font-bold text-sm cursor-pointer"
            >
              Guardar y Sincronizar
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          DRAWER LATERAL: CARRITO INTELIGENTE (MENOR VS. MAYORISTA 3+ VARIADOS)
         ==================================================================== */}
      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-50 bg-[#1E0B2E]/60 backdrop-blur-sm flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md h-full p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#1E0B2E]/10">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF3B70]">
                    RESUMEN DE COMPRA
                  </span>
                  <h3 className="font-black italic text-2xl text-[#1E0B2E]">
                    Mi Pedido ({cartTotalUnits})
                  </h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full bg-[#F2F0F8] text-[#1E0B2E] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div
                className={`mt-4 p-3.5 rounded-2xl border ${
                  isWholesaleActive
                    ? 'bg-[#3ccb09]/15 border-[#3ccb09]/40'
                    : 'bg-[#ffd80c]/20 border-[#ffd80c]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                  <span className={isWholesaleActive ? 'text-[#175e00]' : 'text-[#1E0B2E]'}>
                    {isWholesaleActive
                      ? '🎉 ¡PRECIOS MAYORISTAS ACTIVADOS!'
                      : `¡Sumá ${unitsNeededForWholesale} ${
                          unitsNeededForWholesale === 1 ? 'producto más' : 'productos más'
                        } para precio mayorista!`}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white text-[#1E0B2E] text-[10px]">
                    {Math.min(cartTotalUnits, wholesaleThreshold)}/{wholesaleThreshold} u.
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-white/80 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isWholesaleActive ? 'bg-[#3ccb09]' : 'bg-[#FF3B70]'
                    }`}
                    style={{
                      width: `${Math.min(100, (cartTotalUnits / wholesaleThreshold) * 100)}%`
                    }}
                  />
                </div>

                <p className="text-[11px] text-[#1E0B2E]/75 mt-1.5">
                  {isWholesaleActive
                    ? `Todos los productos de tu pedido se calcularon con tarifa mayorista. Estás ahorrando ${formatCurrency(
                        cartTotalSavings,
                        storeConfig.currencySymbol
                      )}.`
                    : `Podés elegir ${wholesaleThreshold} productos variados distintos para activar el descuento.`}
                </p>
              </div>

              {cartDetails.length === 0 ? (
                <div className="py-14 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#F2F0F8] flex items-center justify-center mx-auto mb-3 text-[#1E0B2E]/40">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-[#1E0B2E] mb-1">Tu bolsita está vacía</p>
                  <p className="text-xs text-[#1E0B2E]/65 max-w-xs mx-auto">
                    Elegí 1 o 2 productos a precio por menor, o combiná {wholesaleThreshold}+
                    variados para desbloquear precio mayorista en todo.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mt-4 space-y-3 max-h-[38vh] overflow-y-auto pr-1">
                    {cartDetails.map(
                      ({
                        product,
                        quantity,
                        retailUnit,
                        activeUnitPrice,
                        retailSubtotal,
                        subtotal
                      }) => (
                        <div
                          key={product.id}
                          className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F2F0F8]"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-black uppercase text-[#FF3B70]">
                              {product.brand}
                            </p>
                            <p className="font-bold text-sm text-[#1E0B2E] truncate">
                              {product.name}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              {isWholesaleActive && retailUnit > activeUnitPrice && (
                                <span className="text-[11px] line-through text-[#1E0B2E]/45">
                                  {formatCurrency(retailSubtotal, storeConfig.currencySymbol)}
                                </span>
                              )}
                              <span
                                className={`text-xs font-black ${
                                  isWholesaleActive ? 'text-[#175e00]' : 'text-[#1E0B2E]/85'
                                }`}
                              >
                                {formatCurrency(subtotal, storeConfig.currencySymbol)}
                              </span>
                              <span className="text-[10px] text-[#1E0B2E]/50">
                                ({formatCurrency(activeUnitPrice, storeConfig.currencySymbol)} c/u)
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 bg-white rounded-full p-1 border border-[#1E0B2E]/10">
                            <button
                              onClick={() => updateCartQuantity(product.id, -1)}
                              className="w-7 h-7 rounded-full hover:bg-[#F2F0F8] flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-black">{quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(product.id, 1)}
                              className="w-7 h-7 rounded-full hover:bg-[#F2F0F8] flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-4 space-y-2.5 pt-3 border-t border-[#1E0B2E]/10">
                    <input
                      type="text"
                      placeholder="Tu nombre (opcional)"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#F2F0F8] text-xs font-medium"
                    />
                    <input
                      type="text"
                      placeholder="Localidad o nota para el envío (opcional)"
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#F2F0F8] text-xs font-medium"
                    />
                  </div>
                </>
              )}
            </div>

            {cartDetails.length > 0 && (
              <div className="pt-4 border-t border-[#1E0B2E]/10 space-y-2.5 mt-4">
                {isWholesaleActive && cartTotalSavings > 0 && (
                  <div className="flex items-center justify-between text-xs font-extrabold text-[#175e00] bg-[#3ccb09]/10 px-3.5 py-2 rounded-xl">
                    <span>Ahorro por tarifa mayorista:</span>
                    <span>-{formatCurrency(cartTotalSavings, storeConfig.currencySymbol)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-[#1E0B2E]/60 block">
                      {isWholesaleActive ? 'Total Mayorista (3+ u.)' : 'Total Minorista'}
                    </span>
                    {isWholesaleActive && cartRetailTotal > cartTotalAmount && (
                      <span className="text-xs line-through text-[#1E0B2E]/40">
                        Antes: {formatCurrency(cartRetailTotal, storeConfig.currencySymbol)}
                      </span>
                    )}
                  </div>
                  <span className="font-black text-2xl text-[#1E0B2E]">
                    {formatCurrency(cartTotalAmount, storeConfig.currencySymbol)}
                  </span>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full bg-[#FF3B70] hover:bg-[#e62e60] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar pedido por WhatsApp</span>
                </a>

                <button
                  onClick={() => setCart([])}
                  className="w-full py-1 text-xs font-bold text-[#1E0B2E]/50 hover:text-[#1E0B2E] cursor-pointer"
                >
                  Vaciar pedido
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}