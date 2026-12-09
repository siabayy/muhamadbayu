import React from "react";

interface Building3DProps {
  type: "house" | "hotel" | "tower";
  className?: string;
}

function Building3D({ type, className = "" }: Building3DProps) {
  const dims =
    type === "house"
      ? { w: 18, d: 14, h: 14, roof: "#22c55e", front: "#15803d", side: "#16a34a" }
      : type === "hotel"
      ? { w: 22, d: 16, h: 20, roof: "#ef4444", front: "#991b1b", side: "#dc2626" }
      : { w: 24, d: 24, h: 52, roof: "#f8fafc", front: "#64748b", side: "#94a3b8" };

  return (
    <div
      className={`pointer-events-none ${className}`}
      style={{
        width: `${dims.w}px`,
        height: `${dims.d}px`,
        position: "relative",
        transformStyle: "preserve-3d",
      }}
      aria-hidden="true"
    >
      {/* Cast shadow on tile */}
      <div
        style={{
          position: "absolute",
          inset: "-2px",
          background: "rgba(10, 20, 16, 0.38)",
          filter: "blur(3px)",
          transform: "translate(3px, 4px) translateZ(0.5px)",
        }}
      />

      {/* Top Roof Face */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: dims.roof,
          border: "1.5px solid #141A17",
          transform: `translateZ(${dims.h}px)`,
        }}
      >
        {type === "tower" && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: "4px",
              height: "4px",
              marginLeft: "-2px",
              marginTop: "-2px",
              background: "#D92B2B",
              transform: "translateZ(10px)",
            }}
          />
        )}
      </div>

      {/* Front Wall (Bottom edge facing viewer) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: `${dims.w}px`,
          height: `${dims.h}px`,
          backgroundColor: dims.front,
          border: "1.5px solid #141A17",
          transformOrigin: "bottom center",
          transform: "rotateX(-90deg)",
          backgroundImage:
            type === "tower"
              ? "repeating-linear-gradient(0deg, rgba(255,255,255,0.22) 0 2px, transparent 2px 6px)"
              : undefined,
        }}
      />

      {/* Left Wall (Left edge facing viewer) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: `${dims.h}px`,
          height: `${dims.d}px`,
          backgroundColor: dims.side,
          border: "1.5px solid #141A17",
          transformOrigin: "left center",
          transform: "rotateY(90deg)",
          backgroundImage:
            type === "tower"
              ? "repeating-linear-gradient(90deg, rgba(255,255,255,0.28) 0 2px, transparent 2px 6px)"
              : undefined,
        }}
      />

      {/* Right Wall */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: `${dims.h}px`,
          height: `${dims.d}px`,
          backgroundColor: dims.front,
          border: "1.5px solid #141A17",
          transformOrigin: "right center",
          transform: "rotateY(-90deg)",
        }}
      />
    </div>
  );
}

interface TileConfig {
  label: string;
  price?: string;
  bandColor?: string;
  building?: "house" | "hotel" | "tower";
  special?: "chance" | "chest" | "rail";
}

const TOP_LEFT_TILES: TileConfig[] = [
  { label: "SADAQAH", price: "M100", bandColor: "#D93B8A", building: "house" },
  { label: "CHEST", special: "chest" },
  { label: "HIMSI PR", price: "M120", bandColor: "#D93B8A", building: "hotel" },
  { label: "PERCUSSION", price: "M140", bandColor: "#7AD0F5", building: "tower" },
  { label: "RAILWAY", special: "rail" },
  { label: "UIN JKT", price: "M160", bandColor: "#7AD0F5", building: "house" },
  { label: "KNIME", price: "M180", bandColor: "#7AD0F5", building: "tower" },
];

const TOP_RIGHT_TILES: TileConfig[] = [
  { label: "PUSKAR", price: "M220", bandColor: "#D92B2B", building: "house" },
  { label: "PDDIKTI", price: "M240", bandColor: "#D92B2B", building: "tower" },
  { label: "CHANCE", special: "chance" },
  { label: "LOOKER", price: "M260", bandColor: "#F6C324", building: "house" },
  { label: "TABLEAU", price: "M260", bandColor: "#F6C324", building: "house" },
  { label: "RAILWAY", special: "rail" },
  { label: "MYSQL", price: "M280", bandColor: "#F6C324", building: "tower" },
];

const BOTTOM_LEFT_TILES: TileConfig[] = [
  { label: "KRIUK", price: "M180", bandColor: "#F37C22", building: "hotel" },
  { label: "MEET UP", price: "M200", bandColor: "#F37C22", building: "house" },
  { label: "CHEST", special: "chest" },
  { label: "WA BLAST", price: "M220", bandColor: "#F37C22", building: "tower" },
  { label: "UML", price: "M140", bandColor: "#8B4513", building: "house" },
  { label: "CHANCE", special: "chance" },
  { label: "CANVA", price: "M100", bandColor: "#8B4513", building: "hotel" },
];

const BOTTOM_RIGHT_TILES: TileConfig[] = [
  { label: "DASHBOARD", price: "M300", bandColor: "#1D8A4E", building: "hotel" },
  { label: "TRACER", price: "M320", bandColor: "#1D8A4E", building: "house" },
  { label: "CHEST", special: "chest" },
  { label: "DATA ETL", price: "M340", bandColor: "#1D8A4E", building: "tower" },
  { label: "RAILWAY", special: "rail" },
  { label: "CHANCE", special: "chance" },
  { label: "BOARDWALK", price: "M400", bandColor: "#15489C", building: "hotel" },
];

export function Monopoly3DBoard({
  tilt = { rx: 57, rz: -45 },
}: {
  tilt?: { rx: number; rz: number };
}) {
  const boardSize = 532;
  const cornerSize = 78;
  const tileWidth = (boardSize - cornerSize * 2) / 7;
  const slabThickness = 26;

  return (
    <div
      className="board-3d-stage w-full h-full flex items-center justify-center select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Responsive scale wrapper so 532px 3D board fits cleanly across viewports */}
      <div className="scale-[0.58] sm:scale-[0.82] md:scale-[0.98] lg:scale-[1.1] xl:scale-[1.18] transition-transform">
        <div
          className="board-3d-plane"
          style={{
            width: `${boardSize}px`,
            height: `${boardSize}px`,
            transform: `rotateX(${tilt.rx}deg) rotateZ(${tilt.rz}deg)`,
          }}
        >
          <div className="board-3d-float w-full h-full relative">
            {/* Deep Drop Shadow Beneath 3D Board */}
            <div
              style={{
                position: "absolute",
                inset: "-14px",
                borderRadius: "18px",
                background: "rgba(6, 20, 44, 0.58)",
                filter: "blur(22px)",
                transform: `translateZ(-${slabThickness + 12}px)`,
              }}
            />

            {/* 3D Extruded Gold Bottom Slab Face */}
            <div
              style={{
                position: "absolute",
                left: 0,
                bottom: 0,
                width: `${boardSize}px`,
                height: `${slabThickness}px`,
                background:
                  "linear-gradient(180deg, #F6C324 0%, #C48B12 55%, #8C5E05 100%)",
                border: "3px solid #784D04",
                transformOrigin: "bottom center",
                transform: "rotateX(-90deg)",
              }}
            />

            {/* 3D Extruded Gold Left Slab Face */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: `${slabThickness}px`,
                height: `${boardSize}px`,
                background:
                  "linear-gradient(90deg, #8C5E05 0%, #D9A41F 45%, #FDE073 100%)",
                border: "3px solid #784D04",
                transformOrigin: "left center",
                transform: "rotateY(90deg)",
              }}
            />

            {/* Top Surface of the Monopoly Board */}
            <div
              className="w-full h-full relative rounded-lg overflow-visible"
              style={{
                background: "#EAE4CF",
                border: "6px solid #E5B22C",
                boxShadow: "inset 0 0 0 3px #141A17",
                transformStyle: "preserve-3d",
              }}
            >
              {/* TOP-LEFT CORNER (Visual Left on Screen): KELILING DUNIA */}
              <div
                className="absolute top-0 left-0 bg-gradient-to-br from-[#7DD3FC] to-[#E0F2FE] border-2 border-[#141A17] flex flex-col items-center justify-center p-1 text-center"
                style={{ width: `${cornerSize}px`, height: `${cornerSize}px` }}
              >
                <span className="text-xl leading-none">✈️</span>
                <span className="font-display font-bold text-[10px] leading-tight text-[#0C4A6E] mt-1">
                  KELILING
                  <br />
                  DUNIA
                </span>
              </div>

              {/* TOP-RIGHT CORNER (Visual Top on Screen): BAYU HQ */}
              <div
                className="absolute top-0 right-0 bg-[#FFFDF7] border-2 border-[#141A17] flex flex-col items-center justify-center p-1 text-center"
                style={{ width: `${cornerSize}px`, height: `${cornerSize}px` }}
              >
                <div className="w-8 h-8 rounded bg-[#D92B2B] border-2 border-[#141A17] flex items-center justify-center text-[#FFFDF7] font-display font-bold text-sm">
                  B
                </div>
                <span className="font-mono-code font-bold text-[8px] text-[#141A17] mt-1">
                  FREE PARK
                </span>
              </div>

              {/* BOTTOM-RIGHT CORNER (Visual Right on Screen): GO TO JAIL */}
              <div
                className="absolute bottom-0 right-0 bg-[#FFF3C4] border-2 border-[#141A17] flex flex-col items-center justify-center p-1 text-center"
                style={{ width: `${cornerSize}px`, height: `${cornerSize}px` }}
              >
                <span className="font-display font-bold text-[10px] text-[#141A17] leading-tight">
                  GO TO
                </span>
                <span className="text-lg leading-none my-0.5">👮</span>
                <span className="font-display font-bold text-[11px] text-[#D92B2B] leading-tight">
                  JAIL
                </span>
              </div>

              {/* BOTTOM-LEFT CORNER (Visual Bottom on Screen): GO */}
              <div
                className="absolute bottom-0 left-0 bg-[#FFFDF7] border-2 border-[#141A17] flex flex-col items-center justify-center p-1 text-center"
                style={{ width: `${cornerSize}px`, height: `${cornerSize}px` }}
              >
                <span className="font-display font-bold text-xl text-[#D92B2B]">
                  GO ➔
                </span>
              </div>

              {/* TOP EDGE TILES (Visual Top-Left Edge) */}
              <div
                className="absolute top-0 flex"
                style={{
                  left: `${cornerSize}px`,
                  right: `${cornerSize}px`,
                  height: `${cornerSize}px`,
                  transformStyle: "preserve-3d",
                }}
              >
                {TOP_LEFT_TILES.map((t, i) => (
                  <div
                    key={i}
                    className="relative bg-[#F7F3E3] border border-[#141A17] flex flex-col justify-between items-center pb-1"
                    style={{
                      width: `${tileWidth}px`,
                      height: "100%",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {t.bandColor ? (
                      <div
                        className="w-full h-4 border-b border-[#141A17] flex items-center justify-center"
                        style={{ backgroundColor: t.bandColor }}
                      >
                        {t.building && <Building3D type={t.building} />}
                      </div>
                    ) : (
                      <div className="pt-1 text-xs font-bold text-[#1C7ED6]">
                        {t.special === "chest" ? "★" : "🚂"}
                      </div>
                    )}
                    <div className="font-mono-code text-[7px] font-bold text-[#141A17] text-center leading-tight px-0.5">
                      {t.label}
                    </div>
                    {t.price && (
                      <div className="font-mono-code text-[7px] font-bold text-[#435249]">
                        {t.price}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* RIGHT EDGE TILES (Visual Top-Right Edge) */}
              <div
                className="absolute right-0 flex flex-col"
                style={{
                  top: `${cornerSize}px`,
                  bottom: `${cornerSize}px`,
                  width: `${cornerSize}px`,
                  transformStyle: "preserve-3d",
                }}
              >
                {TOP_RIGHT_TILES.map((t, i) => (
                  <div
                    key={i}
                    className="relative bg-[#F7F3E3] border border-[#141A17] flex items-center justify-between pr-1"
                    style={{
                      height: `${tileWidth}px`,
                      width: "100%",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {t.bandColor ? (
                      <div
                        className="h-full w-4 border-r border-[#141A17] flex items-center justify-center"
                        style={{ backgroundColor: t.bandColor }}
                      >
                        {t.building && <Building3D type={t.building} />}
                      </div>
                    ) : (
                      <div className="pl-1 text-xs font-bold text-[#F37C22]">
                        {t.special === "chance" ? "?" : "🚂"}
                      </div>
                    )}
                    <div className="font-mono-code text-[7px] font-bold text-[#141A17] text-right leading-tight">
                      {t.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* LEFT EDGE TILES (Visual Bottom-Left Edge) */}
              <div
                className="absolute left-0 flex flex-col"
                style={{
                  top: `${cornerSize}px`,
                  bottom: `${cornerSize}px`,
                  width: `${cornerSize}px`,
                  transformStyle: "preserve-3d",
                }}
              >
                {BOTTOM_LEFT_TILES.map((t, i) => (
                  <div
                    key={i}
                    className="relative bg-[#F7F3E3] border border-[#141A17] flex items-center justify-between pl-1"
                    style={{
                      height: `${tileWidth}px`,
                      width: "100%",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div className="font-mono-code text-[7px] font-bold text-[#141A17] leading-tight">
                      {t.label}
                    </div>
                    {t.bandColor ? (
                      <div
                        className="h-full w-4 border-l border-[#141A17] flex items-center justify-center"
                        style={{ backgroundColor: t.bandColor }}
                      >
                        {t.building && <Building3D type={t.building} />}
                      </div>
                    ) : (
                      <div className="pr-1 text-xs font-bold text-[#1C7ED6]">
                        {t.special === "chest" ? "★" : "?"}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* BOTTOM EDGE TILES (Visual Bottom-Right Edge) */}
              <div
                className="absolute bottom-0 flex"
                style={{
                  left: `${cornerSize}px`,
                  right: `${cornerSize}px`,
                  height: `${cornerSize}px`,
                  transformStyle: "preserve-3d",
                }}
              >
                {BOTTOM_RIGHT_TILES.map((t, i) => (
                  <div
                    key={i}
                    className="relative bg-[#F7F3E3] border border-[#141A17] flex flex-col justify-between items-center pt-1"
                    style={{
                      width: `${tileWidth}px`,
                      height: "100%",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div className="font-mono-code text-[7px] font-bold text-[#141A17] text-center leading-tight px-0.5">
                      {t.label}
                    </div>
                    {t.bandColor ? (
                      <div
                        className="w-full h-4 border-t border-[#141A17] flex items-center justify-center"
                        style={{ backgroundColor: t.bandColor }}
                      >
                        {t.building && <Building3D type={t.building} />}
                      </div>
                    ) : (
                      <div className="pb-1 text-xs font-bold text-[#1C7ED6]">
                        {t.special === "chest"
                          ? "★"
                          : t.special === "chance"
                          ? "?"
                          : "🚂"}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* RECESSED 3D CENTER PIT */}
              <div
                className="absolute flex items-center justify-center"
                style={{
                  top: `${cornerSize}px`,
                  bottom: `${cornerSize}px`,
                  left: `${cornerSize}px`,
                  right: `${cornerSize}px`,
                  background:
                    "radial-gradient(circle at 50% 45%, #38bdf8 0%, #1d75bd 48%, #0a2d5c 100%)",
                  border: "4px solid #D9A938",
                  boxShadow:
                    "inset 0 20px 38px rgba(4, 20, 44, 0.85), inset 0 -10px 24px rgba(56, 189, 248, 0.35)",
                  transform: "translateZ(-4px)",
                }}
              >
                {/* Subtle diagonal Monopoly center watermark */}
                <div
                  className="font-display font-bold text-3xl tracking-widest text-[#FFFDF7]/15 uppercase select-none pointer-events-none"
                  style={{ transform: "rotate(-45deg)" }}
                >
                  MONOPOLY
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
