import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { clients, projects, team, testimonials } from "@/lib/portfolio";

export function ClientStrip() {
  if (!clients.length) return null;
  return (
    <section className="clients page-width">
      <h2>Marcas que confían en nosotros</h2>
      {clients.map(client => <Image key={client.name} src={client.logo} alt={client.name} width={158} height={64} />)}
    </section>
  );
}

export function Portfolio() {
  if (!projects.length && !testimonials.length) return null;
  return (
    <section className="portfolio page-width section-pad" id="trabajos">
      {projects.length > 0 && <>
        <p className="eyebrow"><span /> Casos de éxito</p>
        <h2>Trabajo y <em>resultados.</em></h2>
        {projects.map(project => (
          <article className="case" key={project.client + project.period}>
            <Image src={project.image} alt={project.client} width={720} height={540} />
            <div>
              <h3>{project.client}</h3>
              <p>{project.challenge}</p>
              <p>{project.work}</p>
              <strong>{project.outcome}</strong>
              <p>{project.period}</p>
              {project.url && <a className="text-link" href={project.url}>Ver proyecto <ArrowUpRight size={17} /></a>}
            </div>
          </article>
        ))}
      </>}
      {testimonials.length > 0 && <div className="quotes">
        <h2>Palabras de <em>nuestros clientes.</em></h2>
        {testimonials.map(t => <figure key={t.name + t.company}>
          <blockquote>“{t.quote}”</blockquote>
          <figcaption>{t.name} · {t.company}</figcaption>
        </figure>)}
      </div>}
    </section>
  );
}

export function TeamPhotos() {
  if (!team.length) return null;
  return <div className="team">
    {team.map(person => <figure key={person.name}>
      <Image src={person.photo} alt={person.name} width={480} height={560} />
      <figcaption><strong>{person.name}</strong> · {person.role}</figcaption>
    </figure>)}
  </div>;
}
