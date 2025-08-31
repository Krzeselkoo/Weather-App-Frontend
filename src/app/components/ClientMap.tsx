"use client";
import { useMemo, useState } from "react";
import { MapContainer, Marker, Popup, useMapEvents } from "react-leaflet";
import { TileLayer } from "react-leaflet/TileLayer";
import { Icon } from "leaflet";

interface ClientMapProps {
  height: number | string;
  width: number | string;
  borderColor: string;
}

function ClickMarker({ markerIconUrl }: { markerIconUrl: string }) {
  const [position, setPosition] = useState<[number, number] | null>(null);

  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return position ? (
    <Marker
      position={position}
      icon={
        new Icon({
          iconUrl: markerIconUrl,
          iconSize: [25, 41],
          iconAnchor: [12, 41],
        })
      }
    >
      <Popup>
        You clicked here: <br />
        {position[0].toFixed(4)}, {position[1].toFixed(4)}
      </Popup>
    </Marker>
  ) : null;
}

export default function ClientMap({
  height,
  width,
  borderColor,
}: ClientMapProps) {
  const markerIconUrl =
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
  const minimap = useMemo(
    () => (
      <MapContainer
        center={[51.505, -0.09]}
        zoom={13}
        scrollWheelZoom={true}
        style={{
          height: height,
          width: width,
          borderRadius: 8,
          border: `2px solid ${borderColor}`,
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickMarker markerIconUrl={markerIconUrl} />
      </MapContainer>
    ),
    [height, width]
  );

  return <div>{minimap}</div>;
}
