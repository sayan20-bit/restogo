import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../constants';

const EMPTY = { nom: '', categorie: CATEGORIES[1], prix: '', disponible: true, image: '' };

export default function DishForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState(initial || EMPTY);
  const [errors, setErrors] = useState({});
  const nomRef = useRef(null);

  useEffect(() => { nomRef.current?.focus(); }, []);
  useEffect(() => { if (initial) setForm(initial); }, [initial]);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const validate = () => {
    const err = {};
    if (form.nom.trim().length < 2) err.nom = 'Le nom doit contenir au moins 2 caractères.';
    if (!(Number(form.prix) > 0)) err.prix = 'Le prix doit être supérieur à 0.';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit({ ...form, nom: form.nom.trim(), prix: Number(form.prix) });
  };

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <label>Nom du plat
        <input ref={nomRef} name="nom" value={form.nom} onChange={change} />
        {errors.nom && <span className="error">{errors.nom}</span>}
      </label>
      <label>Catégorie
        <select name="categorie" value={form.categorie} onChange={change}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Prix (DH)
        <input name="prix" type="number" min="0" step="0.5" value={form.prix} onChange={change} />
        {errors.prix && <span className="error">{errors.prix}</span>}
      </label>
      <label className="check">
        <input name="disponible" type="checkbox" checked={form.disponible} onChange={change} /> Disponible à la carte
      </label>
      <div className="row">
        <button className="btn" type="submit">{submitLabel}</button>
        <button className="btn ghost" type="button" onClick={() => { setForm(initial || EMPTY); setErrors({}); }}>Réinitialiser</button>
      </div>
    </form>
  );
}
