export interface Cliente {
  id: number;
  nombre: string;
  ciudad: string;
  estado: string;
}

export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  disponible: boolean;
}

export interface Ingrediente {
  id: number;
  nombre: string;
  categoria: string;
  stock: number;
}

export interface Pedido {
  id: number;
  clienteId: number;
  fecha: string;
  estado: string;
}

export interface Proveedor {
  id: number;
  nombre: string;
  ciudad: string;
  estado: string;
}

export interface Factura {
  id: number;
  clienteId: number;
  fecha: string;
  estado: string;
}