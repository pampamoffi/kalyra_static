import { useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
export function IdeaPlanner() {
  const [category, setCategory] = useState('Ropa');
  const [ritual, setRitual] = useState('Sin ritual');
  const [idea, setIdea] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const summary = `Mi idea para Kalyra Statycs\nTipo de pieza: ${category}\nServicio extra: ${ritual}\nMi idea: ${idea.trim() || 'Por definir'}\nQuiero confirmar opciones, materiales, disponibilidad y condiciones por un canal externo.`;
  async function copyIdea() {
    setBusy(true);
    try { await navigator.clipboard.writeText(summary); setStatus('Idea copiada. Puedes compartirla cuando estén disponibles los canales de atención.'); }
    catch { setStatus('No se pudo copiar automáticamente. Selecciona el resumen y cópialo manualmente.'); }
    finally { setBusy(false); }
  }
  return <section className="contact-content section-rail"><div className="contact-info"><p className="eyebrow">HABLEMOS, SIN PRISA</p><h1>Todo empieza<br/>con <em>una idea.</em></h1><p>Tu símbolo. Tu mensaje. Una pieza con significado. Prepara aquí lo que quieres contarnos y guárdalo para compartirlo fuera de la web.</p><div className="channel-notice bracket"><span className="status-dot"/><h2>Canales de atención por confirmar</h2><p>El teléfono, el correo y las redes de Kalyra Statycs aún no están publicados. No se envían solicitudes ni se realizan pedidos desde esta página.</p></div><Link to="/activacion" className="text-link">¿Activada o rezada? <ArrowUpRight size={17}/></Link></div><div className="idea-planner"><p className="eyebrow">TU PUNTO DE PARTIDA</p><h2>Dale forma a tu idea.</h2><label htmlFor="piece">¿Qué tienes en mente?</label><select id="piece" value={category} onChange={e => {setCategory(e.target.value);setStatus('');}}><option>Ropa</option><option>Joyería</option><option>Ropa y joyería</option></select><label htmlFor="ritual">Servicio extra opcional</label><select id="ritual" value={ritual} onChange={e => {setRitual(e.target.value);setStatus('');}}><option>Sin ritual</option><option>Activada</option><option>Rezada</option><option>Quiero saber más</option></select><label htmlFor="idea">Tu idea, en tus palabras</label><textarea id="idea" value={idea} maxLength={2000} onChange={e => {setIdea(e.target.value);setStatus('');}} placeholder="Un estampado, un símbolo, una joya… ¿qué significa para ti?" rows={4}/><details className="summary-preview"><summary>Ver mi resumen</summary><pre>{summary}</pre></details><button className="button-primary" onClick={copyIdea} disabled={busy}>{busy ? 'Copiando…' : status.startsWith('Idea copiada') ? 'Resumen copiado' : 'Copiar mi idea'}{status.startsWith('Idea copiada') ? <Check size={17}/> : <Copy size={17}/>}</button><p className="planner-note">Esto no es un pedido ni un formulario de envío. No guardamos tus datos. Si sales de la página, tu idea se borrará.</p>{status && <p className="copy-status" role="status">{status}</p>}</div></section>;
}
