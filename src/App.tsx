import { useState } from 'react';
import './App.css';
import { syndicateData, departmentData } from './data/staff';
import StaffCard from './components/StaffCard';
import { ShieldCheck, Users } from 'lucide-react';

function App() {
  const [activePage, setActivePage] = useState<'management' | 'departments'>('management');

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">THE SYNDICATE</h1>
        <p className="subtitle">ค่ายพี่กลับบ้านสานฝันน้อง ครั้งที่ 20</p>
        
        <nav className="nav-tabs">
          <button 
            className={`nav-link ${activePage === 'management' ? 'active' : ''}`}
            onClick={() => setActivePage('management')}
          >
            <ShieldCheck size={18} />
            <span>ฝ่ายบริหาร</span>
          </button>
          <button 
            className={`nav-link ${activePage === 'departments' ? 'active' : ''}`}
            onClick={() => setActivePage('departments')}
          >
            <Users size={18} />
            <span>หัวหน้าแต่ละฝ่าย</span>
          </button>
        </nav>
      </header>

      <main className="main-content">
        {activePage === 'management' ? (
          <section className="page-section animate-fade-in">
            {syndicateData.map((tier) => (
              <div key={tier.id} className={`tier-group ${tier.id}`}>
                <h3 className="tier-title">{tier.title}</h3>
                <div className="staff-grid">
                  {tier.members.map((member, index) => (
                    <StaffCard 
                      key={`${tier.id}-${index}`} 
                      member={member} 
                      isProminent={tier.id === 'tier-1' || tier.id === 'tier-2'}
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>
        ) : (
          <section className="page-section animate-fade-in">
            <h3 className="tier-title">รายชื่อหัวหน้าแต่ละฝ่าย (Department Heads)</h3>
            <div className="staff-grid">
              {departmentData.map((member, index) => (
                <StaffCard key={`dept-${index}`} member={member} />
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>© 2026 ค่ายพี่กลับบ้านสานฝันน้อง #20</p>
      </footer>
    </div>
  );
}

export default App;
