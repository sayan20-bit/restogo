import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TableGrid from '../components/TableGrid';
import BillModal from '../components/BillModal';
import { Loader, ErrorMsg } from '../components/Loader';
import { addTable } from '../features/tables/tablesSlice';

export default function TablesPage() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((s) => s.tables);
  const [billTable, setBillTable] = useState(null);
  const [places, setPlaces] = useState(4);

  const create = (e) => {
    e.preventDefault();
    const numero = list.reduce((m, t) => Math.max(m, t.numero), 0) + 1;
    dispatch(addTable({ numero, places: Number(places), etat: 'libre' }));
  };

  return (
    <>
      <div className="head">
        <h1>La salle</h1>
        <form className="row" onSubmit={create}>
          <input type="number" min="1" max="20" value={places} onChange={(e) => setPlaces(e.target.value)} aria-label="Nombre de places" style={{ width: 80 }} />
          <button className="btn ghost">Ajouter une table</button>
        </form>
      </div>
      <ErrorMsg message={error} />
      {status === 'loading' ? <Loader /> : <TableGrid tables={list} onBill={setBillTable} />}
      {billTable && <BillModal table={billTable} onClose={() => setBillTable(null)} />}
    </>
  );
}
