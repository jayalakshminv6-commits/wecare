import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, ShieldCheck, CalendarRange, Users, HeartHandshake,
  Heart, Baby, Brain, Activity, Sparkles, Stethoscope
} from 'lucide-react';
import { DEPARTMENTS, SEED_DOCTORS } from '../data';

interface HomeProps {
  setActiveTab: (tab: string) => void;
  setSelectedDepartmentId?: (id: string | null) => void;
}

export default function Home({ setActiveTab, setSelectedDepartmentId }: HomeProps) {
  // Helper to map dynamic string icons
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-6 h-6 text-blue-600" />;
      case 'Baby': return <Baby className="w-6 h-6 text-blue-600" />;
      case 'Brain': return <Brain className="w-6 h-6 text-blue-600" />;
      case 'Activity': return <Activity className="w-6 h-6 text-blue-600" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-blue-600" />;
      default: return <Stethoscope className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section - Sleek Interface style */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Column Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-blue-400/30 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block"
              >
                <span className="w-2 h-2 rounded-full bg-white inline-block mr-2 animate-pulse" />
                Modern Healthcare Solution
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
              >
                Advanced Care for Your Loved Ones.
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-blue-100 text-lg opacity-90 leading-relaxed max-w-2xl"
              >
                Combining cutting-edge medical technology with compassionate care to ensure the best health outcomes for our community and secure patients health records vault.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <button
                  onClick={() => setActiveTab('booking')}
                  id="hero-book-btn"
                  className="flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-base font-bold bg-white text-blue-700 hover:bg-blue-50 shadow-lg transition-colors cursor-pointer"
                >
                  <CalendarRange className="w-5 h-5" />
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTab('portal')}
                  id="hero-portal-btn"
                  className="flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-base font-bold bg-transparent border border-white/30 text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Our Secure Portal</span>
                </button>
              </motion.div>
            </div>

            {/* Right Column Illustration Card */}
            <div className="lg:col-span-5 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto max-w-md lg:max-w-none"
              >
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Hospital Reception" 
                  className="rounded-3xl shadow-xl border border-white/10 object-cover w-full aspect-4/3"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay Badge 1 */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-slate-50 flex items-center space-x-3 text-slate-850">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xl font-extrabold text-slate-900">120+</span>
                    <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Specialists</span>
                  </div>
                </div>

                {/* Overlay Badge 2 */}
                <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-lg border border-slate-50 flex items-center space-x-3 text-slate-855">
                  <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center">
                    <HeartHandshake className="w-6 h-6 text-rose-500" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xl font-extrabold text-slate-900">99.8%</span>
                    <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Success Rate</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/10 backdrop-blur-xs transform skew-x-12 translate-x-20 pointer-events-none"></div>
        </div>
      </section>

      {/* Trust & Features Bento */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            A Better Standard of Medical Care
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">
            Our technology-backed clinical workflows guarantee quick turnaround, complete privacy, and elite care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-left">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
              <ShieldCheck className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Secure Patient Records</h3>
            <p className="text-slate-500 leading-relaxed text-sm">
              Access and manage your complete diagnostic reports, drug prescriptions, and medical history instantly through our secure patient portal.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-left">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
              <CalendarRange className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Simplified Scheduling</h3>
            <p className="text-slate-500 leading-relaxed text-sm">
              Filter by specialty, explore active availability hours, and secure real-time doctor appointments in less than 2 minutes.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-left">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
              <HeartHandshake className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Expert Diagnostics</h3>
            <p className="text-slate-500 leading-relaxed text-sm">
              Equipped with high-precision laboratories and award-winning specialist doctors committed to diagnosing and managing complex wellness requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Departments Section Teaser */}
      <section className="bg-slate-50/50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
            <div className="text-left space-y-4">
              <span className="text-sm font-bold text-blue-600 tracking-wider uppercase">Our Clinical Specializations</span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">Elite Medical Departments</h2>
            </div>
            <button 
              onClick={() => setActiveTab('departments')}
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-blue-600 font-bold hover:text-blue-700 cursor-pointer"
            >
              <span>Explore All Departments</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEPARTMENTS.slice(0, 3).map((dept) => (
              <div 
                key={dept.id}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between items-start text-left"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
                    {getIcon(dept.icon)}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{dept.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {dept.description}
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (setSelectedDepartmentId) {
                      setSelectedDepartmentId(dept.id);
                    }
                    setActiveTab('departments');
                  }}
                  className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-bold cursor-pointer"
                >
                  <span>Learn services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Expert Caregivers</span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Meet Our Featured Specialists</h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">
            Our medical board consists of highly skilled physicians with internationally accredited training.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SEED_DOCTORS.slice(0, 4).map((doctor) => (
            <div 
              key={doctor.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-left"
            >
              <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-blue-50 to-slate-100 flex flex-col items-center justify-center p-6 border-b border-slate-100">
                <div className="w-16 h-16 rounded-2xl bg-blue-100/80 flex items-center justify-center text-blue-700 font-extrabold text-xl mb-2 shadow-xs">
                  {doctor.name.split(' ').map((n, i) => i > 0 ? n[0] : '').join('') || 'DR'}
                </div>
                <div className="w-8 h-1 bg-blue-500/30 rounded-full mb-1" />
                <div className="absolute top-4 right-4 bg-blue-50 border border-blue-100/50 px-2.5 py-1 rounded-full text-[10px] font-extrabold text-blue-700 tracking-wider shadow-2xs">
                  <span>{doctor.degree}</span>
                </div>
              </div>
              <div className="p-6">
                <span className="block text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1">
                  {doctor.department}
                </span>
                <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1">{doctor.name}</h3>
                <p className="text-xs text-slate-500 font-semibold mb-4">{doctor.specialty}</p>
                
                <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-medium">Available on:</span>
                  <span className="font-bold text-slate-700">{doctor.availability}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => setActiveTab('booking')}
            id="home-book-consult-btn"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <span>Book a Consultation with Them</span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </section>

      {/* Emergency Call to Action banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden flex flex-col md:flex-row justify-between items-center text-left gap-8 shadow-2xl">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
              Need Direct Medical Assistance?
            </h2>
            <p className="text-blue-100 opacity-90 leading-relaxed">
              Our trauma center and emergency care dispatch operates 24 hours a day, 7 days a week. Connect directly with our emergency response hotline for support.
            </p>
          </div>
          <div className="relative z-10 shrink-0 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a 
              href="tel:18005550199"
              id="emergency-phone-btn"
              className="flex items-center justify-center space-x-2.5 bg-white text-blue-700 font-bold px-8 py-4 rounded-2xl shadow-lg hover:bg-blue-50 transition-colors"
            >
              <span>Call Emergency: 1-800-555-0199</span>
            </a>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/10 backdrop-blur-xs transform skew-x-12 translate-x-20 pointer-events-none"></div>
        </div>
      </section>
    </div>
  );
}
