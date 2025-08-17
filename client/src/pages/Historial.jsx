import { useMemo, useState, useEffect } from "react";
import Header from "../components/Header.jsx";
import api from "../api/http";              // <-- usa el cliente con token
import "../css/historial.css";

export default function Historial() {
  const [rows, setRows] = useState([]);     // ahora viene del back
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // Filtros
  const [showFilter, setShowFilter] = useState(false);
  const [q, setQ] = useState("");
  const [estado, setEstado] = useState("Todos");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // Paginación (front)
  const PAGE_SIZE = 4;
  const [page, setPage] = useState(1);
  useEffect(() => { setPage(1); }, [q, estado, from, to]);

  // Cargar del backend al montar
  useEffect(() => {
    (async () => {
      setLoading(true);
      setErr("");
      try {
        const res = await api.get("/solicitudes?limit=200&offset=0");
        
        const list = Array.isArray(res.data?.data) ? res.data.data : (res.data || []);
        const normalized = list.map((r) => ({
          id: r.id,
          fecha: r.fecha,                          // "YYYY-MM-DD"
          direccion: r.direccion,
          materiales: r.materiales || [],
          peso: r.peso ?? null,
          estado: capitalize(r.estado || ""),      // backend envía en minúscula
          notas: r.notas ?? "",
          
        }));
        setRows(normalized);
        console.log(normalized)
      } catch (e) {
        setErr(e?.response?.data?.error || "No se pudo cargar el historial");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const byEstado = estado === "Todos" ? true : r.estado.toLowerCase() === estado.toLowerCase();
      const byQuery =
        q.trim() === ""
          ? true
          : (r.direccion + " " + (r.materiales || []).join(" "))
              .toLowerCase()
              .includes(q.toLowerCase());
      const d = new Date(r.fecha).getTime();
      const okFrom = from ? d >= new Date(from).getTime() : true;
      const okTo   = to   ? d <= new Date(to).getTime()   : true;
      return byEstado && byQuery && okFrom && okTo;
    });
  }, [rows, q, estado, from, to]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(start, start + PAGE_SIZE);

  // Modal Detalles
  const [detail, setDetail] = useState(null);

  // CSV
  const downloadCSV = () => {
    const headers = ["Fecha","Dirección","Materiales","Peso(kg)","Estado"];
    const lines = filtered.map(r => [
      formatDate(r.fecha),
      r.direccion,
      (r.materiales || []).join(", "),
      r.peso ?? "-",
      r.estado
    ]);
    const content = [headers, ...lines].map(arr => arr.join(";")).join("\n");
    const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "historial_recogidas.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Header />
      <main className="his-wrap">
        <div className="his-card">
          <div className="his-head">
            <div>
              <h1>Historial de Recogidas</h1>
              <p className="subtitle">Registro de todas tus solicitudes de reciclaje.</p>
            </div>
            <div className="toolbar">
              <button className="btn btn-ghost" onClick={() => setShowFilter(v => !v)}>
                <span className="ico">🧪</span> Filtrar
              </button>
              <button className="btn btn-primary" onClick={downloadCSV}>
                ⬇️ Descargar informe
              </button>
            </div>
          </div>

          {showFilter && (
            <div className="filters">
              <div className="f-row">
                <div className="field">
                  <label>Búsqueda</label>
                  <input
                    type="text"
                    placeholder="Dirección o material…"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Estado</label>
                  <select value={estado} onChange={(e)=>setEstado(e.target.value)}>
                    <option>Todos</option>
                    <option>Completado</option>
                    <option>Pendiente</option>
                    <option>Cancelado</option>
                    <option>Programado</option>
                  </select>
                </div>
                <div className="field">
                  <label>Desde</label>
                  <input type="date" value={from} onChange={(e)=>setFrom(e.target.value)} />
                </div>
                <div className="field">
                  <label>Hasta</label>
                  <input type="date" value={to} onChange={(e)=>setTo(e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {loading && <p style={{marginTop:12}}>Cargando...</p>}
          {err && !loading && <p className="error" style={{marginTop:12}}>{err}</p>}

          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Dirección</th>
                  <th>Materiales</th>
                  <th>Peso</th>
                  <th>Estado</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((r) => (
                  <tr key={r.id}>
                    <td>{formatDate(r.fecha)}</td>
                    <td className="td-addr">{r.direccion}</td>
                    <td>{(r.materiales || []).join(", ")}</td>
                    <td>{r.peso ? `${r.peso} kg` : "-"}</td>
                    <td>
                      <span className={`st st-${r.estado.toLowerCase()}`}>{r.estado}</span>
                    </td>
                    <td>
                      <button className="link" onClick={()=>setDetail(r)}>Detalles</button>
                    </td>
                  </tr>
                ))}

                {pageRows.length === 0 && !loading && (
                  <tr>
                    <td colSpan="6" className="empty">Sin resultados.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="table-foot">
            <span>
              Mostrando {filtered.length === 0 ? 0 : start + 1} a {Math.min(start + PAGE_SIZE, filtered.length)} de {filtered.length} resultados
            </span>
            <div className="pager">
              <button
                className="page-btn"
                disabled={page <= 1}
                onClick={()=>setPage(p => Math.max(1, p-1))}
              >
                «
              </button>
              {Array.from({length: totalPages}, (_,i)=>i+1).map(n => (
                <button
                  key={n}
                  className={`page-btn${n===page ? " active" : ""}`}
                  onClick={()=>setPage(n)}
                >
                  {n}
                </button>
              ))}
              <button
                className="page-btn"
                disabled={page >= totalPages}
                onClick={()=>setPage(p => Math.min(totalPages, p+1))}
              >
                »
              </button>
            </div>
          </div>
        </div>
      </main>

      {detail && (
        <div className="modal" onClick={()=>setDetail(null)}>
          <div className="modal-card" onClick={(e)=>e.stopPropagation()}>
            <h3>Detalles de la solicitud</h3>
            <ul className="dl">
              <li><span>Fecha:</span> {formatDate(detail.fecha)}</li>
              <li><span>Dirección:</span> {detail.direccion}</li>
              <li><span>Materiales:</span> {(detail.materiales || []).join(", ")}</li>
              <li><span>Peso:</span> {detail.peso ? `${detail.peso} kg` : "-"}</li>
              <li><span>Estado:</span> {detail.estado}</li>
              <li><span>Notas:</span> {detail.notas || "-"}</li>
            </ul>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={()=>setDetail(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function formatDate(iso) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2,"0");
  const mm = String(d.getMonth()+1).padStart(2,"0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
function capitalize(s){ return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
