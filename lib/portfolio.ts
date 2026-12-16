// Agregar solo material verificado y autorizado para la web.
// Las rutas de imágenes son relativas a public y empiezan con /.
type Client = { name: string; logo: string };
type Project = { client: string; challenge: string; work: string; outcome: string; period: string; image: string; url?: string };
type Testimonial = { name: string; company: string; quote: string };
type Person = { name: string; role: string; photo: string };

export const clients: Client[] = [];
export const projects: Project[] = [];
export const testimonials: Testimonial[] = [];
export const team: Person[] = [];
