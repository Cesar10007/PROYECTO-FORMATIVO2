import {
  Cliente,
  Producto,
  Ingrediente,
  Pedido,
  Proveedor,
  Factura
} from '../types/Index';

export const clientes: Cliente[] = [
  {
    id: 1,
    nombre: 'Carlos Pérez',
    ciudad: 'Bogotá',
    estado: 'activo'
  },
  {
    id: 2,
    nombre: 'Laura Gómez',
    ciudad: 'Medellín',
    estado: 'activo'
  }
];

export const productos: Producto[] = [
  {
    id: 1,
    nombre: 'Hamburguesa clásica',
    categoria: 'comida',
    precio: 18000,
    disponible: true
  },
  {
    id: 2,
    nombre: 'Pizza familiar',
    categoria: 'comida',
    precio: 35000,
    disponible: true
  }
];

export const ingredientes: Ingrediente[] = [
  {
    id: 1,
    nombre: 'Tomate',
    categoria: 'vegetal',
    stock: 50
  },
  {
    id: 2,
    nombre: 'Queso',
    categoria: 'lácteo',
    stock: 20
  }
];

export const pedidos: Pedido[] = [
  {
    id: 1,
    clienteId: 1,
    fecha: '2026-08-10',
    estado: 'pendiente'
  },
  {
    id: 2,
    clienteId: 2,
    fecha: '2026-08-11',
    estado: 'entregado'
  }
];

export const proveedores: Proveedor[] = [
  {
    id: 1,
    nombre: 'Distribuidora Central',
    ciudad: 'Bogotá',
    estado: 'activo'
  },
  {
    id: 2,
    nombre: 'Alimentos del Norte',
    ciudad: 'Barranquilla',
    estado: 'activo'
  }
];

export const facturas: Factura[] = [
  {
    id: 1,
    clienteId: 1,
    fecha: '2026-08-10',
    estado: 'pagada'
  },
  {
    id: 2,
    clienteId: 2,
    fecha: '2026-08-11',
    estado: 'pendiente'
  }
];