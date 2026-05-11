import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-bg-dark">
      <Sidebar />
      <Header />
      <main className="ml-72 p-8 transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
