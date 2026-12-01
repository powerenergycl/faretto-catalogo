// Atribucion del formulario de contacto (01-12-2026): el contacto de faretto.cl
// llega al CRM-ADQUERIA por el mismo webhook que powerenergy.cl, que acepta
// gclid/fbclid/UTM, pagina de entrada y referrer. Aqui se guarda el origen de
// la visita en sessionStorage (dura lo que la pestaña, sin cookies ni
// almacenamiento persistente) y se adjunta al enviar el formulario.
// - Si la URL trae parametros de campaña, el ultimo clic reemplaza al anterior.
// - Sin parametros, se guarda solo la primera pagina de la sesion.

const STORAGE_KEY = 'faretto_lead_attribution';
const CAMPAIGN_PARAMS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const MAX_LENGTH = 500;

function clip(value) {
  const text = String(value || '').trim();
  return text ? text.slice(0, MAX_LENGTH) : null;
}

export function captureLeadAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found = {};
    for (const key of CAMPAIGN_PARAMS) {
      const value = clip(params.get(key));
      if (value) found[key] = value;
    }
    const hasCampaign = Object.keys(found).length > 0;
    if (!hasCampaign && window.sessionStorage.getItem(STORAGE_KEY)) return;
    const referrer = clip(document.referrer);
    const internal = referrer && new URL(referrer).hostname === window.location.hostname;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...found,
      landing_url: clip(window.location.href),
      referrer: internal ? null : referrer,
      capturado_en: new Date().toISOString()
    }));
  } catch {
    /* sessionStorage no disponible: el contacto se envia sin atribucion */
  }
}

export function getLeadAttribution() {
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || 'null');
    if (!stored) return null;
    return Object.fromEntries(Object.entries(stored).filter(([, value]) => typeof value === 'string' && value));
  } catch {
    return null;
  }
}
