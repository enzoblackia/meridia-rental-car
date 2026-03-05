import { COLORS, FONTS } from '../config/theme';

export type Page = 'home' | 'explore' | 'bookings' | 'detail' | 'profile';

interface BottomNavProps {
  current: Page;
  onNavigate: (page: Page) => void;
}

const tabs: { page: Page; label: string; icon: (active: boolean) => JSX.Element }[] = [
  {
    page: 'home', label: 'Home',
    icon: (a) => <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? '#1A1A1A' : 'none'} stroke="#1A1A1A" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  },
  {
    page: 'explore', label: 'Explore',
    icon: (a) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth={a ? '2' : '1.5'}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>,
  },
  {
    page: 'bookings', label: 'Bookings',
    icon: (a) => <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? '#1A1A1A' : 'none'} stroke="#1A1A1A" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  },
  {
    page: 'profile', label: 'Profile',
    icon: (a) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth={a ? '2' : '1.5'}><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>,
  },
];

export const BottomNav = ({ current, onNavigate }: BottomNavProps) => (
  <div style={{
    position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
    display: 'flex', justifyContent: 'space-around', alignItems: 'center',
    padding: '10px 0 22px',
    background: 'rgba(255,255,255,0.95)',
    backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
    borderTop: '1px solid #EFEFEF',
  }}>
    {tabs.map(tab => {
      const active = current === tab.page;
      return (
        <div
          key={tab.page}
          onClick={() => onNavigate(tab.page)}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: '4px', cursor: 'pointer', opacity: active ? 1 : 0.5,
          }}
        >
          {tab.icon(active)}
          <span style={{
            fontSize: '10px', fontWeight: active ? 700 : 500,
            fontFamily: FONTS.body, letterSpacing: '0.3px',
          }}>
            {tab.label}
          </span>
          {active && (
            <div style={{
              width: '4px', height: '4px', borderRadius: '50%',
              background: '#1A1A1A', marginTop: '-2px',
            }} />
          )}
        </div>
      );
    })}
  </div>
);
