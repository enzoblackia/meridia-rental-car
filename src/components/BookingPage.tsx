import { COLORS, FONTS, R } from '../config/theme';
import { IMG } from '../config/images';
import { useState } from 'react';

interface BookingPageProps {
  onBack: () => void;
}

export const BookingPage = ({ onBack }: BookingPageProps) => {
  const [chauffeur, setChauffeur] = useState(true);
  const [meetGreet, setMeetGreet] = useState(false);
  const [insurance, setInsurance] = useState(true);

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const calendarRows = [
    [null, null, null, null, null, null, null],
    [null, 6, 7, 8, 9, 10, 11],
    [12, 13, 14, 15, 16, 17, 18],
    [19, 20, 21, 22, 23, 24, 25],
    [26, 27, 28, 29, 30, 31, null],
  ];
  const pickup = 14;
  const dropoff = 17;

  return (
    <div style={{ background: COLORS.cardBg, minHeight: '100vh', paddingBottom: '30px' }}>
      {/* Status bar */}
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

      {/* Header: M + MERIDIA + Profile */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '8px 20px 14px',
      }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '50%', background: '#F0F0F0',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '14px', fontWeight: 700,
        }}>M</div>
        <div style={{
          fontFamily: FONTS.brand, fontSize: '18px', fontWeight: 500,
          letterSpacing: '3px', textTransform: 'uppercase' as const,
        }}>MERIDIA</div>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={COLORS.text} strokeWidth="1.5">
          <circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/>
        </svg>
      </div>

      {/* Back + Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '4px 20px 18px' }}>
        <div onClick={onBack} style={{ cursor: 'pointer', fontSize: '20px' }}>←</div>
        <h1 style={{ fontSize: '20px', fontWeight: 700 }}>Complete Your Booking</h1>
      </div>

      {/* Car summary */}
      <div style={{
        margin: '0 20px 20px', display: 'flex', gap: '14px',
        padding: '12px 14px', background: '#F8F8F8', borderRadius: R.card, alignItems: 'center',
      }}>
        <img src={IMG.mercedesSClass} alt="Mercedes-Benz S-Class"
          style={{ width: '80px', height: '55px', objectFit: 'cover', borderRadius: '10px' }} />
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700 }}>Mercedes-Benz S-Class</div>
          <div style={{ fontSize: '12px', color: COLORS.textSecondary, marginTop: '2px' }}>BLACK | 2023 | 4 SEATS</div>
        </div>
      </div>

      {/* BOOKING DETAILS */}
      <div style={{ padding: '0 20px' }}>
        <SectionLabel>BOOKING DETAILS</SectionLabel>
        <FormField label="Pickup Location" iconRight="📍">Mayfair, London, W1K 1DA</FormField>
        <FormField label="Pickup Date & Time" iconRight="📅">Date: OCT 14, 2023 &nbsp;|&nbsp; Time: 09:00 AM</FormField>
        <FormField label="Drop-off Date & Time" iconRight={null}>OCT 17, 2023 &nbsp;|&nbsp; 06:00 PM</FormField>
      </div>

      {/* SELECT DATES */}
      <div style={{ padding: '18px 20px 0' }}>
        <SectionLabel>SELECT DATES</SectionLabel>
        <div style={{ textAlign: 'center', fontWeight: 600, fontSize: '15px', marginBottom: '12px' }}>October 2023</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '6px' }}>
          {daysOfWeek.map((d, i) => (
            <div key={`h-${i}`} style={{ textAlign: 'center', fontSize: '13px', fontWeight: 600, color: COLORS.textMuted, padding: '4px' }}>{d}</div>
          ))}
        </div>
        {calendarRows.map((row, ri) => (
          <div key={ri} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
            {row.map((day, ci) => {
              if (!day) return <div key={`${ri}-${ci}`} />;
              const isP = day === pickup;
              const isD = day === dropoff;
              const isR = day > pickup && day < dropoff;
              const isHL = isP || isD || isR;
              return (
                <div key={day} style={{
                  textAlign: 'center', padding: '10px 4px', fontSize: '14px',
                  fontWeight: isHL ? 700 : 400,
                  background: isP || isD ? COLORS.black : isR ? '#E8E8E8' : 'transparent',
                  color: isP || isD ? '#fff' : COLORS.text,
                  borderRadius: isP ? '10px 0 0 10px' : isD ? '0 10px 10px 0' : '0',
                }}>
                  {day}
                  {isP && <div style={{ fontSize: '7px', textTransform: 'uppercase' as const, letterSpacing: '0.5px', marginTop: '1px', color: '#fff' }}>PICKUP</div>}
                  {isD && <div style={{ fontSize: '7px', textTransform: 'uppercase' as const, letterSpacing: '0.5px', marginTop: '1px', color: '#fff' }}>DROP-OFF</div>}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* EXTRAS */}
      <div style={{ padding: '24px 20px 0' }}>
        <SectionLabel>EXTRAS</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <ExtraRow label="Chauffeur Service" price="+£150/day" on={chauffeur} toggle={() => setChauffeur(!chauffeur)} />
          <ExtraRow label="Airport Meet & Greet" price="+£80" on={meetGreet} toggle={() => setMeetGreet(!meetGreet)} />
          <ExtraRow label="Full Insurance" price="+£95" on={insurance} toggle={() => setInsurance(!insurance)} />
        </div>
      </div>

      {/* ORDER SUMMARY */}
      <div style={{
        margin: '24px 20px', padding: '18px', background: '#F8F8F8',
        borderRadius: R.card, border: `1px solid ${COLORS.border}`,
      }}>
        <SectionLabel>ORDER SUMMARY</SectionLabel>
        <SummaryRow left="Mercedes S-Class (£495 x 3)" right="- £1,485" />
        <SummaryRow left="Chauffeur (3 days)" right="- £450" />
        <SummaryRow left="Total Extras" right="- £280" />
        <div style={{ height: '1px', background: COLORS.border, margin: '10px 0' }} />
        <SummaryRow left="Subtotal" right="- £2,215" />
        <SummaryRow left="VAT (20%)" right="- £443" />
        <div style={{ height: '1px', background: COLORS.border, margin: '10px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', fontWeight: 700 }}>
          <span>TOTAL Amount</span><span>- £2,658.00</span>
        </div>
      </div>

      {/* Confirm Booking */}
      <div style={{ padding: '0 20px 20px' }}>
        <div style={{
          width: '100%', padding: '16px', background: COLORS.black,
          borderRadius: R.buttonLg, textAlign: 'center', color: '#fff',
          fontSize: '15px', fontWeight: 600, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        }}>
          Confirm Booking
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase' as const, marginBottom: '14px' }}>
    {children}
  </div>
);

const FormField = ({ label, iconRight, children }: { label: string; iconRight: string | null; children: React.ReactNode }) => (
  <div style={{ marginBottom: '14px', padding: '12px 16px', borderRadius: R.card, border: `1px solid ${COLORS.border}`, position: 'relative' }}>
    <div style={{ position: 'absolute', top: '-8px', left: '12px', background: COLORS.cardBg, padding: '0 6px', fontSize: '11px', fontWeight: 600, color: COLORS.text }}>{label}</div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: COLORS.text, paddingTop: '2px' }}>
      <span>{children}</span>
      {iconRight && <span style={{ fontSize: '16px' }}>{iconRight}</span>}
    </div>
  </div>
);

const ExtraRow = ({ label, price, on, toggle }: { label: string; price: string; on: boolean; toggle: () => void }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div onClick={toggle} style={{
        width: '48px', height: '28px', borderRadius: '14px', background: on ? COLORS.toggleOn : COLORS.toggleOff,
        padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center',
      }}>
        <div style={{
          width: '24px', height: '24px', borderRadius: '50%', background: '#fff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          transform: on ? 'translateX(20px)' : 'translateX(0)', transition: 'transform 0.2s',
        }} />
      </div>
      <span style={{ fontSize: '14px', fontWeight: 500 }}>{label}</span>
    </div>
    <span style={{ fontSize: '14px', fontWeight: 600 }}>{price}</span>
  </div>
);

const SummaryRow = ({ left, right }: { left: string; right: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: COLORS.text, marginBottom: '6px' }}>
    <span>{left}</span><span style={{ fontWeight: 500 }}>{right}</span>
  </div>
);
