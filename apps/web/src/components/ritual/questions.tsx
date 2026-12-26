import { Plus } from 'lucide-react';
import { ritualFaqs } from '@/data/brand';
export function Questions() {
  return <section className="questions section-rail"><p className="eyebrow">SIN MISTERIOS</p><h2>Lo que quizá te preguntas.</h2><div>{ritualFaqs.map(item => <details key={item.question}><summary>{item.question}<Plus size={18}/></summary><p>{item.answer}</p></details>)}</div></section>;
}
