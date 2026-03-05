import { COLORS, FONTS, R } from '../config/theme';
import { IMG } from '../config/images';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onCarClick: (carId: string) => void;
}

export const HomePage = ({ onNavigate, onCarClick }: HomePageProps) => {
  const categories = [
    { icon: '🏎', label: 'Sports', active: true },
    { icon: '🚙', label: 'SUVs', active: false },
    { icon: '🚗', label: 'Sedans', active: false },
    { icon: '⚡', label: 'Electric', active: false },
    { icon: '🏷', label: 'Exotic', active: false },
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
          <svg width="16" height="12" viewBox="0 0 16 12"><rect x="0" y="6" width="3" height="6" rx="1" fill="#1A1A1A"/><rect x="4.5" y="4" width="3" height="8" rx="1" fill="#1A1A1A"/><rect x="9" y="1.5" width="3" height="10.5" rx="1" fill="#1A1A1A"/><rect x="13" y="0" width="3" height="12" rx="1" fill="#1A1A1A"/></svg>
          <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 3C10.7 3 13.1 4.2 14.7 6.1L16 4.8C14 2.5 11.2 1 8 1S2 2.5 0 4.8L1.3 6.1C2.9 4.2 5.3 3 8 3Z" fill="#1A1A1A"/><path d="M8 7C9.6 7 11 7.7 12 8.8L13.3 7.5C11.9 6 10 5 8 5S4.1 6 2.7 7.5L4 8.8C5 7.7 6.4 7 8 7Z" fill="#1A1A1A"/><circle cx="8" cy="11" r="1.5" fill="#1A1A1A"/></svg>
          <svg width="24" height="12" viewBox="0 0 24 12"><rect x="0" y="1" width="20" height="10" rx="2" stroke="#1A1A1A" strokeWidth="1.2" fill="none"/><rect x="21" y="4" width="2" height="4" rx="1" fill="#1A1A1A"/><rect x="1.5" y="2.5" width="15" height="7" rx="1" fill="#1A1A1A"/></svg>
        </div>
      </div>

      {/* ─── Header: MERIDIA centered ─── */}
      <div style={{
        textAlign: 'center', padding: '10px 24px 18px',
        fontFamily: FONTS.brand, fontSize: '24px', fontWeight: 500,
        letterSpacing: '4px', textTransform: 'uppercase' as const,
      }}>
        MERIDIA
      </div>

      {/* ─── Hero card ─── */}
      <div style={{
        margin: '0 16px 16px', borderRadius: R.cardLg, overflow: 'hidden',
        background: COLORS.cardBg, boxShadow: COLORS.shadow,
      }}>
        {/* Hero top: text + image */}
        <div style={{ position: 'relative', padding: '24px 20px 0', background: '#F0F0F0' }}>
          <div style={{
            fontFamily: FONTS.body, fontSize: '13px', fontWeight: 700,
            letterSpacing: '2px', textTransform: 'uppercase' as const,
            marginBottom: '4px',
          }}>
            MERIDIA
          </div>
          <div style={{
            fontFamily: FONTS.brand, fontSize: '32px', fontWeight: 600,
            lineHeight: 1.15, marginBottom: '16px', fontStyle: 'italic',
          }}>
            Experience<br />Excellence.
          </div>
          {/* Car image in hero */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img
              src={IMG.porsche911Hero}
              alt="Porsche 911 Carrera S"
              style={{
                width: '100%', maxWidth: '340px', height: 'auto',
                objectFit: 'contain',
              }}
            />
          </div>
        </div>
        {/* Hero bottom: car info */}
        <div style={{ padding: '14px 20px 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ fontSize: '12px', color: COLORS.textMuted, marginBottom: '2px' }}>
                Photo&nbsp;&nbsp;(2024 model)
              </div>
              <div style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.3px' }}>
                Porsche 911 Carrera S
              </div>
            </div>
            <div style={{ textAlign: 'right' as const }}>
              <span style={{ fontSize: '20px', fontWeight: 700 }}>$349</span>
              <span style={{ fontSize: '13px', color: COLORS.textMuted, marginLeft: '2px' }}>/ day</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Location / Date / Driver bar ─── */}
      <div style={{
        margin: '0 16px 18px', display: 'flex', alignItems: 'center',
        padding: '12px 16px', background: COLORS.cardBg, borderRadius: R.cardLg,
        boxShadow: COLORS.shadow, gap: '0',
        fontSize: '12px', color: COLORS.text,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="1.5">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span style={{ fontWeight: 500 }}>Zurich Airport (ZRH)</span>
        </div>
        <div style={{ width: '1px', height: '20px', background: COLORS.border, margin: '0 10px' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span style={{ fontWeight: 500 }}>Oct 12 – Oct 14</span>
        </div>
        <div style={{ width: '1px', height: '20px', background: COLORS.border, margin: '0 10px' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="1.5">
            <circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/>
          </svg>
          <span style={{ fontWeight: 500 }}>1 Driver</span>
        </div>
      </div>

      {/* ─── Category pills ─── */}
      <div style={{
        display: 'flex', gap: '8px', padding: '0 16px', marginBottom: '22px',
        overflowX: 'auto', scrollbarWidth: 'none' as const,
      }}>
        {categories.map(cat => (
          <div
            key={cat.label}
            style={{
              flexShrink: 0, display: 'flex', alignItems: 'center', gap: '6px',
              padding: '10px 18px', borderRadius: R.pill,
              background: cat.active ? COLORS.pillActiveBg : COLORS.pillInactiveBg,
              color: cat.active ? COLORS.pillActiveText : COLORS.text,
              fontSize: '13px', fontWeight: 500,
              border: cat.active ? 'none' : `1px solid ${COLORS.border}`,
              cursor: 'pointer',
            }}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </div>
        ))}
      </div>

      {/* ─── Featured Fleet header ─── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 16px', marginBottom: '14px',
      }}>
        <h2 style={{ fontFamily: FONTS.brand, fontSize: '22px', fontWeight: 600, fontStyle: 'italic' }}>
          Featured Fleet
        </h2>
        <span
          onClick={() => onNavigate('explore')}
          style={{ fontSize: '13px', color: COLORS.textMuted, cursor: 'pointer', fontWeight: 500 }}
        >
          View All
        </span>
      </div>

      {/* ─── Featured fleet cards (2 side by side) ─── */}
      <div style={{ display: 'flex', gap: '12px', padding: '0 16px' }}>
        {/* Card 1: Range Rover Sport */}
        <div
          onClick={() => onCarClick('range-rover')}
          style={{
            flex: 1, background: COLORS.cardBg, borderRadius: R.card,
            overflow: 'hidden', boxShadow: COLORS.shadow, cursor: 'pointer',
          }}
        >
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', top: '10px', left: '10px',
              background: COLORS.star, color: COLORS.black,
              padding: '2px 8px', borderRadius: '6px',
              fontSize: '12px', fontWeight: 700,
            }}>
              1.
            </div>
            <img
              src={IMG.rangeRoverSport}
              alt="Range Rover Sport"
              style={{ width: '100%', height: '120px', objectFit: 'cover', background: '#F0F0F0' }}
            />
          </div>
          <div style={{ padding: '12px 12px 14px' }}>
            <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '4px' }}>
              Range Rover Sport
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>$299/day</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill={COLORS.star} stroke="none">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span style={{ fontSize: '12px', fontWeight: 600 }}>4.9</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Tesla Model S Plaid */}
        <div
          onClick={() => onCarClick('tesla-model-s')}
          style={{
            flex: 1, background: COLORS.cardBg, borderRadius: R.card,
            overflow: 'hidden', boxShadow: COLORS.shadow, cursor: 'pointer',
          }}
        >
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', top: '10px', left: '10px',
              background: COLORS.star, color: COLORS.black,
              padding: '2px 8px', borderRadius: '6px',
              fontSize: '12px', fontWeight: 700,
            }}>
              2.
            </div>
            <img
              src={IMG.teslaModelSPlaid}
              alt="Tesla Model S Plaid"
              style={{ width: '100%', height: '120px', objectFit: 'cover', background: '#F0F0F0' }}
            />
          </div>
          <div style={{ padding: '12px 12px 14px' }}>
            <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '4px' }}>
              Tesla Model S Plaid
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>$310/day</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill={COLORS.star} stroke="none">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span style={{ fontSize: '12px', fontWeight: 600 }}>4.8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
