import { NavLink, Outlet } from "react-router-dom";

const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "nav-link active" : "nav-link";

export default function AppLayout() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>RemiSoft UI</h1>
        <p>Proyecto con React + TypeScript + React Router</p>
      </header>

      <nav className="main-nav">
        <h2>Menú principal</h2>
        <div className="nav-group">
          <NavLink to="/" end className={getLinkClass}>
            Inicio
          </NavLink>
          <NavLink to="/nosotros" className={getLinkClass}>
            Nosotros
          </NavLink>
          <NavLink to="/contacto" className={getLinkClass}>
            Contacto
          </NavLink>
        </div>
      </nav>

      <nav className="modules-nav">
        <h2>Módulos</h2>
        <div className="nav-group">
          <NavLink to="/clientes" className={getLinkClass}>
            Clientes
          </NavLink>
          <NavLink to="/productos" className={getLinkClass}>
            Productos
          </NavLink>
          <NavLink to="/ingredientes" className={getLinkClass}>
            Ingredientes
          </NavLink>
          <NavLink to="/pedidos" className={getLinkClass}>
            Pedidos
          </NavLink>
          <NavLink to="/proveedores" className={getLinkClass}>
            Proveedores
          </NavLink>
          <NavLink to="/facturas" className={getLinkClass}>
            Facturas
          </NavLink>
        </div>
      </nav>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}