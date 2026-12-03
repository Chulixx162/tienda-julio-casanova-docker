import { useEffect, useState } from 'react';

// Dirección de la API. Se puede cambiar al construir con la variable VITE_API_URL.
const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function App() {
  const [productos, setProductos] = useState([]);
  const [salud, setSalud] = useState(null);
  const [error, setError] = useState('');
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');

  const cargar = async () => {
    try {
      setError('');
      const [h, p] = await Promise.all([
        fetch(`${API}/api/health`).then(r => r.json()),
        fetch(`${API}/api/productos`).then(r => r.json())
      ]);
      setSalud(h);
      setProductos(p);
    } catch {
      setError(`No se pudo conectar con la API en ${API}. ¿Está corriendo el contenedor del backend?`);
    }
  };

  useEffect(() => { cargar(); }, []);

  const agregar = async (e) => {
    e.preventDefault();
    if (!nombre || !precio) return;
    await fetch(`${API}/api/productos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, precio })
    });
    setNombre(''); setPrecio('');
    cargar();
  };

  return (
    <main className="contenedor">
      <header>
        <h1>{salud?.tienda || 'Tienda Julio Casanova'}</h1>
        <p className="sub">Tecnología y productos regionales · Julio Andrés Casanova · ADSO Ficha 3407799</p>
      </header>

      {error && <p className="error">{error}</p>}
      {salud && (
        <p className="estado">API v{salud.version} conectada · contenedor <code>{salud.contenedor}</code>{salud.almacenamiento && <> · datos en <code>{salud.almacenamiento}</code></>}</p>
      )}

      <section>
        <h2>Catálogo de productos</h2>
        <ul className="lista">
          {productos.map(p => (
            <li key={p.id}>
              <span>{p.nombre}</span>
              <strong>${Number(p.precio).toLocaleString('es-CO')}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Registrar nuevo producto</h2>
        <form onSubmit={agregar}>
          <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
          <input placeholder="Precio" type="number" value={precio} onChange={e => setPrecio(e.target.value)} />
          <button type="submit">Agregar</button>
        </form>
      </section>
    </main>
  );
}
