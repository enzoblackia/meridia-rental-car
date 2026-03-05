import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { ExplorePage } from './components/ExplorePage';
import { BookingPage } from './components/BookingPage';
import { DetailPage } from './components/DetailPage';
import { BottomNav } from './components/BottomNav';
import type { Page } from './components/BottomNav';

export default function App() {
  const [page, setPage] = useState<Page>('home');

  const navigate = (p: Page | string) => {
    setPage(p as Page);
    window.scrollTo(0, 0);
  };

  return (
    <div style={{ maxWidth: '430px', margin: '0 auto', position: 'relative', minHeight: '100vh' }}>
      {page === 'home' && (
        <HomePage
          onNavigate={navigate}
          onCarClick={(id) => navigate('detail')}
        />
      )}
      {page === 'explore' && (
        <ExplorePage
          onCarClick={() => navigate('detail')}
          onBook={() => navigate('bookings')}
        />
      )}
      {page === 'bookings' && (
        <BookingPage onBack={() => navigate('home')} />
      )}
      {page === 'detail' && (
        <DetailPage
          onBack={() => navigate('explore')}
          onBook={() => navigate('bookings')}
        />
      )}
      {page === 'profile' && (
        <div style={{ padding: '60px 20px', textAlign: 'center', color: '#999' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>👤</div>
          <div style={{ fontSize: '16px', fontWeight: 600 }}>Profile</div>
          <div style={{ fontSize: '13px', marginTop: '4px' }}>Coming soon</div>
        </div>
      )}

      {/* Bottom navigation — always visible */}
      <BottomNav current={page} onNavigate={navigate} />
    </div>
  );
}
