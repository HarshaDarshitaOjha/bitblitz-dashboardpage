import React from 'react';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
export function App() {
  return <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 text-gray-900 font-sans" style={{
    backgroundImage: 'url(https://cdn.magicpatterns.com/uploads/7haj9pUhHtycp8pHBGagNu/bg-gradient.jpg.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  }}>
      <AnalyticsDashboard />
    </div>;
}