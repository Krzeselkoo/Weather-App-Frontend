"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
// import { useGeolocation } from "./hooks/useGeolocation";

import { getColors } from "./utils/colors";

import { Header } from "./components/Header";
import { useMapSize } from "./hooks/useMapSize";
// import { MapContainer, Marker, Popup } from "react-leaflet";
// import { TileLayer } from "react-leaflet/TileLayer";
// import { useMap } from 'react-leaflet/hooks'

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  const colors = getColors(darkMode);

  const bgMain = colors.main;
  const bgFooter = colors.footer;

  const ClientMap = dynamic(() => import("./components/ClientMap"), {
    ssr: false,
  });

  // const { location, error: locationError } = useGeolocation();

  const mapSize = useMapSize();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: bgMain }}
    >
      <Header
        weather={false}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        bgFooter={bgFooter}
      />

      <main className="flex-1 flex items-center justify-center p-4">
        <div
          style={{
            width: mapSize.width,
            height: mapSize.height,
            maxWidth: "100vw",
            maxHeight: "60vh",
          }}
        >
          <ClientMap
            height={mapSize.height}
            width={mapSize.width}
            borderColor={bgFooter}
          />
        </div>
      </main>

      <footer
        className="p-4 text-center h-40 flex flex-col items-center justify-center text-lg gap-2 relative"
        style={{
          backgroundColor: bgFooter,
          color: "#F3F4F6",
          textShadow: "0 2px 8px rgba(0,0,0,0.25)",
        }}
      ></footer>
    </div>
  );
}
