export function Loader() { return <p className="muted">Chargement…</p>; }
export function ErrorMsg({ message }) {
  return message ? <p className="error" role="alert">{message}</p> : null;
}
