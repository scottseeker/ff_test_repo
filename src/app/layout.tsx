'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useStore } from './store/useStore';
import Sidebar from './components/Sidebar';
import './globals.css'; // Import Tailwind CSS

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { setCurrentStep } = useStore();

  const mainMenuItems = [
    { name: 'Setup SmartBenefits', path: '/', key: 'setup-smartbenefits' },
    { name: 'Dashboard', path: '/dashboard', key: 'dashboard' },
    { name: 'Benefit Q&A', path: '/benefit-qa', key: 'benefit-qa' },
    { name: 'Participant View', path: '/participant-view', key: 'participant-view' },
    { name: 'Documents', path: '/documents', key: 'documents' },
  ];

  const isSetupSmartBenefitsActive = ['/', '/sponsors', '/faqs', '/refine', '/test', '/publish'].includes(pathname);

  const handleMenuClick = (path: string, key: string) => {
    if (key === 'setup-smartbenefits') {
      setCurrentStep('overview');
    }
    router.push(path);
  };

  return (
    <html lang="en">
      <body className="flex" style={{ display: 'flex', minHeight: '100vh' }}>
        <nav
          className="w-48 bg-gray-800 text-white p-4 fixed h-full"
          style={{ width: '12rem', backgroundColor: '#1F2937', color: '#FFFFFF', padding: '1rem', position: 'fixed', height: '100%' }}
        >
          <h2 className="text-xl font-bold mb-4" style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>
            SmartBenefits
          </h2>
          <ul>
            {mainMenuItems.map((item) => (
              <li key={item.key} className="mb-2" style={{ marginBottom: '0.5rem' }}>
                <button
                  onClick={() => handleMenuClick(item.path, item.key)}
                  className={`w-full text-left py-2 px-4 rounded ${
                    pathname === item.path || (item.key === 'setup-smartbenefits' && isSetupSmartBenefitsActive)
                      ? 'bg-blue-600'
                      : 'hover:bg-gray-700'
                  }`}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.25rem',
                    backgroundColor:
                      pathname === item.path || (item.key === 'setup-smartbenefits' && isSetupSmartBenefitsActive)
                        ? '#2563EB'
                        : 'transparent',
                    ':hover': { backgroundColor: '#374151' },
                  }}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex-1 ml-48" style={{ marginLeft: '12rem', flex: 1 }}>
          {isSetupSmartBenefitsActive && (
            <div className="flex" style={{ display: 'flex' }}>
              <Sidebar />
              <main className="flex-1 p-4" style={{ flex: 1, padding: '1rem' }}>
                {children}
              </main>
            </div>
          )}
          {!isSetupSmartBenefitsActive && (
            <main className="p-4" style={{ padding: '1rem' }}>
              {children}
            </main>
          )}
        </div>
      </body>
    </html>
  );
}