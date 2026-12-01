import * as data from './data.js';
import { SITE_URL } from './page.js';

// /llms.txt (propuesta llmstxt.org): resumen en Markdown del sitio para
// asistentes de IA, con links a las paginas que conviene leer. Se arma con
// los mismos datos publicados (familias, modelos, blog), cache de una hora.
const TTL_MS = 60 * 60 * 1000;
let cache = { text: null, at: 0 };

async function build(ssr) {
  const [productos, blogPosts, nombres] = await Promise.all([data.getProductos(), data.getBlogPosts(), data.getNombres()]);
  if (!productos && cache.text) return cache.text;
  if (nombres) ssr.applyFarettoNombres(nombres);

  const lines = [
    '# Faretto Chile',
    '',
    '> Faretto es una marca de iluminación LED técnica en Chile. Este es su catálogo oficial: plafones, paneles LED, luminaria pública, proyectores, campanas industriales, equipos estancos y de emergencia, cintas LED y más, con especificaciones y ficha técnica por modelo. Incluye la línea Lumex. Power Energy (https://www.powerenergy.cl) es distribuidor autorizado de las marcas Faretto y Lumex en Chile.',
    '',
    'Datos clave:',
    '',
    '- Fichas técnicas con potencia, lúmenes, temperatura de color, protección IP, medidas, vida útil y garantía de cada variante.',
    '- Luminaria pública y proyectores con versiones que cumplen el DS1, la norma chilena de contaminación lumínica (reemplazó al DS43).',
    '- Modelos con driver Philips (paneles Pegasus, campanas Eltanin y Taurus).',
    '- Temperaturas de color: cálida (2700-3000K), neutra (4000K) y fría (5000-6500K); varios focos son 3CCT (seleccionables).',
    '',
    '- Distribuidor autorizado de Faretto y Lumex en Chile: Power Energy',
    `- Distribuidores autorizados por zona: ${SITE_URL}/distribuidores`,
    `- Contacto: ${SITE_URL}/contacto`,
    ''
  ];

  const families = new Map();
  for (const product of productos || []) {
    const family = ssr.resolveFamily(product.nombre);
    if (!families.has(family.id)) families.set(family.id, { label: family.label, count: 0, modelos: new Map() });
    const entry = families.get(family.id);
    entry.count += 1;
    if (ssr.modeloSlug(product.nombre)) entry.modelos.set(ssr.productPath(product), ssr.resolveModelo(product.nombre));
  }

  lines.push('## Catálogo por familia', '');
  for (const family of ssr.FAMILIES) {
    const entry = families.get(family.id);
    if (!entry) continue;
    const content = ssr.familyContent?.(family.id);
    lines.push(`- [${content?.h1 || entry.label}](${SITE_URL}${ssr.familyPath(family.id)}): ${entry.count} productos.${content ? ` ${content.description}` : ''}`);
    // Un mismo nombre de modelo puede tener dos URL (ej. dos grupos con el
    // mismo nombre renombrado): se lista una vez para no confundir.
    const vistos = new Set();
    for (const [path, modelo] of [...entry.modelos].sort((a, b) => a[1].localeCompare(b[1], 'es'))) {
      if (vistos.has(modelo)) continue;
      vistos.add(modelo);
      lines.push(`  - [${modelo}](${SITE_URL}${path})`);
    }
  }

  if (blogPosts?.length) {
    lines.push('', '## Guías y artículos', '');
    for (const post of blogPosts) {
      const resumen = (post.resumen || '').replace(/\s+/g, ' ').trim();
      lines.push(`- [${post.titulo}](${SITE_URL}/blog/${post.slug})${resumen ? `: ${resumen}` : ''}`);
    }
  }

  const preguntas = ssr.FAMILY_CONTENT ? Object.entries(ssr.FAMILY_CONTENT).filter(([id]) => families.has(id)).flatMap(([id, content]) => content.faqs.map((faq) => ({ ...faq, path: ssr.familyPath(id) }))) : [];
  if (preguntas.length) {
    lines.push('', '## Preguntas frecuentes', '');
    for (const faq of preguntas) lines.push(`- **${faq.q}** ${faq.a} ([ver](${SITE_URL}${faq.path}))`);
  }

  lines.push('', '## Opcional', '', `- [Catálogo completo](${SITE_URL}/catalogo)`, `- [Línea Lumex](${SITE_URL}/lumex)`, `- [Sitemap](${SITE_URL}/sitemap.xml)`, '');
  return lines.join('\n');
}

export async function llmsTxt(ssr) {
  if (!cache.text || Date.now() - cache.at > TTL_MS) cache = { text: await build(ssr), at: Date.now() };
  return cache.text;
}
