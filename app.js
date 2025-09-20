// Datos proporcionados para el catálogo
const PROPERTIES_DATA = [
  {
    id: 1,
    Localización: "Barranquilla",
    categoria: "Casa",
    "Precio de construcción": $885,
    precio: $620,
    area: "700m²",
    habitaciones: 3,
    baños: 2,
    imagen:
      "https://photos.smugmug.com/s/GgXN29GptLbLJL6-s/0/23049b23/O/20220216_132205-001.jpg",
    recamaras: 16,
    Baños: 7,
  },
  {
    id: 2,
    Localización: "Tenjo",
    categoria: "Casa",
    "Precio de construcción": CO$700,
    precio: CO$800,
    area: "58m²",
    recamaras: 2,
    baños: 2,
    parqueaderos: 2,
    imagen:
      "https://photos.encuentra24.com/t_or_fh_l/f_auto/v1/co/30/27/06/40/30270640_eae175",
    latitud: 20,
    longitud: 7,
  },
  {
    id: 3,
    ciudad: "Jamundí",
    nombre: "Tangara",
    categoria: "Apartamento",
    precio_actual: 350000000,
    precio_anterior: 400000000,
    area: "100m²",
    habitaciones: 2,
    baños: 2,
    parqueaderos: 1,
    imagen: "https://via.placeholder.com/300x200?text=Apartamento+Jamundi",
    latitud: 3.263,
    longitud: -76.5377,
  },
  {
    id: 4,
    ciudad: "Rionegro",
    nombre: "Alejandría",
    categoria: "Lote",
    precio_actual: 190000000,
    precio_anterior: 240000000,
    area: "54m²",
    habitaciones: 2,
    baños: 2,
    parqueaderos: 1,
    imagen: "https://via.placeholder.com/300x200?text=Lote+Rionegro",
    latitud: 6.1532,
    longitud: -75.374,
  },
];

// Función para formatear el precio a moneda local
const formatPrice = (price) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(price);
};

// Componente para la tarjeta de propiedad
const PropertyCard = ({ property }) => {
  const {
    imagen,
    ciudad,
    categoria,
    nombre,
    precio_actual,
    precio_anterior,
    area,
    habitaciones,
    baños,
    parqueaderos,
  } = property;

  return (
    <div className="property-card">
      <div className="image-container">
        <img
          src={imagen}
          alt={`Imagen de ${nombre}`}
          className="property-image"
        />
      </div>
      <div className="card-content">
        <div className="location">{ciudad}</div>
        <div className="category">
          {categoria} - {nombre}
        </div>
        <div className="prices">
          <span className="current-price">{formatPrice(precio_actual)}</span>
          {precio_anterior && (
            <span className="old-price">{formatPrice(precio_anterior)}</span>
          )}
        </div>
        <div className="details">
          <div className="details-item">
            <span>{area}</span>
          </div>
          <div className="details-item">
            <span>{habitaciones} Hab.</span>
          </div>
          <div className="details-item">
            <span>{baños} Baños</span>
          </div>
          <div className="details-item">
            <span>{parqueaderos} Parq.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente principal de la aplicación
const App = () => {
  return (
    <div className="container">
      <div className="header-section">
        <h1>Catálogo de Propiedades</h1>
        <button>Publicar mi propiedad</button>
      </div>
      <div className="property-grid">
        {PROPERTIES_DATA.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};

// Renderizar la aplicación en el DOM
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
