import { Routes, Route } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";

import Home from "../pages/Home";
import Nosotros from "../pages/Nosotros";
import Contacto from "../pages/Contacto";
import NotFound from "../pages/NotFound";

import ClientesList from "../pages/clientes/ClientesList";
import ProductosList from "../pages/productos/ProductosList";
import IngredientesList from "../pages/ingredientes/IngredientesList";
import PedidosList from "../pages/pedidos/PedidosList";
import ProveedoresList from "../pages/proveedores/ProveedoresList";
import FacturasList from "../pages/facturas/FacturasList";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="nosotros" element={<Nosotros />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="clientes" element={<ClientesList />} />
        <Route path="productos" element={<ProductosList />} />
        <Route path="ingredientes" element={<IngredientesList />} />
        <Route path="pedidos" element={<PedidosList />} />
        <Route path="proveedores" element={<ProveedoresList />} />
        <Route path="facturas" element={<FacturasList />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}