/**
 * src/components/SmritiLogo.tsx
 *
 * Crisp HTML+SVG serif wordmark matching the screenshot header/logo:
 * "Smr" + dotless 'ı' (\u0131) with a warm marigold-orange 5-petal SVG flower
 * perched right above the stem, + "t" + dotless 'ı' (\u0131) with matching
 * flower above it, and "Banquets" stacked below in matching crimson serif.
 *
 * No manual x-coordinate SVG <text> letters (HTML serif typography instead) and
 * no duplicate <symbol id> (each flower is its own inline SVG).
 *
 * @param variant 'dark' (on royal burgundy) or 'light' (on ivory)
 * @param size 'sm' | 'md' | 'lg'
 */

interface SmritiLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const CRIMSON_DARK = '#D62828';
const CRIMSON_LIGHT = '#C81E1E';
const MARIGOLD = '#F59E0B';
const MARIGOLD_CENTER = '#EA580C';
const SERIF = "'Cormorant Garamond', 'Playfair Display', ui-serif, Georgia, serif";

const SIZE = {
  sm: { word: 'text-2xl', sub: 'text-xs', flower: 'w-4 h-4', flowerTop: '-top-[6px]' },
  md: { word: 'text-3xl', sub: 'text-sm', flower: 'w-5 h-5', flowerTop: '-top-[7px]' },
  lg: { word: 'text-5xl', sub: 'text-base', flower: 'w-6 h-6', flowerTop: '-top-[9px]' },
} as const;

function Flower({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      {/* Five soft overlapping rounded petals around a warm orange center. */}
      <circle cx="10" cy="5.5" r="2.7" fill={MARIGOLD} />
      <circle cx="14.3" cy="8.6" r="2.7" fill={MARIGOLD} />
      <circle cx="12.6" cy="13.6" r="2.7" fill={MARIGOLD} />
      <circle cx="7.4" cy="13.6" r="2.7" fill={MARIGOLD} />
      <circle cx="5.7" cy="8.6" r="2.7" fill={MARIGOLD} />
      <circle cx="10" cy="10" r="2.2" fill={MARIGOLD_CENTER} />
    </svg>
  );
}

export function SmritiLogo({ variant = 'dark', size = 'md', className }: SmritiLogoProps) {
  const textColor = variant === 'light' ? CRIMSON_LIGHT : CRIMSON_DARK;
  const s = SIZE[size];

  const letterStyle = { color: textColor, fontFamily: SERIF };

  return (
    <span
      className={`inline-flex flex-col items-center leading-none ${className || ''}`}
      aria-label="Smriti Banquets"
      role="img"
    >
      {/* "Smriti" row: HTML serif text; each dotless 'ı' carries a flower above its stem. */}
      <span
        className={`${s.word} font-semibold font-serif inline-flex items-baseline gap-0.5 tracking-tight`}
        style={letterStyle}
      >
        <span>S</span>
        <span>m</span>
        <span>r</span>
        {/* First "i": stem (dotless 'ı') + flower perched above the stem. */}
        <span className="relative">
          <span>ı</span>
          <span className={`absolute ${s.flowerTop} left-1/2 -translate-x-1/2`}>
            <Flower className={s.flower} />
          </span>
        </span>
        <span>t</span>
        {/* Second "i": stem (dotless 'ı') + flower perched above the stem. */}
        <span className="relative">
          <span>ı</span>
          <span className={`absolute ${s.flowerTop} left-1/2 -translate-x-1/2`}>
            <Flower className={s.flower} />
          </span>
        </span>
      </span>

      {/* "Banquets" stacked below in matching crimson serif. */}
      <span
        className={`${s.sub} font-semibold font-serif mt-0.5 tracking-wider`}
        style={letterStyle}
      >
        Banquets
      </span>
    </span>
  );
}
