import React from 'react';
import { motion } from 'motion/react';
import { Stethoscope, User, LogOut, LogIn } from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
  onAdminLogout: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  isAdmin,
  onAdminLogout
}: NavbarProps) {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'departments', label: 'Departments' },
    { id: 'booking', label: 'Book Appointment' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button 
            onClick={() => setActiveTab('home')} 
            className="flex items-center space-x-3 group cursor-pointer"
            id="nav-logo-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white transition-transform group-hover:scale-105 shadow-md shadow-blue-100">
              <Stethoscope className="w-5.5 h-5.5" />
            </div>
            <div className="text-left">
              <span className="block text-xl font-bold tracking-tight text-slate-900">WeCare<span className="text-blue-600">Hospital</span></span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-link-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Admin Portal CTA */}
          <div className="flex items-center space-x-4">
            {isAdmin ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setActiveTab('portal')}
                  id="nav-portal-profile"
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-bold border border-blue-100 bg-blue-50/50 hover:bg-blue-50 text-blue-700 transition-colors cursor-pointer ${
                    activeTab === 'portal' ? 'bg-blue-100 border-blue-200 text-blue-800' : ''
                  }`}
                >
                  <User className="w-4 h-4 text-blue-600" />
                  <span className="max-w-[150px] truncate">
                    Jayalakshmi (Admin)
                  </span>
                </button>
                <button
                  onClick={onAdminLogout}
                  id="nav-logout-btn"
                  title="Lock Admin Session"
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setActiveTab('portal');
                }}
                id="nav-login-btn"
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer shadow-lg shadow-blue-100 ${
                  activeTab === 'portal'
                    ? 'text-white bg-blue-700'
                    : 'text-white bg-blue-600 hover:bg-blue-700'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>Admin Portal</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
