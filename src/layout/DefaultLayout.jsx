import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function DefaultLayout() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-amber-50">
      <NavBar />

      <main className="flex-grow text-center p-6">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
