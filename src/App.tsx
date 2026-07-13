import React, { useState, useEffect } from 'react';
import { doc, getDocFromServer } from 'firebase/firestore';
import { db } from './firebase';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Departments from './components/Departments';
import Booking from './components/Booking';
import Portal from './components/Portal';
import { Stethoscope, Heart, Mail, Phone, MapPin, Calendar, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isAdmin, setIsAdmin] = useState<boolean>(() => localStorage.getItem('isAdmin') === 'true');
  
  // Tab linkage states
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string | null>(null);
  const [activeBookingDepartment, setActiveBookingDepartment] = useState<string | null>(null);

  // Connection testing requirement from SKILL.md
  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration.");
        }
      }
    }
    testConnection();
  }, []);

  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('isAdmin');
    setActiveTab('home');
  };

  const handleSelectBookingDepartment = (deptName: string) => {
    setActiveBookingDepartment(deptName);
  };

  return (
    <div className="min-h-screen bg-white text-slate-700 flex flex-col font-sans">
      {/* Header & Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isAdmin={isAdmin}
        onAdminLogout={handleAdminLogout}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <Home 
            setActiveTab={setActiveTab} 
            setSelectedDepartmentId={setSelectedDepartmentId}
          />
        )}
        {activeTab === 'about' && (
          <About />
        )}
        {activeTab === 'departments' && (
          <Departments 
            setActiveTab={setActiveTab}
            selectedDepartmentId={selectedDepartmentId}
            setSelectedDepartmentId={setSelectedDepartmentId}
            onSelectBookingDepartment={handleSelectBookingDepartment}
          />
        )}
        {activeTab === 'booking' && (
          <Booking 
            activeBookingDepartment={activeBookingDepartment}
            setActiveBookingDepartment={setActiveBookingDepartment}
            setActiveTab={setActiveTab}
          />
        )}
        {activeTab === 'portal' && (
          <Portal 
            isAdmin={isAdmin}
            setIsAdmin={setIsAdmin}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Footer Section */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Col 1: Brand details */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-white">
                <Stethoscope className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="block text-xl font-bold text-white tracking-tight">WeCare</span>
                <span className="block text-xs font-semibold tracking-wider text-teal-400 uppercase">Hospital</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              WeCare Hospital is a certified multi-specialty medical center dedicated to exceptional diagnostics, specialized healthcare, and fully secure, HIPAA-compliant electronic patient records management.
            </p>
            <div className="flex space-x-2 text-xs text-teal-400 font-bold items-center">
              <ShieldCheck className="w-4 h-4" />
              <span>Durable Cloud Security Vault</span>
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Clinical Divisions</h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => { setSelectedDepartmentId('cardiology'); setActiveTab('departments'); }} className="hover:text-teal-400 cursor-pointer">
                  Cardiology Clinic
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedDepartmentId('pediatrics'); setActiveTab('departments'); }} className="hover:text-teal-400 cursor-pointer">
                  Pediatric Care
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedDepartmentId('neurology'); setActiveTab('departments'); }} className="hover:text-teal-400 cursor-pointer">
                  Neurological Center
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedDepartmentId('orthopedics'); setActiveTab('departments'); }} className="hover:text-teal-400 cursor-pointer">
                  Orthopedic Joint Center
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedDepartmentId('dermatology'); setActiveTab('departments'); }} className="hover:text-teal-400 cursor-pointer">
                  Dermatology Clinic
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedDepartmentId('general-medicine'); setActiveTab('departments'); }} className="hover:text-teal-400 cursor-pointer">
                  General Medicine
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Operating Hours */}
          <div className="space-y-4 text-xs">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Operational Hours</h3>
            <div className="space-y-3 text-slate-400">
              <div>
                <span className="block font-bold text-slate-200">Emergency & Trauma Center</span>
                <span className="text-teal-400 font-semibold uppercase tracking-wider">Open 24 Hours / 7 Days</span>
              </div>
              <div>
                <span className="block font-bold text-slate-200">Outpatient & Specialists</span>
                <span>Monday – Saturday: 8:00 AM – 6:00 PM</span>
              </div>
              <div>
                <span className="block font-bold text-slate-200">Clinical Pathology Labs</span>
                <span>Monday – Saturday: 7:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>

          {/* Col 4: Contact info */}
          <div className="space-y-4 text-xs text-slate-400">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Emergency Dispatch</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>123 Health Ave, Medical District, Suite 500, California</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href="mailto:info@wecarehospital.com" className="hover:text-teal-400">info@wecarehospital.com</a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a href="tel:18005550199" className="hover:text-teal-400 font-bold">+1 (800) 555-0199</a>
              </div>
            </div>
          </div>
        </div>

        {/* Outer bottom footer line */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center flex flex-col sm:flex-row justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 WeCare Hospital Inc. All Rights Reserved. End-to-end cloud persistence active.</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-400">Patient Rights</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-400">HIPAA Guidelines</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
