const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

const clientes = [
  {
    id: 1,
    nombre: 'Carlos',
    ciudad: 'Bogota',
    estado: 'activo'
  },
  {
    id: 2,
    nombre: 'Laura',
    ciudad: 'Medellin',
    estado: 'activo'
  },
  {
    id: 3,
    nombre: 'Andres',
    ciudad: 'Bogota',
    estado: 'inactivo'
  }
];

const productos = [
  {
    id: 1,
    nombre: 'Hamburguesa clásica',
    categoria: 'comida',
    marca: 'Remisoft',
    disponible: true
  },
  {
    id: 2,
    nombre: 'Pizza familiar',
    categoria: 'comida',
    marca: 'Remisoft',
    disponible: true
  },
  {
    id: 3,
    nombre: 'Jugo natural',
    categoria: 'bebidas',
    marca: 'Natural',
    disponible: false
  }
];

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Proyecto Formativo funcionando correctamente'
  });
});

// Ruta para consultar clientes con 2 params y 2 query params
app.get('/clientes/:ciudad/:id', (req, res) => {
  const { ciudad, id } = req.params;
  const { estado, nombre } = req.query;

  const clienteId = Number(id);

  if (isNaN(clienteId) || clienteId <= 0) {
    return res.status(400).json({
      mensaje: 'El ID del cliente debe ser un número válido'
    });
  }

  if (!ciudad || ciudad.length < 3) {
    return res.status(400).json({
      mensaje: 'La ciudad no es válida'
    });
  }

  let resultados = clientes.filter(cliente =>
    cliente.id === clienteId &&
    cliente.ciudad.toLowerCase() === ciudad.toLowerCase()
  );

  if (estado) {
    resultados = resultados.filter(cliente =>
      cliente.estado.toLowerCase() === estado.toLowerCase()
    );
  }

  if (nombre) {
    resultados = resultados.filter(cliente =>
      cliente.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
  }

  if (resultados.length === 0) {
    return res.status(404).json({
      mensaje: 'Cliente no encontrado con los criterios indicados'
    });
  }

  res.status(200).json({
    cantidad: resultados.length,
    clientes: resultados
  });
});

// Ruta para consultar productos con 2 params y 2 query params
app.get('/productos/:categoria/:id', (req, res) => {
  const { categoria, id } = req.params;
  const { marca, disponible } = req.query;

  const productoId = Number(id);

  if (isNaN(productoId) || productoId <= 0) {
    return res.status(400).json({
      mensaje: 'El ID del producto debe ser un número positivo'
    });
  }

  if (!categoria || categoria.length < 3) {
    return res.status(400).json({
      mensaje: 'La categoría no es válida'
    });
  }

  let resultados = productos.filter(producto =>
    producto.id === productoId &&
    producto.categoria.toLowerCase() === categoria.toLowerCase()
  );

  if (marca) {
    resultados = resultados.filter(producto =>
      producto.marca.toLowerCase().includes(marca.toLowerCase())
    );
  }

  if (disponible !== undefined) {
    if (disponible !== 'true' && disponible !== 'false') {
      return res.status(400).json({
        mensaje: 'El parámetro disponible debe ser true o false'
      });
    }

    const valorDisponible = disponible === 'true';

    resultados = resultados.filter(producto =>
      producto.disponible === valorDisponible
    );
  }

  if (resultados.length === 0) {
    return res.status(404).json({
      mensaje: 'Producto no encontrado con los criterios indicados'
    });
  }

  res.status(200).json({
    cantidad: resultados.length,
    productos: resultados
  });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});