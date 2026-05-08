import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useStore } from '../../store';
import { format } from 'date-fns';

// Fix Leaflet default icon issues
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const issIcon = new L.Icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/International_Space_Station.svg',
  iconSize: [50, 50],
  iconAnchor: [25, 25],
  popupAnchor: [0, -25],
  className: 'iss-marker animate-pulse'
});

const MapUpdater: React.FC<{ lat: number; lng: number }> = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);
  return null;
};

export const ISSMap: React.FC = () => {
  const { positions, speedHistory, theme } = useStore();
  const currentPos = positions[positions.length - 1];
  const currentSpeed = speedHistory[speedHistory.length - 1]?.speed || 0;

  if (!currentPos) {
    return <div className="h-[400px] w-full rounded-xl bg-gray-100 dark:bg-gray-800 animate-pulse flex items-center justify-center">Loading Map...</div>;
  }

  const polylinePositions = positions.map(p => [p.lat, p.lng] as [number, number]);

  const tileUrl = theme === 'dark' 
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  return (
    <div className="h-[400px] w-full rounded-xl overflow-hidden glass-panel relative z-0 shadow-lg border border-gray-200 dark:border-gray-800">
      <MapContainer 
        center={[currentPos.lat, currentPos.lng]} 
        zoom={4} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
          url={tileUrl}
        />
        <Polyline positions={polylinePositions} color="#0ea5e9" weight={3} dashArray="5, 10" />
        <Marker position={[currentPos.lat, currentPos.lng]} icon={issIcon}>
          <Popup className="glass-panel text-sm rounded-lg border-none shadow-none">
            <div className="font-semibold text-brand-blue mb-1">ISS Location</div>
            <div>Lat: {currentPos.lat.toFixed(4)}</div>
            <div>Lng: {currentPos.lng.toFixed(4)}</div>
            <div>Speed: {currentSpeed.toFixed(2)} km/h</div>
            <div className="text-xs text-gray-500 mt-1">{format(currentPos.timestamp, 'HH:mm:ss')} UTC</div>
          </Popup>
        </Marker>
        <MapUpdater lat={currentPos.lat} lng={currentPos.lng} />
      </MapContainer>
    </div>
  );
};
