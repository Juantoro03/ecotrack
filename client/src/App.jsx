
import { BrowserRouter, Routes, Route , Navigate} from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Register from "./pages/Register.jsx";
import Login from './pages/Login.jsx';
import Recover from "./pages/Recover.jsx";
import Inicio from "./pages/Inicio.jsx";
import Solicitar from "./pages/Solicitar.jsx";
import Historial from "./pages/Historial.jsx";
import Perfil from "./pages/Perfil.jsx";
import { ToastContainer } from "react-toastify";
import ProtectedAdminRoute from "./ProtectedAdminRoute";
import AdminSolicitudes from "./pages/AdminSolicitudes";
import "react-toastify/dist/ReactToastify.css";
import './App.css'

function App() {


  return (
    <>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/inicio" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/recover" element={<Recover />} />
          <Route path="/inicio" element={<Inicio/>} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="/solicitar" element={<Solicitar/>} />
          <Route path="/historial" element={<Historial/>} />
          <Route path="/perfil" element={<Perfil/>} />
        </Route>
        
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin/solicitudes" element={<AdminSolicitudes />} />
        </Route>
        </Routes>
      </BrowserRouter>
        <ToastContainer 
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored" // opciones: "light", "dark", "colored"
      />
    
      
    </>
  )
}

export default App
