import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, Lock, LogIn, LogOut, Search, Filter, Calendar, 
  Clock, Trash2, CheckCircle2, XCircle, AlertCircle, RefreshCw, User, Phone, Mail, Activity, Sparkles
} from 'lucide-react';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Appointment } from '../types';

interface PortalProps {
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  setActiveTab: (tab: string) => void;
}

export default function Portal({
  isAdmin,
  setIsAdmin,
  setActiveTab
}: PortalProps) {
  // Login fields
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // Appointments data
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [appointmentsLoading, setAppointmentsLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Secure Local Auth Check
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Simulate small timing verification
    setTimeout(() => {
      if (username.trim() === 'jayalakshmi' && password === 'jay270705') {
        setIsAdmin(true);
        localStorage.setItem('isAdmin', 'true');
      } else {
        setError('Invalid admin credentials. Access Denied.');
      }
      setLoading(false);
    }, 600);
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('isAdmin');
    setUsername('');
    setPassword('');
  };

  // Fetch appointments from Firestore
  const fetchAppointments = async () => {
    setAppointmentsLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'appointments'));
      const list: Appointment[] = [];
      querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        list.push({
          id: docSnap.id,
          patientId: data.patientId || '',
          patientName: data.patientName || 'Anonymous',
          patientEmail: data.patientEmail || '',
          patientPhone: data.patientPhone || '',
          doctorId: data.doctorId || '',
          doctorName: data.doctorName || 'General Practitioner',
          department: data.department || 'General Medicine',
          date: data.date || '',
          time: data.time || '',
          status: data.status || 'scheduled',
          notes: data.notes || ''
        });
      });
      // Sort newest dates first
      list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setAppointments(list);
    } catch (err) {
      console.error('Failed to load appointments:', err);
    } finally {
      setAppointmentsLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchAppointments();
    }
  }, [isAdmin]);

  // Update appointment status (confirm/cancel)
  const handleUpdateStatus = async (appointmentId: string, newStatus: 'scheduled' | 'confirmed' | 'cancelled') => {
    setActionLoading(appointmentId);
    try {
      const aptRef = doc(db, 'appointments', appointmentId);
      await updateDoc(aptRef, { status: newStatus });
      
      // Update local state
      setAppointments(prev => prev.map(apt => 
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      ));
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update status. Please check Firestore security rules.');
    } finally {
      setActionLoading(null);
    }
  };

  // Delete appointment
  const handleDeleteAppointment = async (appointmentId: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this appointment? This action is irreversible.')) {
      return;
    }
    setActionLoading(appointmentId);
    try {
      const aptRef = doc(db, 'appointments', appointmentId);
      await deleteDoc(aptRef);
      
      // Update local state
      setAppointments(prev => prev.filter(apt => apt.id !== appointmentId));
    } catch (err) {
      console.error('Failed to delete appointment:', err);
      alert('Failed to delete appointment. Please check Firestore security rules.');
    } finally {
      setActionLoading(null);
    }
  };

  // Filtered list
  const filteredAppointments = appointments.filter(apt => {
    const query = searchQuery.toLowerCase();
    const matchesQuery = 
      apt.patientName.toLowerCase().includes(query) ||
      (apt.patientEmail && apt.patientEmail.toLowerCase().includes(query)) ||
      (apt.patientPhone && apt.patientPhone.includes(query)) ||
      apt.doctorName.toLowerCase().includes(query) ||
      apt.department.toLowerCase().includes(query);

    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;

    return matchesQuery && matchesStatus;
  });

  // Simple statistics
  const totalCount = appointments.length;
  const scheduledCount = appointments.filter(a => a.status === 'scheduled').length;
  const confirmedCount = appointments.filter(a => a.status === 'confirmed').length;
  const cancelledCount = appointments.filter(a => a.status === 'cancelled').length;

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto py-20 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-6 text-left"
        >
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-2 shadow-xs border border-blue-100/50">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Admin Portal</h1>
            <p className="text-xs font-semibold text-slate-400">AUTHORIZED CLINICAL PERSONNEL ONLY</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs font-bold flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Username</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Clinical username"
                  id="admin-username-input"
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-800 font-semibold focus:outline-none focus:border-blue-600 transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Clinical Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  id="admin-password-input"
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-800 font-semibold focus:outline-none focus:border-blue-600 transition-colors"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              id="admin-login-submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm tracking-wide transition-colors flex items-center justify-center space-x-2 shadow-lg shadow-blue-100 cursor-pointer disabled:opacity-50"
            >
              <LogIn className="w-4 h-4" />
              <span>{loading ? 'Verifying Credentials...' : 'Authenticate'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-slate-50 text-center">
            <button
              onClick={() => setActiveTab('home')}
              className="text-xs text-slate-400 hover:text-blue-600 font-bold transition-colors"
            >
              ← Back to Main Website
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 text-left">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 font-bold text-xs uppercase tracking-widest mb-1.5">
            <Sparkles className="w-4 h-4" />
            <span>Authenticated Back-Office</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Clinical Dashboard</h1>
          <p className="text-sm text-slate-500 font-semibold">Welcome, clinical director <span className="text-blue-600">Jayalakshmi</span></p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={fetchAppointments}
            disabled={appointmentsLoading}
            className="flex items-center space-x-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${appointmentsLoading ? 'animate-spin' : ''}`} />
            <span>Reload</span>
          </button>
          <button
            onClick={handleLogout}
            id="admin-logout-btn"
            className="flex items-center space-x-2 px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl transition-colors cursor-pointer border border-rose-100/50"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Session</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs">
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Bookings</span>
          <span className="text-3xl font-black text-slate-800">{totalCount}</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Pending Review</span>
          <div className="flex justify-between items-baseline">
            <span className="text-3xl font-black text-blue-600">{scheduledCount}</span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full">New</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Confirmed visits</span>
          <div className="flex justify-between items-baseline">
            <span className="text-3xl font-black text-emerald-600">{confirmedCount}</span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full">Active</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-2xs flex flex-col justify-between">
          <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Cancelled visits</span>
          <div className="flex justify-between items-baseline">
            <span className="text-3xl font-black text-slate-400">{cancelledCount}</span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 bg-slate-50 text-slate-400 rounded-full">Revoked</span>
          </div>
        </div>
      </div>

      {/* Database Filters & Table Container */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden">
        {/* Filters Top Bar */}
        <div className="p-5 sm:p-6 bg-slate-50/50 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Patient name, Specialist, or Department..."
              className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs font-semibold text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 transition-colors"
            />
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto shrink-0 justify-end">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs font-bold text-slate-600 focus:outline-none"
            >
              <option value="all">All Booking Statuses</option>
              <option value="scheduled">Scheduled (Pending)</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Appointments List Display */}
        {appointmentsLoading ? (
          <div className="py-20 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Accessing secure Firestore data vault...</p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="py-20 text-center space-y-3 px-4">
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mx-auto text-slate-400">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-slate-700 text-base">No Matching Appointments</h3>
            <p className="text-xs text-slate-400 font-medium max-w-sm mx-auto">There are no records in the active database that match the criteria specified.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/20 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                  <th className="py-4.5 px-6">Patient Contact</th>
                  <th className="py-4.5 px-6">Clinical Specialist</th>
                  <th className="py-4.5 px-6">Date & Time</th>
                  <th className="py-4.5 px-6">Medical Notes</th>
                  <th className="py-4.5 px-6">Status</th>
                  <th className="py-4.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/30 transition-colors">
                    {/* Patient detail */}
                    <td className="py-4.5 px-6 space-y-1.5 max-w-[200px]">
                      <div className="flex flex-col">
                        <span className="block font-extrabold text-slate-800 text-sm leading-tight">{apt.patientName}</span>
                        <span className="inline-block mt-1 self-start px-2 py-0.5 bg-blue-50/80 border border-blue-100/50 text-blue-700 font-mono text-[9px] font-bold rounded uppercase">
                          Ref: {apt.id}
                        </span>
                      </div>
                      <div className="space-y-0.5 text-[10px] font-semibold text-slate-400 pt-0.5">
                        <div className="flex items-center space-x-1.5">
                          <Mail className="w-3 h-3 text-slate-300" />
                          <span>{apt.patientEmail || 'N/A'}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <Phone className="w-3 h-3 text-slate-300" />
                          <span>{apt.patientPhone || 'N/A'}</span>
                        </div>
                      </div>
                    </td>

                    {/* Specialty and doctor */}
                    <td className="py-4.5 px-6">
                      <span className="block font-bold text-slate-800">{apt.doctorName}</span>
                      <span className="block text-[10px] text-slate-400 font-extrabold tracking-wider uppercase mt-0.5">{apt.department}</span>
                    </td>

                    {/* Date and time slot */}
                    <td className="py-4.5 px-6 space-y-1">
                      <div className="flex items-center space-x-1.5 font-bold text-slate-700">
                        <Calendar className="w-3.5 h-3.5 text-blue-500" />
                        <span>{apt.date}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-[10px] text-slate-400 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-slate-300" />
                        <span>{apt.time}</span>
                      </div>
                    </td>

                    {/* Medical notes */}
                    <td className="py-4.5 px-6 max-w-[240px]">
                      {apt.notes ? (
                        <p className="text-slate-500 font-medium leading-relaxed truncate hover:text-clip" title={apt.notes}>{apt.notes}</p>
                      ) : (
                        <span className="text-slate-300 italic font-medium">No symptoms provided</span>
                      )}
                    </td>

                    {/* Status badge */}
                    <td className="py-4.5 px-6">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                        apt.status === 'confirmed' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100/50' 
                          : apt.status === 'cancelled'
                          ? 'bg-rose-50 text-rose-600 border border-rose-100/30'
                          : 'bg-blue-50 text-blue-700 border border-blue-100/50'
                      }`}>
                        {apt.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4.5 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-1.5">
                        {apt.status === 'scheduled' && (
                          <button
                            onClick={() => handleUpdateStatus(apt.id, 'confirmed')}
                            disabled={actionLoading !== null}
                            title="Confirm Patient Appointment"
                            className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-100/30 transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                        {apt.status !== 'cancelled' && (
                          <button
                            onClick={() => handleUpdateStatus(apt.id, 'cancelled')}
                            disabled={actionLoading !== null}
                            title="Cancel Patient Appointment"
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100/30 transition-colors cursor-pointer"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteAppointment(apt.id)}
                          disabled={actionLoading !== null}
                          title="Permanently Delete Booking Record"
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
