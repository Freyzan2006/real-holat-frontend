// src/components/UzbekistanMap.tsx
import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Фикс стандартных иконок Leaflet (вечная проблема с Vite/Webpack)
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Координаты основных городов Узбекистана
const CITIES = [
  { name: "Ташкент", coords: [41.2995, 69.2401] as [number, number], isCapital: true },
  { name: "Самарканд", coords: [39.6542, 66.9597] as [number, number] },
  { name: "Бухара", coords: [39.7747, 64.4286] as [number, number] },
  { name: "Наманган", coords: [41.0011, 71.6728] as [number, number] },
  { name: "Андижан", coords: [40.7821, 72.3442] as [number, number] },
  { name: "Фергана", coords: [40.3864, 71.7864] as [number, number] },
  { name: "Нукус", coords: [42.4608, 59.6166] as [number, number] },
  { name: "Карши", coords: [38.8603, 65.7903] as [number, number] },
];

// Границы Узбекистана (приблизительный bbox)
const UZBEKISTAN_BOUNDS: [[number, number], [number, number]] = [
  [37.0, 55.9],
  [45.6, 73.1],
];

// Кастомная иконка для столицы
const capitalIcon = new L.Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [30, 45],
  iconAnchor: [15, 45],
  popupAnchor: [1, -40],
  shadowSize: [45, 45],
});

// Компонент для сброса вида на Ташкент
function FlyToTashkent() {
  const map = useMap();
  useEffect(() => {
    map.flyTo(CITIES[0].coords, 12, { duration: 1.5 });
  }, [map]);
  return null;
}

interface UzbekistanMapProps {
  height?: string;
  showAllCities?: boolean;
  flyToCapital?: boolean;
}

export default function Map({
  height = "500px",
  showAllCities = true,
  flyToCapital = false,
}: UzbekistanMapProps) {
  return (
    <div style={{ height, width: "100%", borderRadius: "12px", overflow: "hidden" }}>
      <MapContainer
        // По умолчанию — вид на весь Узбекистан
        bounds={UZBEKISTAN_BOUNDS}
        boundsOptions={{ padding: [20, 20] }}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Опционально: анимированный перелёт к Ташкенту */}
        {flyToCapital && <FlyToTashkent />}

        {/* Маркеры городов */}
        {(showAllCities ? CITIES : CITIES.slice(0, 1)).map((city) => (
          <Marker
            key={city.name}
            position={city.coords}
            icon={city.isCapital ? capitalIcon : new L.Icon.Default()}
          >
            <Popup>
              <div className="text-sm">
                <strong>{city.name}</strong>
                {city.isCapital && (
                  <span className="ml-1 text-xs text-blue-600">🏛 Столица</span>
                )}
                <br />
                <span className="text-gray-500 text-xs">
                  {city.coords[0].toFixed(4)}°N, {city.coords[1].toFixed(4)}°E
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}