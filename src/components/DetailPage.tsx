import { COLORS, FONTS, R } from '../config/theme';
import { IMG } from '../config/images';

interface DetailPageProps {
  onBack: () => void;
  onBook: () => void;
}

export const DetailPage = ({ onBack, onBook }: DetailPageProps) => {
  const specs = [
    { icon: '🔧', value: '6.0L W12', label: 'TSI Engine' },
    { icon: '⚡', value: '650 HP', label: 'Power' },
    { icon: '⏱', value: '0-60 mph:', label: '3.5s' },
    { icon: '🏎', value: '208 mph', label: 'Top Speed' },
  ];

  const features = [
    { icon: '⚙️', text: 'Mulliner Specification' },
    { icon: '🔊', text: 'Naim Audio System' },
    { icon: '💺', text: 'Ventilated Massage Seats' },
    { icon: '📱', text: 'Rotating Display' },
    { icon: '☀️', text: 'Panoramic Sunroof' },
    { icon: '🛞', text: 'All-Wheel Drive' },
  ];

  return (
    <div style={{ background: COLORS.bg, minHeight: '100vh', paddingBottom: '30px' }}>
      {/* Status bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 24px 6px', fontSize: '15px', fontWeight: 600,
      }}>
        <span>10:09</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <svg width="16" height="12" viewBox="0 0 16 12"><rect x="0" y="6" width="3" height="6" rx="1" fill="#1A1A1A"/><rect x="4.5" y="4" width="3" height="8" rx="1" fill="#1A1A1A"/><rect x="9" y="1.5" width="3" height="10.5" rx="1" fill="#1A1A1A"/><rect x="13" y="0" width="3" height="12" rx="1" fill="#1A1A1A"/></svg>
          <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 3C10.7 3 13.1 4.2 14.7 6.1L16 4.8C14 2.5 11.2 1 8 1S2 2.5 0 4.8L1.3 6.1C2.9 4.2 5.3 3 8 3Z" fill="#1A1A1A"/><path d="M8 7C9.6 7 11 7.7 12 8.8L13.3 7.5C11.9 6 10 5 8 5S4.1 6 2.7 7.5L4 8.8C5 7.7 6.4 7 8 7Z" fill="#1A1A1A"/><circle cx="8" cy="11" r="1.5" fill="#1A1A1A"/></svg>
          <svg width="24" height="12" viewBox="0 0 24 12"><rect x="0" y="1" width="20" height="10" rx="2" stroke="#1A1A1A" strokeWidth="1.2" fill="none"/><rect x="21" y="4" width="2" height="4" rx="1" fill="#1A1A1A"/><rect x="1.5" y="2.5" width="17" height="7" rx="1" fill="#1A1A1A"/></svg>
        </div>
      </div>

      {/* Header: hamburger + MERIDIA + search + heart */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '8px 20px 12px',
      }}>
        <div onClick={onBack} style={{ cursor: 'pointer' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={COLORS.text} strokeWidth="1.8">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </div>
        <div style={{
          fontFamily: FONTS.brand, fontSize: '20px', fontWeight: 500,
          letterSpacing: '3px', textTransform: 'uppercase' as const,
        }}>MERIDIA</div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={COLORS.text} strokeWidth="1.5">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={COLORS.text} strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
      </div>

      {/* Hero image with 2024 badge */}
      <div style={{ position: 'relative', margin: '0 16px 20px', borderRadius: R.cardLg, overflow: 'hidden' }}>
        <img
          src={IMG.bentleyContinentalShowroom}
          alt="Bentley Continental GT"
          style={{ width: '100%', height: '240px', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', bottom: '14px', left: '14px',
          background: 'rgba(0,0,0,0.6)', color: '#fff',
          padding: '4px 12px', borderRadius: '8px',
          fontSize: '13px', fontWeight: 700, backdropFilter: 'blur(4px)',
        }}>
          2024
        </div>
      </div>

      {/* Car name & subtitle */}
      <div style={{ padding: '0 20px', marginBottom: '20px' }}>
        <h1 style={{
          fontFamily: FONTS.brand, fontSize: '30px', fontWeight: 600,
          lineHeight: 1.2, marginBottom: '6px',
        }}>
          Bentley Continental GT
        </h1>
        <p style={{ fontSize: '14px', color: COLORS.textSecondary }}>
          W12 Mulliner Edition | Luxury Grand Tourer
        </p>
      </div>

      {/* VEHICLE DETAILS */}
      <div style={{ padding: '0 20px', marginBottom: '24px' }}>
        <div style={{
          fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px',
          textTransform: 'uppercase' as const, marginBottom: '14px',
          color: COLORS.textSecondary,
        }}>
          VEHICLE DETAILS
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {specs.map(spec => (
            <div key={spec.value} style={{
              background: COLORS.cardBg, borderRadius: R.card,
              padding: '14px 8px', textAlign: 'center',
              boxShadow: '0 1px 6px rgba(0,0,0,0.04)',
              border: `1px solid ${COLORS.borderLight}`,
            }}>
              <div style={{ fontSize: '16px', marginBottom: '6px' }}>{spec.icon}</div>
              <div style={{ fontSize: '13px', fontWeight: 700, lineHeight: 1.3 }}>{spec.value}</div>
              <div style={{ fontSize: '10px', color: COLORS.textMuted, marginTop: '2px' }}>{spec.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* KEY FEATURES */}
      <div style={{ padding: '0 20px', marginBottom: '28px' }}>
        <div style={{
          fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px',
          textTransform: 'uppercase' as const, marginBottom: '14px',
          color: COLORS.textSecondary,
        }}>
          KEY FEATURES
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {features.map(feat => (
            <div key={feat.text} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              fontSize: '13px', fontWeight: 500,
            }}>
              <span style={{ fontSize: '16px' }}>{feat.icon}</span>
              <span>{feat.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: COLORS.border, margin: '0 20px 24px' }} />

      {/* Price */}
      <div style={{ textAlign: 'center', marginBottom: '18px', padding: '0 20px' }}>
        <div>
          <span style={{ fontFamily: FONTS.brand, fontSize: '36px', fontWeight: 600 }}>$1,250</span>
          <span style={{ fontSize: '16px', color: COLORS.textSecondary, marginLeft: '6px' }}>per day</span>
        </div>
        <div style={{ fontSize: '12px', color: COLORS.textMuted, marginTop: '4px' }}>
          Excl. taxes & insurance
        </div>
      </div>

      {/* BOOK THIS VEHICLE button */}
      <div style={{ padding: '0 20px' }}>
        <div
          onClick={onBook}
          style={{
            width: '100%', padding: '18px', background: COLORS.black,
            borderRadius: R.buttonLg, textAlign: 'center', color: '#fff',
            fontSize: '14px', fontWeight: 700, letterSpacing: '1.5px',
            textTransform: 'uppercase' as const, cursor: 'pointer',
          }}
        >
          BOOK THIS VEHICLE
        </div>
      </div>
    </div>
  );
};
