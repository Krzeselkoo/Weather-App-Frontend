import { useState, useEffect } from "react";

export function useMapSize() {
  const [mapSize, setMapSize] = useState({ height: 300, width: 300 });

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;
      let size;
      if (width < 640) {
        size = { height: 200, width: 500 };
      } else if (width < 1024) {
        size = { height: 300, width: 700 };
      } else if (width < 1440) {
        size = { height: 400, width: 900 };
      } else {
        size = { height: 500, width: 1100 };
      }
      console.log("window width:", width, "map size:", size);
      setMapSize(size);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return mapSize;
}
