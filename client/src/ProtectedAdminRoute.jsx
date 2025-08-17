import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import api from "./api/http";

export default function ProtectedAdminRoute() {
  const [ok, setOk] = useState(null);
  useEffect(() => {
    api.get("/me").then(({data}) => {
      setOk(data?.rol === "admin");
    }).catch(() => setOk(false));
  }, []);
  if (ok === null) return null; // spinner si quieres
  return ok ? <Outlet /> : <Navigate to="/inicio" replace />;
}
