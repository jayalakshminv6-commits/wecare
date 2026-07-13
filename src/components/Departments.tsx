import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Heart, Baby, Brain, Activity, Sparkles, Stethoscope,
  ArrowRight, CheckCircle2, ChevronRight, Sparkle, Star, CalendarRange
} from 'lucide-react';
import { DEPARTMENTS, SEED_DOCTORS } from '../data';
import { Department } from '../types';

interface DepartmentsProps {
  setActiveTab: (tab: string) => void;
  selectedDepartmentId: string | null;
  setSelectedDepartmentId: (id: string | null) => void;
  onSelectBookingDepartment: (deptName: string) => void;
}

export default function Departments({
  setActiveTab,
  selectedDepartmentId,
  setSelectedDepartmentId,
  onSelectBookingDepartment
}: DepartmentsProps) {
  const [activeDept, setActiveDept] = useState<Department | null>(null);

  // Synchronize internal state with external prop (useful for direct deep links from Home)
  useEffect(() => {
    if (selectedDepartmentId) {
      const found = DEPARTMENTS.find(d => d.id === selectedDepartmentId);
      if (found) {
        setActiveDept(found);
        return;
      }
    }
    // Default to the first department if nothing is selected yet
    if (DEPARTMENTS.length > 0) {
      setActiveDept(DEPARTMENTS[0]);
    }
  }, [selectedDepartmentId]);

  const handleDeptClick = (dept: Department) => {
    setSelectedDepartmentId(dept.id);
    setActiveDept(dept);
  };

  // Filter doctors that belong to the active department
  const filteredDoctors = SEED_DOCTORS.filter(
    doc => doc.department.toLowerCase() === (activeDept?.name.toLowerCase() || '')
  );

  const getIcon = (iconName: string, className = "w-6 h-6 text-blue-600") => {
    switch (iconName) {
      case 'Heart': return <Heart className={className} />;
      case 'Baby': return <Baby className={className} />;
      case 'Brain': return <Brain className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      default: return <Stethoscope className={className} />;
    }
  };

  return (
    <div className="py-12 pb-20 text-left max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
        <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Departmental Directory</span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Our Clinical Specializations</h1>
        <p className="text-slate-500 font-medium">
          Discover our specialized centers of medical research, diagnostics, and patient rehabilitative therapies.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left list of Departments */}
        <div className="lg:col-span-4 space-y-3">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-2 mb-2">Select Specialization</p>
          {DEPARTMENTS.map((dept) => {
            const isSelected = activeDept?.id === dept.id;
            return (
              <button
                key={dept.id}
                id={`dept-tab-${dept.id}`}
                onClick={() => handleDeptClick(dept)}
                className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100'
                    : 'bg-white text-slate-700 border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-blue-5/50 text-blue-600'
                  }`}>
                    {getIcon(dept.icon, `w-5 h-5 ${isSelected ? 'text-white' : 'text-blue-600'}`)}
                  </div>
                  <div>
                    <span className="block font-bold text-sm leading-tight">{dept.name}</span>
                    <span className={`block text-xs mt-0.5 max-w-[200px] truncate ${
                      isSelected ? 'text-blue-50' : 'text-slate-400 font-medium'
                    }`}>
                      {dept.description}
                    </span>
                  </div>
                </div>
                <ChevronRight className={`w-5 h-5 opacity-70 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
              </button>
            );
          })}
        </div>

        {/* Right deep department review */}
        {activeDept && (
          <div className="lg:col-span-8 space-y-8 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-100">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                  {getIcon(activeDept.icon, "w-7 h-7 text-blue-600")}
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">{activeDept.name} Department</h2>
                  <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mt-0.5">WeCare Specialized Division</p>
                </div>
              </div>
              <button
                onClick={() => {
                  onSelectBookingDepartment(activeDept.name);
                  setActiveTab('booking');
                }}
                id={`dept-book-btn-${activeDept.id}`}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-md shadow-blue-100 transition-colors cursor-pointer"
              >
                <CalendarRange className="w-4 h-4" />
                <span>Book Doctor</span>
              </button>
            </div>

            {/* Detailed Description */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Departmental Overview</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{activeDept.longDescription}</p>
            </div>

            {/* Services Bullet list */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Primary Services & Clinical Programs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeDept.services.map((service, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-slate-50/50 p-4 rounded-xl border border-slate-100/50">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-slate-600 leading-tight">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Specialists */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Our {activeDept.name} Specialists</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredDoctors.length > 0 ? (
                  filteredDoctors.map((doc) => (
                    <div key={doc.id} className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-blue-100 transition-shadow">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100/50 flex flex-col items-center justify-center font-extrabold text-blue-700 text-sm shrink-0 shadow-2xs">
                        <span>{doc.name.split(' ').map((n, i) => i > 0 ? n[0] : '').join('') || 'DR'}</span>
                      </div>
                      <div className="text-left flex-1">
                        <span className="block font-bold text-slate-900 text-sm">{doc.name}</span>
                        <span className="block text-xs text-slate-400 font-semibold mb-1.5">{doc.specialty}</span>
                        <div className="flex items-center space-x-2 text-xs">
                          <span className="text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-100/50 text-[10px]">{doc.degree}</span>
                          <span className="text-slate-300">|</span>
                          <span className="text-slate-500 font-medium">Days: {doc.availability}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">Roster update in progress. Please check back soon.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
