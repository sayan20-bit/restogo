import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { dh } from '../constants';

export default function DailyReport() {
  const orders = useSelector((s) => s.orders.list);
  const dishes = useSelector((s) => s.dishes.list);

  const { paid, revenue, top } = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const paid = orders.filter((o) => o.statut === 'payée' && o.date.startsWith(today));
    const revenue = paid.reduce((s, o) => s + o.total, 0);
    const counts = {};
    paid.forEach((o) => o.lignes.forEach((l) => { counts[l.dishId] = (counts[l.dishId] || 0) + l.qte; }));
    const top = Object.entries(counts)
      .map(([id, qte]) => ({ nom: dishes.find((d) => d.id === Number(id))?.nom || `Plat ${id}`, qte }))
      .sort((a, b) => b.qte - a.qte).slice(0, 5);
    return { paid, revenue, top };
  }, [orders, dishes]);

  const max = top[0]?.qte || 1;
  return (
    <>
      <div className="stats">
        <div className="card"><p className="muted">Recette du jour</p><strong className="big">{dh(revenue)}</strong></div>
        <div className="card"><p className="muted">Commandes payées</p><strong className="big">{paid.length}</strong></div>
        <div className="card"><p className="muted">Ticket moyen</p><strong className="big">{dh(paid.length ? revenue / paid.length : 0)}</strong></div>
      </div>
      <h2>Plats les plus vendus</h2>
      {top.length === 0 ? <p className="muted">Aucune vente enregistrée aujourd'hui.</p> : (
        <ul className="bars">
          {top.map((t) => (
            <li key={t.nom}><span>{t.nom}</span>
              <div className="bar"><i style={{ width: `${(t.qte / max) * 100}%` }} /></div><b>{t.qte}</b></li>
          ))}
        </ul>
      )}
    </>
  );
}
