import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import api from "../api/http";
import "../css/admin.css"; // crea este archivo si quieres estilos
  import { toast } from "react-toastify";
const ESTADOS = [
  { value:"pendiente", label:"Pendiente" },
  { value:"completado", label:"Completado" },
  { value:"cancelado", label:"Cancelado" },
];

export default function AdminSolicitudes(){
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [estado, setEstado] = useState(""); // filtro


  const load = async () => {
    setLoading(true); setErr("");
    try{
      const url = estado ? `/admin/solicitudes?estado=${estado}` : "/admin/solicitudes";
      const { data } = await api.get(url);
      const list = data?.data || [];
      setRows(list.map(r => ({
        ...r,
        _peso: r.peso ?? "",     // campos editables locales
        _estado: r.estado.toLowerCase()
      })));
    }catch(e){
      setErr(e?.response?.data?.error || "No se pudo cargar");
    }finally{
      setLoading(false);
    }
  };

  useEffect(()=>{ load(); }, [estado]);

  const saveRow = async (r) => {
    try{
      const body = { estado: r._estado, peso_kg: r._peso === "" ? null : Number(r._peso) };
      await api.patch(`/admin/solicitudes/${r.id}`, body);
      await load();
      toast.success("Registro exitoso 🎉");
    }catch(e){
      console.log(e?.response?.data?.error || "No se pudo guardar");
      toast.error("Registro no se pudo guardar🎉");
    }
  };

  return (
    <>
      <Header />
      <main className="admin-wrap">
        <div className="admin-card">
          <div className="admin-head">
            <h1>Solicitudes (Admin)</h1>
            <div className="flex">
              <label>Estado:&nbsp;</label>
              <select className="select-filter"value={estado} onChange={(e)=>setEstado(e.target.value)}>
                <option value="">Todos</option>
                {ESTADOS.map(eo => <option key={eo.value} value={eo.value}>{eo.label}</option>)}
              </select>
            </div>
          </div>

          {loading && <p>Cargando...</p>}
          {err && !loading && <p className="error">{err}</p>}

          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Usuario</th>
                  <th>Dirección</th>
                  <th>Materiales</th>
                  <th>Peso (kg)</th>
                  <th>Estado</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.id}>
                    <td>{fmt(r.fecha)}</td>
                    <td>
                      <div className="td-user">
                        <div>{r.usuario?.nombre || "-"}</div>
                        <small>{r.usuario?.email}</small>
                      </div>
                    </td>
                    <td className="td-addr">{r.direccion}</td>
                    <td>{(r.materiales||[]).join(", ")}</td>
                    <td style={{width:110}}>
                      <input
                        type="number" className="no-spin" step="0.1" min="0"
                        value={r?._peso ||0}
                        onChange={(e)=>setRows(s => s.map(x => x.id===r.id ? {...x, _peso: e.target.value} : x))}
                      />
                    </td>
                    <td style={{width:160}}>
                      <select
                        value={r._estado}
                        onChange={(e)=>setRows(s => s.map(x => x.id===r.id ? {...x, _estado: e.target.value} : x))}
                      >
                        {ESTADOS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </td>
                    <td style={{width:120}}>
                      <button className="btn btn-primary" onClick={()=>saveRow(r)}>Actualizar</button>
                    </td>
                  </tr>
                ))}
                {rows.length===0 && !loading && (
                  <tr><td colSpan="7" className="empty">Sin solicitudes</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}

function fmt(iso){
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}/${d.getFullYear()}`;
}
