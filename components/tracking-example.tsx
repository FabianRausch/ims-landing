const channels = [
  { label: "Google Ads", inquiries: 24 },
  { label: "Meta Ads", inquiries: 16 },
  { label: "Búsqueda orgánica", inquiries: 10 },
];
const total = channels.reduce((sum, item) => sum + item.inquiries, 0);

export function TrackingExample() {
  return (
    <figure className="tracking-example">
      <figcaption>
        <p className="eyebrow eyebrow--light"><span /> Ejemplo con datos ficticios</p>
        <h3>¿De dónde llegan las consultas?</h3>
        <p>En este ejemplo, {total} personas enviaron el formulario en los últimos 30 días. Para decidir dónde invertir, compararíamos el costo por consulta y cuántas terminaron en ventas.</p>
      </figcaption>
      <ul>
        {channels.map(({ label, inquiries }) => {
          const share = Math.round(inquiries / total * 100);
          return (
            <li key={label}>
              <div>{label}<strong>{inquiries} · {share}%</strong></div>
              <div aria-hidden="true"><span style={{ width: share + "%" }} /></div>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
