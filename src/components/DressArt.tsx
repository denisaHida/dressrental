import { Palette, SilhouetteType } from "../data";

let uid = 0;

type Props = {
  palette: Palette;
  silhouette: SilhouetteType;
  className?: string;
};

// Hand-tuned fashion-illustration silhouettes, filled with each dress's
// fabric palette. Keeps the whole demo self-contained (no external images).
function bodyPath(s: SilhouetteType): string {
  switch (s) {
    case "gown":
      return "M168 112 C 176 150 172 185 186 214 C 150 300 120 400 104 476 C 168 492 232 492 296 476 C 280 400 250 300 214 214 C 228 185 224 150 232 112 C 214 128 186 128 168 112 Z";
    case "aline":
      return "M170 112 C 178 150 176 182 188 210 C 160 280 138 360 128 432 C 176 446 224 446 272 432 C 262 360 240 280 212 210 C 224 182 222 150 230 112 C 214 128 186 128 170 112 Z";
    case "slip":
      return "M176 116 C 182 160 180 210 188 250 C 176 320 172 400 174 462 C 200 470 200 470 226 462 C 228 400 224 320 212 250 C 220 210 218 160 224 116 C 214 130 186 130 176 116 Z";
    case "cocktail":
      return "M168 114 C 178 150 176 180 190 206 C 150 250 128 320 120 372 C 173 392 227 392 280 372 C 272 320 250 250 210 206 C 224 180 222 150 232 114 C 214 130 186 130 168 114 Z";
    case "wrap":
      return "M166 110 C 178 148 178 178 200 200 C 178 178 176 152 176 130 C 200 210 200 320 196 440 C 224 446 250 440 276 430 C 260 350 236 260 224 200 C 234 178 232 148 234 110 C 214 150 200 175 200 200 C 200 175 186 150 166 110 Z";
  }
}

export default function DressArt({ palette, silhouette, className }: Props) {
  const id = `da${uid++}`;
  return (
    <svg
      className={className}
      viewBox="0 0 400 520"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Dress illustration"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.bg1} />
          <stop offset="100%" stopColor={palette.bg2} />
        </linearGradient>
        <linearGradient id={`${id}-fab`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={palette.fabric1} />
          <stop offset="100%" stopColor={palette.fabric2} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.32" r="0.7">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="520" fill={`url(#${id}-bg)`} />
      <rect width="400" height="520" fill={`url(#${id}-glow)`} />

      {/* hanger */}
      <g stroke={palette.accent} strokeWidth="2" fill="none" opacity="0.65">
        <path d="M200 60 L200 84" />
        <path d="M200 60 C 190 52 190 44 200 44 C 210 44 210 52 200 60" />
        <path d="M168 108 C 184 92 216 92 232 108" strokeWidth="2.5" />
      </g>

      {/* dress body */}
      <path
        d={bodyPath(silhouette)}
        fill={`url(#${id}-fab)`}
        stroke={palette.fabric2}
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* shading on one side for depth */}
      <path
        d={bodyPath(silhouette)}
        fill="#000000"
        opacity="0.06"
        transform="translate(6 0) scale(0.5 1) translate(200 0)"
        style={{ mixBlendMode: "multiply" }}
      />
      {/* soft highlight sheen */}
      <path
        d="M196 130 C 188 240 184 360 190 470 L206 470 C 202 360 206 240 210 130 Z"
        fill="#ffffff"
        opacity="0.18"
      />

      {/* waist seam accent */}
      <path
        d="M186 212 C 196 220 204 220 214 212"
        stroke={palette.accent}
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}
