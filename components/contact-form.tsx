"use client";

import { useEffect, useState, type FormEvent } from "react";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { services } from "@/lib/services";
import { trackEvent } from "@/lib/tracking";
import { whatsappMessage } from "@/lib/whatsapp";

export function ContactForm() {
  const [service, setService] = useState("");

  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("servicio");
    setService(services.find(item => item.href === "/" + slug)?.title ?? "");
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    for (const name of ["name", "message"]) {
      if (!field(name)) {
        const input = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
        input.setCustomValidity(name === "name" ? "Escribí tu nombre." : "Contanos qué necesitás.");
        input.reportValidity();
        return;
      }
    }
    const message = [
      `¡Hola! Soy ${field("name")} y les escribo desde la web de Impulso.`,
      service && `Me interesa el servicio de ${service}.`,
      field("message"),
      field("phone") && `Teléfono: ${field("phone")}`,
      field("email") && `Email: ${field("email")}`,
    ].filter(Boolean).join("\n");

    // This records intent only. Sending the message happens inside WhatsApp.
    trackEvent("whatsapp_form_submit", { form_name: "contacto", service_name: service || undefined });
    const url = whatsappMessage(message);
    const whatsappWindow = window.open(url, "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;
    else window.location.href = url;
  }

  return (
    <form className="contact-form" method="post" onSubmit={handleSubmit}>
      <label><span>Nombre</span>
        <input autoComplete="name" name="name" placeholder="Tu nombre" required maxLength={80}
          onInput={event => event.currentTarget.setCustomValidity("")} />
      </label>
      {service && <p className="contact-topic">{service}
        <button type="button" onClick={() => setService("")}>Quitar</button>
      </p>}
      <label><span>¿Qué necesitás?</span>
        <textarea name="message" rows={4} placeholder="Contanos sobre tu negocio y qué querés mejorar" required maxLength={600}
          onInput={event => event.currentTarget.setCustomValidity("")} />
      </label>
      <details className="contact-extra" onInvalidCapture={event => { event.currentTarget.open = true; }}>
        <summary>Agregar teléfono o email (opcional)</summary>
        <div className="form-row">
          <label><span>Teléfono</span>
            <input autoComplete="tel" name="phone" type="tel" placeholder="+54 9 …" maxLength={26}
              pattern={String.raw`[+]?(?:[ .\(\)\-]*[0-9]){6,15}`} title="Ingresá el número con código de área." />
          </label>
          <label><span>Email</span><input autoComplete="email" name="email" type="email" placeholder="tu@email.com" maxLength={120} /></label>
        </div>
      </details>
      <div className="form-bottom">
        <span>En WhatsApp podés revisar el mensaje antes de enviarlo.</span>
        <button className="button button--ink" type="submit">Abrir WhatsApp <WhatsappIcon size={16} /></button>
      </div>
    </form>
  );
}
