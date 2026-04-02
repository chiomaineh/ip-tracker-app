import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import L from "leaflet";
import Location from "../assets/images/icon-location.svg";

import { useEffect } from "react";

interface MapProps {
  lat: number;
  lng: number;
}


const customIcon = L.icon({
  iconUrl: Location,
  iconSize: [30, 40],
  iconAnchor: [15, 40],
})

const ChangeMapView = ({ lat, lng }: MapProps) => {
  const map = useMap();

  useEffect(() => {
    map.setView([lat, lng], 13);
  }, [lat, lng, map]);

  return null;
};


const Map = ({ lat, lng }: MapProps) => {
  const position:LatLngExpression = [lat, lng];

  return (
    <MapContainer
      center={position}
      zoom={13}
      scrollWheelZoom={false}
      className="h-[70vh] w-full"
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker position={position} icon={customIcon}>
        <Popup>
          Location: {lat}, {lng}
        </Popup>
      </Marker>

      <ChangeMapView lat={lat} lng={lng} />
    </MapContainer>
  );
};

export default Map;