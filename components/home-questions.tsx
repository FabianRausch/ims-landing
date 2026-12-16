import { ChevronDown } from "lucide-react";
import { adsPlansNote } from "@/lib/plans";

const questions = [
  ["¿Cómo sé qué servicio me conviene?", "Contanos qué vendés, a quién querés llegar y qué te gustaría mejorar. En la primera charla vemos qué canales ya usás y por dónde conviene empezar."],
  ["¿Qué diferencia hay entre Meta Ads y Google Ads?", "En Instagram y Facebook podés presentar tu propuesta a personas que todavía no te conocen. Con los anuncios de búsqueda de Google llegás a quienes ya están buscando productos o servicios como los tuyos."],
  ["¿El plan incluye el dinero de los anuncios?", adsPlansNote],
  ["¿Necesito una página web para empezar?", "Podés dirigir una campaña de Meta a WhatsApp. Si necesitás explicar tu oferta, mostrar un catálogo o registrar pedidos, podemos diseñar una página para ese recorrido."],
  ["¿Cómo vamos a medir si funciona?", "Primero definimos el objetivo. Si buscás consultas, por ejemplo, podemos medir los clics a WhatsApp y contrastarlos con los mensajes que recibiste y las ventas que cerraste."],
  ["¿Cómo pido un presupuesto?", "Elegí un plan o completá el formulario de contacto. Se va a abrir WhatsApp con tu mensaje preparado. Revisalo y envialo para que podamos conversar sobre el alcance y la inversión."],
];

export function HomeQuestions() {
  return (
    <section className="process section-pad" id="preguntas">
      <div className="page-width">
        <div className="process__intro">
          <p className="eyebrow"><span /> Preguntas frecuentes</p>
          <h2>Antes de <em>empezar.</em></h2>
          <p>Si tenés otra pregunta, <a href="#contacto">escribinos</a>.</p>
        </div>
        <div className="faq">
          {questions.map(([question, answer], index) => (
            <details className="faq__item" key={question}>
              <summary>
                <span className="process__number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{question}</h3>
                <ChevronDown size={19} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
