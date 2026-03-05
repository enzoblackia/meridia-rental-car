import { COLORS, FONTS, R } from '../config/theme';
import { IMG } from '../config/images';

interface ExplorePageProps {
  onCarClick: (carId: string) => void;
  onBook: (carId: string) => void;
}

interface FleetCar {
  id: string;
  brand: string;
  model: string;
  type: string;
  color: string;
  seats: number;
  hp: number;
  drive: string;
  rating: number;
  reviews: number;
  pricePerDay: number;
  image: string;
}

const fleetCars: FleetCar[] = [
  {
    id: 'bentley-continental',
    brand: 'BENTLEY',
    model: 'Continental GT V8',
    type: 'Grand Tourer',
    color: 'White',
    seats: 4,
    hp: 500,
    drive: '4x4',
    rating: 4.9,
    reviews: 312,
    pricePerDay: 1250,
    image: IMG.bentleyContinentalCoastal,
  },
  {
    id: 'mercedes-g63',
    brand: 'MERCEDES-BENZ',
    model: 'G 63 AMG',
    type: 'SUV',
    color: 'Black',
    seats: 5,
    hp: 577,
    drive: '4x4',
    rating: 4.8,
    reviews: 245,
    pricePerDay: 980,
    image: IMG.mercedesG63City,
  },
];

export const ExplorePage = ({ onCarClick, onBook }: ExplorePageProps) => {
  const pills = [
    { label: 'All Cars', active: true },
    { label: 'Sedans', active: false },
    { label: 'SUVs', active: false },
    { label: 'Exotics', active: false },
    { label: 'Convertible', active: false },
    { label: 'Electric', active: false },
    { label: 'Brands', active: false },
    { label: 'Sort by: Price (High)', active: false },
  ];

  return (
    <div style={{ background: COLORS.bg, minHeight: '100vh', paddingBottom: '90px' }}>
      {/* ─── Status bar ─── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 24px 6px', fontSize: '15px', fontWeight: 600,
      }}>
        <span>9:41 AM</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.5px' }}>5G</span>
          <div style={{
            background: '#34C759', color: '#fff', fontSize: '10px', fontWeight: 700,
            padding: '1px 5px', borderRadius: '4px',
          }}>100</div>
        </div>
      </div>

      {/* ─── Header: MERIDIA + icons ─── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '10px 20px 16px',
      }}>
        <div style={{
          fontFamily: FONTS.brand, fontSize: '28px', fontWeight: 500,
          letterSpacing: '3px', textTransform: 'uppercase' as const,
        }}>
          MERIDIA
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {/* Bell icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={COLORS.text} strokeWidth="1.5">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          {/* Chat icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill={COLORS.text} stroke="none">
            <circle cx="12" cy="12" r="11"/><circle cx="8" cy="12" r="1.2" fill="#fff"/><circle cx="12" cy="12" r="1.2" fill="#fff"/><circle cx="16" cy="12" r="1.2" fill="#fff"/>
          </svg>
        </div>
      </div>

      {/* ─── Search bar ─── */}
      <div style={{
        margin: '0 20px 16px', display: 'flex', alignItems: 'center', gap: '10px',
        padding: '14px 18px', background: COLORS.cardBg, borderRadius: R.cardLg,
        border: `1px solid ${COLORS.border}`,
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={COLORS.textMuted} strokeWidth="1.5">
          <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
        </svg>
        <span style={{ fontSize: '14px', color: COLORS.textMuted }}>
          Search luxury cars, brands (e.g., 'S-Class')...
        </span>
      </div>

      {/* ─── Category pills (wrapping) ─── */}
      <div style={{
        display: 'flex', flexWrap: 'wrap' as const, gap: '8px',
        padding: '0 20px', marginBottom: '20px',
      }}>
        {pills.map(pill => (
          <div
            key={pill.label}
            style={{
              padding: '9px 16px', borderRadius: R.pill,
              background: pill.active ? COLORS.pillActiveBg : COLORS.pillInactiveBg,
              color: pill.active ? COLORS.pillActiveText : COLORS.text,
              fontSize: '13px', fontWeight: 500,
              border: pill.active ? 'none' : `1px solid ${COLORS.border}`,
              cursor: 'pointer',
            }}
          >
            {pill.label}
          </div>
        ))}
      </div>

      {/* ─── Fleet cards (vertical, full width) ─── */}
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {fleetCars.map(car => (
          <div
            key={car.id}
            onClick={() => onCarClick(car.id)}
            style={{
              background: COLORS.cardBg, borderRadius: R.cardLg,
              overflow: 'hidden', boxShadow: COLORS.shadow,
              cursor: 'pointer',
            }}
          >
            {/* Car image */}
            <img
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              style={{ width: '100%', height: '210px', objectFit: 'cover' }}
            />

            {/* Car info */}
            <div style={{ padding: '16px 18px 20px' }}>
              {/* Brand + dot */}
              <div style={{
                fontSize: '12px', color: COLORS.textSecondary,
                textTransform: 'uppercase' as const, letterSpacing: '1.5px',
                fontWeight: 500, marginBottom: '4px',
              }}>
                {car.brand} {car.brand === 'MERCEDES-BENZ' ? '•' : ''}
              </div>

              {/* Model name + rating row */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                marginBottom: '4px',
              }}>
                <div style={{
                  fontFamily: FONTS.body, fontSize: '22px', fontWeight: 700,
                  letterSpacing: '-0.3px', lineHeight: 1.2,
                }}>
                  {car.model}
                </div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  fontSize: '13px', fontWeight: 500, color: COLORS.textSecondary,
                  whiteSpace: 'nowrap' as const, marginLeft: '12px', marginTop: '4px',
                }}>
                  <span style={{ fontWeight: 700, color: COLORS.text }}>{car.rating}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill={COLORS.star} stroke="none">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <span>({car.reviews} reviews)</span>
                </div>
              </div>

              {/* Type • Color */}
              <div style={{ fontSize: '13px', color: COLORS.textSecondary, marginBottom: '2px' }}>
                {car.type} • {car.color}
              </div>

              {/* Specs */}
              <div style={{ fontSize: '13px', color: COLORS.textSecondary, marginBottom: '12px' }}>
                {car.seats} Seats | {car.hp} hp | {car.drive}
              </div>

              {/* Price + Book Now row */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <div>
                  <span style={{ fontSize: '22px', fontWeight: 700 }}>
                    ${car.pricePerDay.toLocaleString()}
                  </span>
                  <span style={{ fontSize: '14px', color: COLORS.textMuted, marginLeft: '4px' }}>
                    / day
                  </span>
                </div>
                <div
                  onClick={(e) => { e.stopPropagation(); onBook(car.id); }}
                  style={{
                    padding: '12px 24px', background: COLORS.black,
                    borderRadius: R.button, color: COLORS.white,
                    fontSize: '13px', fontWeight: 600, letterSpacing: '1px',
                    textTransform: 'uppercase' as const, cursor: 'pointer',
                  }}
                >
                  BOOK NOW
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
