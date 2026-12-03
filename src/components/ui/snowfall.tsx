"use client";

import Snowfall from "react-snowfall";

export function SnowfallOverlay() {
  return (
    <Snowfall
      snowflakeCount={80}
      style={{
        position: "fixed",
        width: "100vw",
        height: "100vh",
        top: 0,
        left: 0,
        zIndex: 50,
        pointerEvents: "none",
      }}
    />
  );
}