import React from "react";

interface OrgSceneArtworkProps {
  id: string;
}

export function OrgSceneArtwork({ id }: OrgSceneArtworkProps) {
  switch (id) {
    case "himsi-spiritual":
      return (
        <svg
          viewBox="0 0 640 300"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A9C8BA" />
              <stop offset="65%" stopColor="#D7E6DB" />
              <stop offset="100%" stopColor="#94A89B" />
            </linearGradient>
            <linearGradient id="sp-ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7B8580" />
              <stop offset="100%" stopColor="#58615D" />
            </linearGradient>
          </defs>
          <rect width="640" height="300" fill="url(#sp-sky)" />
          {/* Campus building & trees backdrop */}
          <rect x="315" y="18" width="240" height="170" fill="#B7C0BA" opacity="0.7" />
          <rect x="332" y="34" width="38" height="28" rx="3" fill="#6D7974" opacity="0.65" />
          <rect x="382" y="34" width="38" height="28" rx="3" fill="#6D7974" opacity="0.65" />
          <rect x="432" y="34" width="38" height="28" rx="3" fill="#6D7974" opacity="0.65" />
          <rect x="482" y="34" width="38" height="28" rx="3" fill="#6D7974" opacity="0.65" />
          <circle cx="95" cy="70" r="88" fill="#4E6E52" opacity="0.85" />
          <circle cx="195" cy="52" r="76" fill="#5D8262" opacity="0.82" />
          <circle cx="565" cy="78" r="82" fill="#4B6A4F" opacity="0.82" />
          <rect y="186" width="640" height="114" fill="url(#sp-ground)" />
          {/* Table with donation boxes */}
          <rect x="195" y="218" width="245" height="82" rx="6" fill="#EAE6DF" />
          <rect x="208" y="200" width="66" height="22" rx="4" fill="#F8F5EE" stroke="#D1C7B7" strokeWidth="1.5" />
          <rect x="284" y="196" width="70" height="26" rx="4" fill="#E39D49" />
          <rect x="364" y="202" width="58" height="20" rx="4" fill="#F8F5EE" stroke="#D1C7B7" strokeWidth="1.5" />

          {/* Volunteer left (green HIMSI vest) */}
          <rect x="42" y="138" width="66" height="110" rx="20" fill="#1F6A40" />
          <rect x="58" y="140" width="34" height="58" fill="#E9ECEF" />
          <circle cx="75" cy="100" r="24" fill="#E2B290" />
          <path d="M51 96c0-18 48-18 48 0-8-10-40-10-48 0z" fill="#1F2421" />

          {/* Active giver volunteer (green vest, smiling, handing meal pack) */}
          <path d="M132 135c0-14 14-24 38-24s38 10 38 24v125h-76V135z" fill="#1C683D" />
          <rect x="155" y="122" width="28" height="50" fill="#182026" />
          <path d="M196 154l58-12 6 16-58 14z" fill="#E0AD88" />
          <circle cx="170" cy="86" r="24" fill="#DFA882" />
          <path d="M145 84c3-20 46-22 49-2-10-12-38-12-49 2z" fill="#1A1D1F" />
          <rect x="242" y="132" width="38" height="20" rx="4" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* Recipient family center-right */}
          <circle cx="298" cy="106" r="22" fill="#E5B692" />
          <path d="M273 102c4-22 48-22 51 6v48h-51v-54z" fill="#D5B8A0" />
          <path d="M273 145h52l8 125h-68l8-125z" fill="#C9A890" />
          <circle cx="355" cy="112" r="20" fill="#DFAF8A" />
          <path d="M333 108c4-20 42-20 45 4v38h-45v-42z" fill="#B58E72" />
          <path d="M332 146h48l6 120h-60l6-120z" fill="#8C6D58" />

          {/* Volunteer right in hijab & green vest */}
          <circle cx="428" cy="96" r="23" fill="#E2B290" />
          <path d="M402 94c4-24 50-24 54 6v46h-54V94z" fill="#1C1F22" />
          <path d="M394 138c0-10 14-18 35-18s35 8 35 18l8 132h-86l8-132z" fill="#1D6A3F" />
          <rect x="417" y="138" width="24" height="60" fill="#171A1C" />
          <rect x="404" y="158" width="12" height="14" rx="2" fill="#EAB308" />

          {/* Standing volunteer far right */}
          <circle cx="515" cy="112" r="19" fill="#DEB08C" />
          <path d="M494 110c3-18 40-18 43 4v32h-43v-36z" fill="#D6C4B0" />
          <path d="M492 146h46l8 124h-62l8-124z" fill="#465D4C" />
        </svg>
      );

    case "himsi-internal":
      return (
        <svg
          viewBox="0 0 640 300"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="640" height="300" fill="#DDD6C7" />
          {/* Classroom windows & whiteboard */}
          <rect x="28" y="34" width="142" height="104" rx="4" fill="#F8FAFC" stroke="#B6B0A4" strokeWidth="4" />
          <rect x="220" y="24" width="96" height="66" rx="3" fill="#ECEAE4" stroke="#9E988C" strokeWidth="3" />
          <rect x="435" y="18" width="84" height="58" rx="3" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
          <rect x="540" y="14" width="76" height="64" rx="2" fill="#7C5E44" />
          <rect x="546" y="20" width="64" height="52" fill="#89B4C4" opacity="0.65" />
          {/* Back wall molding */}
          <rect y="188" width="640" height="112" fill="#C4B9A6" />

          {/* Speakers sitting at head table */}
          {[225, 265, 315, 360].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy={126 + (i % 2) * 2} r="13" fill="#DFAD87" />
              <path
                d={`M${cx - 14} 142c0-7 28-7 28 0v28h-28v-28z`}
                fill={i === 1 ? "#9E8466" : "#223047"}
              />
            </g>
          ))}
          <rect x="196" y="160" width="215" height="34" rx="4" fill="#9A714C" />
          <rect x="196" y="160" width="215" height="8" fill="#B58962" />

          {/* Foreground U-shape conference tables & participants */}
          <polygon points="35,190 230,174 265,295 25,295" fill="#8E6743" />
          <polygon points="605,190 410,174 375,295 615,295" fill="#8E6743" />

          {/* Left side students */}
          {[
            { cx: 95, cy: 148, shirt: "#17202A", hijab: false },
            { cx: 145, cy: 146, shirt: "#263B59", hijab: false },
            { cx: 65, cy: 174, shirt: "#111827", hijab: true },
            { cx: 130, cy: 184, shirt: "#1E293B", hijab: false },
          ].map((p, idx) => (
            <g key={`l-${idx}`}>
              <circle cx={p.cx} cy={p.cy} r="16" fill="#D9A682" />
              {p.hijab ? (
                <path d={`M${p.cx - 17} ${p.cy + 14}c0-26 34-26 34 0z`} fill="#18181B" />
              ) : (
                <path d={`M${p.cx - 15} ${p.cy - 4}c3-14 27-14 30 0z`} fill="#171717" />
              )}
              <path d={`M${p.cx - 22} ${p.cy + 18}h44l6 62h-56z`} fill={p.shirt} />
            </g>
          ))}

          {/* Right side students */}
          {[
            { cx: 545, cy: 152, shirt: "#292524", hijab: false },
            { cx: 495, cy: 156, shirt: "#334155", hijab: true },
            { cx: 448, cy: 164, shirt: "#475569", hijab: true },
            { cx: 565, cy: 194, shirt: "#D6C5B3", hijab: false },
          ].map((p, idx) => (
            <g key={`r-${idx}`}>
              <circle cx={p.cx} cy={p.cy} r="16" fill="#DDB08D" />
              {p.hijab ? (
                <path d={`M${p.cx - 17} ${p.cy + 14}c0-26 34-26 34 0z`} fill="#3E322C" />
              ) : (
                <path d={`M${p.cx - 15} ${p.cy - 4}c3-14 27-14 30 0z`} fill="#18181B" />
              )}
              <path d={`M${p.cx - 22} ${p.cy + 18}h44l6 68h-56z`} fill={p.shirt} />
            </g>
          ))}
        </svg>
      );

    case "meetup-16":
      return (
        <svg
          viewBox="0 0 640 300"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mu-grass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#658B42" />
              <stop offset="100%" stopColor="#3E5C26" />
            </linearGradient>
          </defs>
          <rect width="640" height="300" fill="#89A886" />
          {/* Mountain Cisarua trees & villa roof */}
          <circle cx="68" cy="58" r="85" fill="#2D4A27" />
          <circle cx="170" cy="40" r="78" fill="#3B5C32" />
          <circle cx="485" cy="44" r="82" fill="#2E4D28" />
          <circle cx="585" cy="68" r="90" fill="#243E20" />
          <polygon points="520,132 595,88 640,122 640,192 520,192" fill="#7D5C43" />
          <rect y="185" width="640" height="115" fill="url(#mu-grass)" />

          {/* MEET UP 16.0 banner */}
          <rect x="206" y="24" width="228" height="92" rx="4" fill="#EDF4F8" stroke="#9FB7C9" strokeWidth="2" />
          <rect x="206" y="24" width="228" height="20" rx="4" fill="#1F4D7A" />
          <text
            x="320"
            y="73"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="24"
            fill="#1D3E5E"
          >
            MEET UP 16.0
          </text>
          <text
            x="320"
            y="95"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontWeight="600"
            fontSize="10"
            fill="#476685"
          >
            HIMSI UIN JAKARTA · CISARUA
          </text>

          {/* Back standing row (8 people) */}
          {[78, 128, 185, 240, 395, 452, 508, 560].map((cx, i) => (
            <g key={`top-${cx}`}>
              <circle cx={cx} cy={128 + (i % 2) * 3} r="14" fill="#DDA984" />
              <path
                d={`M${cx - 14} 125c2-14 26-14 28 0z`}
                fill={i % 3 === 0 ? "#2E2724" : "#18181B"}
              />
              <rect
                x={cx - 18}
                y={144}
                width="36"
                height="62"
                rx="8"
                fill={i % 2 === 0 ? "#1F3044" : "#3E4C37"}
              />
            </g>
          ))}

          {/* Front sitting row (9 people) */}
          {[118, 168, 218, 268, 318, 368, 418, 468, 518].map((cx, i) => (
            <g key={`bot-${cx}`}>
              <circle cx={cx} cy={182 + (i % 2) * 3} r="14" fill="#E3B38F" />
              <path
                d={`M${cx - 14} 178c2-16 26-16 28 4v14h-28z`}
                fill={i % 2 === 1 ? "#8B6F60" : "#1B1E22"}
              />
              <rect
                x={cx - 17}
                y={198}
                width="34"
                height="48"
                rx="8"
                fill={i % 3 === 0 ? "#D6D3D1" : i % 3 === 1 ? "#1E293B" : "#4A3A31"}
              />
              <rect x={cx - 15} y={240} width="30" height="30" rx="5" fill="#1F2937" />
            </g>
          ))}
        </svg>
      );

    case "milad-himsi":
      return (
        <svg
          viewBox="0 0 640 300"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="640" height="300" fill="#B6C6B2" />
          {/* Trees & campus corridor */}
          <circle cx="80" cy="60" r="82" fill="#3B5B38" />
          <circle cx="565" cy="70" r="76" fill="#466942" />
          {/* Booth backdrop banner */}
          <rect x="130" y="18" width="380" height="175" rx="6" fill="#8C5E35" />
          <rect x="148" y="26" width="344" height="58" rx="6" fill="#FDE68A" />
          <text
            x="320"
            y="62"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="28"
            fill="#8A3E14"
          >
            MILAD HIMSI
          </text>
          {/* Balloons */}
          <circle cx="176" cy="40" r="14" fill="#F59E0B" />
          <circle cx="194" cy="48" r="11" fill="#FBBF24" />
          <circle cx="462" cy="40" r="14" fill="#F59E0B" />
          <circle cx="442" cy="48" r="11" fill="#FDE047" />

          {/* Stall table & Kriuk snack display */}
          <rect x="180" y="198" width="390" height="102" rx="6" fill="#F4EFE6" />
          <rect x="195" y="184" width="360" height="22" rx="4" fill="#C9A06B" />
          {/* Kriuk snack packs */}
          {[335, 368, 402, 436, 472].map((x) => (
            <g key={x}>
              <rect x={x} y="160" width="26" height="34" rx="4" fill="#EAB308" stroke="#92400E" strokeWidth="1.5" />
              <rect x={x + 4} y="168" width="18" height="10" rx="2" fill="#B91C1C" />
            </g>
          ))}

          {/* Left customer / team */}
          <circle cx="86" cy="118" r="22" fill="#DCA781" />
          <path d="M62 114c4-20 44-20 48 0z" fill="#18181B" />
          <rect x="52" y="142" width="68" height="145" rx="18" fill="#1E242B" />
          <rect x="38" y="156" width="38" height="65" rx="8" fill="#334155" />

          {/* Booth staff posing with Kriuk snacks */}
          {[
            { cx: 185, shirt: "#2B211B", hijab: false },
            { cx: 245, shirt: "#1E293B", hijab: false },
            { cx: 308, shirt: "#171A1C", hijab: false },
            { cx: 478, shirt: "#22252A", hijab: true },
            { cx: 545, shirt: "#292524", hijab: true },
          ].map((p, i) => {
            const cy = 112 + (i % 2) * 4;
            return (
              <g key={`staff-${i}`}>
                <circle cx={p.cx} cy={cy} r="19" fill="#DFAF8A" />
                {p.hijab ? (
                  <path d={`M${p.cx - 21} ${cy}c2-24 40-24 42 8v28h-42z`} fill="#18181B" />
                ) : (
                  <path d={`M${p.cx - 18} 106c4-16 32-16 36 0z`} fill="#171717" />
                )}
                <rect x={p.cx - 24} y={134} width="48" height="72" rx="14" fill={p.shirt} />
                {/* Holding Kriuk pack */}
                <rect
                  x={p.cx - 10}
                  y={158}
                  width="20"
                  height="26"
                  rx="3"
                  fill="#FACC15"
                  stroke="#A16207"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
        </svg>
      );

    case "networking-himsi":
      return (
        <svg
          viewBox="0 0 640 300"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="640" height="300" fill="#DCD6C8" />
          {/* Campus pillars and cream corridor wall */}
          <rect x="0" y="0" width="90" height="270" fill="#EDE8DC" />
          <rect x="550" y="0" width="90" height="270" fill="#EDE8DC" />
          <rect x="170" y="34" width="300" height="150" fill="#C9C1B2" />
          <rect x="200" y="48" width="90" height="115" fill="#9AA69E" />
          <rect x="350" y="48" width="90" height="115" fill="#9AA69E" />
          <rect y="230" width="640" height="70" fill="#B4ADA0" />

          {/* 6 HIMSI members in navy/royal blue organization PDH jackets */}
          {[104, 184, 266, 352, 434, 520].map((cx, i) => {
            const isHijab = i === 1 || i === 2 || i === 3 || i === 4;
            return (
              <g key={cx}>
                <circle cx={cx} cy={88 + (i % 2) * 3} r="19" fill="#E1B28E" />
                {isHijab ? (
                  <path
                    d={`M${cx - 20} ${86 + (i % 2) * 3}c2-22 38-22 40 6v30h-40z`}
                    fill={i === 2 ? "#4A4E57" : "#9CA3AF"}
                  />
                ) : (
                  <path d={`M${cx - 18} ${84 + (i % 2) * 3}c4-16 32-16 36 0z`} fill="#18181B" />
                )}
                {/* Navy PDH jacket */}
                <rect x={cx - 27} y="114" width="54" height="92" rx="14" fill="#1F3B66" />
                {/* White badge / pocket detail */}
                <rect x={cx - 17} y="128" width="12" height="14" rx="2" fill="#E2E8F0" />
                <rect x={cx + 7} y="128" width="10" height="6" rx="1" fill="#F8FAFC" />
                {/* Trousers / skirt */}
                <rect x={cx - 22} y="202" width="44" height="94" rx="6" fill="#1B212A" />
              </g>
            );
          })}
        </svg>
      );

    case "ramadhan-himsi":
      return (
        <svg
          viewBox="0 0 640 300"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="640" height="300" fill="#9CB398" />
          {/* Campus greenery & porch wall */}
          <circle cx="84" cy="64" r="90" fill="#3D5A36" />
          <circle cx="570" cy="68" r="88" fill="#46643F" />
          <rect x="145" y="16" width="350" height="175" fill="#D5D2C8" />
          <rect y="185" width="640" height="115" fill="#908F86" />

          {/* Hanging Ramadan Sharing Event banner */}
          <rect x="195" y="24" width="250" height="82" rx="6" fill="#EDF3EE" stroke="#9DB5A3" strokeWidth="2" />
          <text
            x="320"
            y="58"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="16"
            fill="#1D4D35"
          >
            Ramadan Sharing Event
          </text>
          <text
            x="320"
            y="78"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontWeight="700"
            fontSize="11"
            fill="#4E735D"
          >
            Ramadhan Series 2025
          </text>

          {/* Mat on ground */}
          <polygon points="100,295 210,192 470,192 565,295" fill="#63966F" />

          {/* Standing MCs left */}
          {[140, 186].map((cx, i) => (
            <g key={`mc-${cx}`}>
              <circle cx={cx} cy={126} r="15" fill="#DFAF8B" />
              <path d={`M${cx - 15} 122c3-16 28-16 30 6v24h-30z`} fill={i === 0 ? "#8C7062" : "#3F2E28"} />
              <rect x={cx - 17} y="144" width="34" height="72" rx="10" fill={i === 0 ? "#7B5B4A" : "#334155"} />
            </g>
          ))}

          {/* Seated circle sharing iftar */}
          {[242, 286, 336, 386, 442, 498].map((cx, i) => (
            <g key={`sit-${cx}`}>
              <circle cx={cx} cy={176 + (i % 2) * 8} r="15" fill="#DEB08C" />
              {i === 1 || i === 2 ? (
                <ellipse cx={cx} cy={164 + (i % 2) * 8} rx="13" ry="7" fill="#F8FAFC" />
              ) : (
                <path d={`M${cx - 14} ${173 + (i % 2) * 8}c3-14 25-14 28 0z`} fill="#1C1917" />
              )}
              <rect
                x={cx - 19}
                y={192 + (i % 2) * 8}
                width="38"
                height="62"
                rx="11"
                fill={i % 2 === 0 ? "#1E293B" : "#EAE6DF"}
              />
            </g>
          ))}

          {/* Iftar boxes in center */}
          {[285, 322, 360].map((x) => (
            <rect key={x} x={x} y="232" width="24" height="16" rx="3" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="1.5" />
          ))}
        </svg>
      );

    case "english-club":
    default:
      return (
        <svg
          viewBox="0 0 640 300"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="640" height="300" fill="#D8D2C5" />
          {/* Bright classroom window & projector screen */}
          <rect x="465" y="14" width="140" height="125" rx="3" fill="#E6F0EC" stroke="#9AA39C" strokeWidth="4" />
          <rect x="120" y="24" width="180" height="112" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
          <rect x="138" y="42" width="144" height="18" rx="3" fill="#CBD5E1" />
          <rect x="138" y="68" width="102" height="12" rx="2" fill="#E2E8F0" />
          <rect x="138" y="88" width="118" height="12" rx="2" fill="#E2E8F0" />
          <rect y="196" width="640" height="104" fill="#B8B0A0" />

          {/* Presenter standing at center */}
          <circle cx="332" cy="112" r="18" fill="#DFAF8B" />
          <path d="M315 108c4-16 30-16 34 0z" fill="#18181B" />
          <rect x="309" y="132" width="46" height="84" rx="12" fill="#5D4B40" />
          <rect x="315" y="210" width="34" height="65" rx="6" fill="#27272A" />

          {/* Seated students at classroom desks */}
          {[
            { cx: 74, cy: 174, shirt: "#4A2229" },
            { cx: 146, cy: 172, shirt: "#1E293B" },
            { cx: 215, cy: 178, shirt: "#334155" },
            { cx: 472, cy: 176, shirt: "#18181B" },
            { cx: 548, cy: 170, shirt: "#27272A" },
          ].map((s, idx) => (
            <g key={`stu-${idx}`}>
              <circle cx={s.cx} cy={s.cy} r="17" fill="#DDB08D" />
              <path d={`M${s.cx - 17} ${s.cy - 2}c3-16 31-16 34 0z`} fill="#171717" />
              <rect x={s.cx - 24} y={s.cy + 18} width="48" height="72" rx="12" fill={s.shirt} />
              <rect x={s.cx - 26} y="242" width="52" height="18" rx="3" fill="#8C6747" />
            </g>
          ))}
        </svg>
      );
  }
}
