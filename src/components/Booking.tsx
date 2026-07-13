import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CalendarRange, Stethoscope, User, Clock, CheckCircle2, ChevronRight, AlertCircle, Sparkles, LogIn, Receipt, FileText, Printer, Search, ArrowLeft, Copy, Check } from 'lucide-react';
import { collection, doc, setDoc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import { DEPARTMENTS, SEED_DOCTORS } from '../data';
import { Doctor } from '../types';
import { User as FirebaseUser } from 'firebase/auth';

interface BookingProps {
  activeBookingDepartment: string | null;
  setActiveBookingDepartment: (dept: string | null) => void;
  setActiveTab: (tab: string) => void;
}

export default function Booking({
  activeBookingDepartment,
  setActiveBookingDepartment,
  setActiveTab
}: BookingProps) {
  const [bookingMode, setBookingMode] = useState<'book' | 'receipt'>('book');
  const [receiptSearchName, setReceiptSearchName] = useState<string>('');
  const [receiptSearchEmail, setReceiptSearchEmail] = useState<string>('');
  const [receiptSearchError, setReceiptSearchError] = useState<string | null>(null);
  const [retrievedReceiptsList, setRetrievedReceiptsList] = useState<any[]>([]);
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);
  const [receiptLoading, setReceiptLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<boolean>(false);

  const [selectedDept, setSelectedDept] = useState<string>('');
  const [availableDoctors, setAvailableDoctors] = useState<Doctor[]>([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  // Form input fields for guest/portal sync
  const [inputName, setInputName] = useState<string>('');
  const [inputEmail, setInputEmail] = useState<string>('');
  const [inputPhone, setInputPhone] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Sync selected booking department if passed from parent (like Departments click)
  useEffect(() => {
    if (activeBookingDepartment) {
      setSelectedDept(activeBookingDepartment);
      // clear selected doctor when department shifts
      setSelectedDoctorId('');
      setActiveBookingDepartment(null); // Reset after consumption
    }
  }, [activeBookingDepartment]);

  // Dynamically update available doctors list when department selection changes
  useEffect(() => {
    if (selectedDept) {
      const filtered = SEED_DOCTORS.filter(
        d => d.department.toLowerCase() === selectedDept.toLowerCase()
      );
      setAvailableDoctors(filtered);
      if (!filtered.some(d => d.id === selectedDoctorId)) {
        setSelectedDoctorId('');
      }
    } else {
      setAvailableDoctors([]);
      setSelectedDoctorId('');
    }
  }, [selectedDept]);

  // Guest booking defaults
  useEffect(() => {
    setInputName('');
    setInputEmail('');
    setInputPhone('');
  }, []);

  const TIME_SLOTS = [
    '09:00 AM', '10:00 AM', '11:00 AM', 
    '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!inputName || !inputEmail || !inputPhone) {
      setError("Please fill in your contact information (Name, Email, and Phone) to book your appointment.");
      return;
    }

    if (!selectedDept || !selectedDoctorId || !selectedDate || !selectedTime) {
      setError("Please fill out all the appointment details (Department, Doctor, Date, and Time).");
      return;
    }

    const matchedDoctor = SEED_DOCTORS.find(d => d.id === selectedDoctorId);
    if (!matchedDoctor) {
      setError("Invalid Doctor selected.");
      return;
    }

    setLoading(true);

    try {
      // Generate sequential ID like we1, we2, we3...
      const appointmentsSnap = await getDocs(collection(db, 'appointments'));
      let nextIndex = appointmentsSnap.size + 1;
      let appointmentId = `we${nextIndex}`;
      
      // Ensure unique ID to prevent overwriting
      while ((await getDoc(doc(db, 'appointments', appointmentId))).exists()) {
        nextIndex++;
        appointmentId = `we${nextIndex}`;
      }
      
      const generatedPatientId = 'patient-' + Math.random().toString(36).substr(2, 9);
      
      const newApt = {
        id: appointmentId,
        patientId: generatedPatientId,
        patientName: inputName,
        patientEmail: inputEmail,
        patientPhone: inputPhone,
        doctorId: matchedDoctor.id,
        doctorName: matchedDoctor.name,
        department: matchedDoctor.department,
        date: selectedDate,
        time: selectedTime,
        status: 'scheduled',
        notes: notes || ''
      };

      // Set document in firestore
      await setDoc(doc(db, 'appointments', appointmentId), newApt);

      setSuccess(newApt);
      
      // Clear form
      setSelectedDept('');
      setSelectedDoctorId('');
      setSelectedDate('');
      setSelectedTime('');
      setInputName('');
      setInputEmail('');
      setInputPhone('');
      setNotes('');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to submit booking. Please check database permissions.");
    } finally {
      setLoading(false);
    }
  };

  const handleRetrieveReceipts = async (e: React.FormEvent) => {
    e.preventDefault();
    setReceiptSearchError(null);
    setRetrievedReceiptsList([]);
    setSelectedReceipt(null);
    
    const nameToSearch = receiptSearchName.trim().toLowerCase();
    const emailToSearch = receiptSearchEmail.trim().toLowerCase();
    if (!nameToSearch || !emailToSearch) {
      setReceiptSearchError('Please enter both your Full Name and Email Address.');
      return;
    }

    setReceiptLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'appointments'));
      const matches: any[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        const pName = (data.patientName || '').trim().toLowerCase();
        const pEmail = (data.patientEmail || '').trim().toLowerCase();
        if (pName === nameToSearch && pEmail === emailToSearch) {
          matches.push({ id: doc.id, ...data });
        }
      });

      if (matches.length > 0) {
        // Sort matches descending by we number so newer ones appear first
        matches.sort((a, b) => {
          const numA = parseInt(a.id.replace('we', '')) || 0;
          const numB = parseInt(b.id.replace('we', '')) || 0;
          return numB - numA;
        });
        setRetrievedReceiptsList(matches);
        setSelectedReceipt(matches[0]);
      } else {
        setReceiptSearchError('No appointments found matching this Name and Email. Please verify your details.');
      }
    } catch (err: any) {
      console.error(err);
      setReceiptSearchError('Error retrieving details: ' + (err.message || 'Please check your connection.'));
    } finally {
      setReceiptLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  if (success) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl text-center space-y-6"
        >
          <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-blue-600 animate-bounce" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Success!</span>
            <h2 className="text-2xl font-extrabold text-slate-900">Appointment Confirmed</h2>
            <p className="text-slate-400 text-sm">Your booking reference is <strong className="text-slate-700 font-bold uppercase">{success.id}</strong></p>
          </div>

          <div className="border-y border-slate-50 py-5 text-left space-y-3.5 text-sm text-slate-600">
            <div className="flex justify-between">
              <span className="text-slate-400 font-medium">Department:</span>
              <span className="font-bold text-slate-800">{success.department}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400 font-medium">Consultant:</span>
              <span className="font-bold text-slate-800">{success.doctorName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400 font-medium">Date:</span>
              <span className="font-bold text-slate-800">{success.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400 font-medium">Time:</span>
              <span className="font-bold text-slate-800">{success.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400 font-medium">Patient:</span>
              <span className="font-bold text-slate-800">{success.patientName}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 bg-slate-50 p-4 rounded-2xl text-xs font-semibold text-slate-600 text-left border border-slate-100">
            <span className="text-slate-400 uppercase tracking-widest text-[9px] font-bold block mb-1">Clinical Receipt Box</span>
            <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-100">
              <span className="font-mono text-slate-700 select-all font-bold uppercase">ID: {success.id}</span>
              <button
                onClick={() => copyToClipboard(`CLINICAL RECEIPT REFERENCE: ${success.id}\nPatient: ${success.patientName}\nDepartment: ${success.department}\nConsultant: ${success.doctorName}\nDate: ${success.date}\nTime: ${success.time}\nStatus: Scheduled`)}
                className="flex items-center space-x-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100/80 text-blue-700 rounded-lg transition-colors font-bold text-[10px] cursor-pointer"
              >
                {copiedId ? <Check className="w-3 h-3 text-emerald-600 animate-pulse" /> : <Copy className="w-3 h-3" />}
                <span>{copiedId ? 'Copied!' : 'Copy Receipt'}</span>
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 leading-normal font-medium">
              Did not take a screenshot? You can search this ID <span className="font-bold uppercase text-slate-600">{success.id}</span> at any time under the <strong className="text-blue-600">"Receipt"</strong> tab of the booking assistant to generate and view your official receipt.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => {
                setSuccess(null);
                setActiveTab('home');
              }}
              id="success-view-home"
              className="flex-1 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors cursor-pointer shadow-md shadow-blue-100"
            >
              Go to Home Page
            </button>
            <button
              onClick={() => setSuccess(null)}
              className="flex-1 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors cursor-pointer"
            >
              Book Another Visit
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 pb-20 text-left px-4">
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-8">
        <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Scheduling Assistant</span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Book Your Specialist Visit</h1>
        <p className="text-slate-500 font-medium text-sm">
          Select clinical departments, browse expert physician availability, or retrieve your secure booking receipt.
        </p>
      </div>

      {/* Tabs Menu for Book vs Receipt Retrieval */}
      <div className="flex justify-center mb-10">
        <div className="bg-slate-100 p-1 rounded-2xl flex space-x-1 border border-slate-200/50 shadow-2xs">
          <button
            onClick={() => {
              setBookingMode('book');
              setRetrievedReceiptsList([]);
              setSelectedReceipt(null);
              setReceiptSearchError(null);
            }}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
              bookingMode === 'book'
                ? 'bg-white text-blue-600 shadow-sm font-black'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <CalendarRange className="w-4 h-4" />
            <span>Book Appointment</span>
          </button>
          
          <button
            onClick={() => {
              setBookingMode('receipt');
            }}
            id="tab-receipt-retrieve"
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
              bookingMode === 'receipt'
                ? 'bg-white text-blue-600 shadow-sm font-black'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>Find Receipt</span>
          </button>
        </div>
      </div>

      {bookingMode === 'book' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left main form column */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm">
            <form onSubmit={handleBookAppointment} className="space-y-6" id="booking-form">
              {error && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 flex items-start space-x-3 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 text-rose-500" />
                  <div className="flex-1">
                    <p className="font-bold">{error}</p>
                  </div>
                </div>
              )}

              {/* Step 1: Department Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                  Step 1: Department / Specialty
                </label>
                <div className="relative">
                  <Stethoscope className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    id="book-dept-select"
                    className="w-full bg-white border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-700 focus:outline-none focus:border-blue-600 text-sm font-medium transition-colors"
                    required
                  >
                    <option value="">-- Choose Specialization --</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 2: Doctor Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                  Step 2: Medical Specialist
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <select
                    value={selectedDoctorId}
                    onChange={(e) => setSelectedDoctorId(e.target.value)}
                    id="book-doctor-select"
                    className="w-full bg-white border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-700 focus:outline-none focus:border-blue-600 text-sm font-medium transition-colors"
                    disabled={!selectedDept}
                    required
                  >
                    <option value="">
                      {!selectedDept ? 'Select a Department first' : '-- Choose Consultant --'}
                    </option>
                    {availableDoctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} ({doc.specialty} — {doc.degree})
                      </option>
                    ))}
                  </select>
                </div>
                {selectedDoctorId && (
                  <div className="p-3 bg-blue-50/40 rounded-xl border border-blue-100/50 flex justify-between text-xs text-blue-800 font-medium">
                    <span>Dr. is active on:</span>
                    <span className="font-bold text-blue-700">
                      {SEED_DOCTORS.find(d => d.id === selectedDoctorId)?.availability}
                    </span>
                  </div>
                )}
              </div>

              {/* Step 3: Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                    Step 3: Appointment Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      id="book-date-input"
                      className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-4 pr-4 text-slate-700 focus:outline-none focus:border-blue-600 text-sm font-medium transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">
                    Preferred Hour
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      id="book-time-select"
                      className="w-full bg-white border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-700 focus:outline-none focus:border-blue-600 text-sm font-medium transition-colors"
                      required
                    >
                      <option value="">-- Choose Slot --</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 4: Contact & Clinical Notes */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider block">
                  Step 4: Patient Contact Information
                </label>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-500">Full Name</span>
                    <input
                      type="text"
                      value={inputName}
                      onChange={(e) => setInputName(e.target.value)}
                      placeholder="Jane Doe"
                      id="book-input-name"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-600 font-medium"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-500">Email Address</span>
                    <input
                      type="email"
                      value={inputEmail}
                      onChange={(e) => setInputEmail(e.target.value)}
                      placeholder="jane.doe@example.com"
                      id="book-input-email"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-600 font-medium"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-500">Phone Number</span>
                    <input
                      type="tel"
                      value={inputPhone}
                      onChange={(e) => setInputPhone(e.target.value)}
                      placeholder="555-0199"
                      id="book-input-phone"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-600 font-medium"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="text-xs font-semibold text-slate-500">Brief Symptoms / Notes (Optional)</span>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    id="book-notes-textarea"
                    placeholder="E.g., routine checkup, heart palpitation, recurring headache details..."
                    className="w-full bg-white border border-slate-200 rounded-xl p-4 text-slate-700 focus:outline-none focus:border-blue-600 text-sm font-medium transition-colors h-24 resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                id="book-submit-btn"
                disabled={loading}
                className="w-full py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-base transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-blue-100 disabled:opacity-50"
              >
                {loading ? 'Confirming with Doctor...' : 'Confirm Appointment'}
              </button>
            </form>
          </div>

          {/* Right side information panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100/50 space-y-4 text-left">
              <h3 className="font-bold text-slate-900 text-base">Booking Guidelines</h3>
              <ul className="text-xs text-slate-500 space-y-3 list-disc pl-4 font-medium">
                <li>Please arrive 15 minutes before your scheduled hour.</li>
                <li>Bring a copy of your valid photo ID card.</li>
                <li>If you need to reschedule or cancel, manage it directly via your secure Portal dashboard.</li>
                <li>Emergency triage patients do not require appointment codes. Please visit our ER directly.</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white space-y-4 shadow-xl text-left">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base">Private Health Portal</h3>
              <p className="text-xs text-blue-100 leading-relaxed font-medium">
                Once registered, you can track diagnostic results, download drug prescriptions, and review histories securely.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Find Receipt Screen */
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm max-w-2xl mx-auto space-y-8">
          <div className="text-center space-y-3 max-w-md mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-2xs border border-blue-100/30">
              <Receipt className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Retrieve Clinical Receipt</h2>
            <p className="text-xs text-slate-400 font-semibold leading-relaxed">
              Did not print or screenshot your booking? Enter your Full Name and Email Address below to locate your secure clinical receipt(s).
            </p>
          </div>

          <form onSubmit={handleRetrieveReceipts} className="space-y-4 max-w-md mx-auto">
            <div className="space-y-3 text-left">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Patient Full Name</span>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={receiptSearchName}
                    onChange={(e) => setReceiptSearchName(e.target.value)}
                    placeholder="E.g., Jane Doe"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-600 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email Address</span>
                <div className="relative">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={receiptSearchEmail}
                    onChange={(e) => setReceiptSearchEmail(e.target.value)}
                    placeholder="E.g., jane.doe@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-600 transition-colors"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={receiptLoading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-xl transition-colors cursor-pointer shadow-md shadow-blue-100 disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {receiptLoading ? 'Locating Receipts...' : 'Get Receipts'}
              </button>
            </div>

            {receiptSearchError && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold flex items-start space-x-2 text-left">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
                <span>{receiptSearchError}</span>
              </div>
            )}
          </form>

          {retrievedReceiptsList.length > 1 && (
            <div className="space-y-2 text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Multiple Bookings Found ({retrievedReceiptsList.length})
              </span>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {retrievedReceiptsList.map((apt) => (
                  <button
                    key={apt.id}
                    type="button"
                    onClick={() => setSelectedReceipt(apt)}
                    className={`px-3 py-2 rounded-xl text-[10px] font-extrabold shrink-0 transition-all border cursor-pointer ${
                      selectedReceipt?.id === apt.id
                        ? 'bg-blue-50 border-blue-200 text-blue-700 font-black'
                        : 'bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                    }`}
                  >
                    {apt.date} — {apt.id.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedReceipt && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-50/50 rounded-3xl p-6 sm:p-8 border border-slate-200/50 shadow-2xs relative overflow-hidden text-left"
            >
              {/* Receipt Aesthetic Accent Header */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 to-indigo-600" />
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-6 border-b border-dashed border-slate-200 gap-4">
                <div className="space-y-1">
                  <span className="inline-block px-2 py-0.5 bg-blue-100 text-blue-700 text-[9px] font-black tracking-widest uppercase rounded">
                    Clinical Document
                  </span>
                  <h3 className="text-base font-extrabold text-slate-800">CureCenter Specialist Care</h3>
                  <p className="text-[10px] font-semibold text-slate-400">100 Clinical Parkway, Suite A</p>
                </div>
                <div className="space-y-1.5 sm:text-right">
                  <span className={`inline-block px-3 py-1 text-[9px] font-extrabold uppercase rounded-full border ${
                    selectedReceipt.status === 'confirmed' || selectedReceipt.status === 'scheduled'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100/50'
                      : selectedReceipt.status === 'cancelled'
                      ? 'bg-rose-50 text-rose-700 border-rose-100/30'
                      : 'bg-blue-50 text-blue-700 border-blue-100/30'
                  }`}>
                    {selectedReceipt.status}
                  </span>
                  <p className="text-[9px] font-semibold text-slate-400 block font-mono">Issued: {new Date().toLocaleDateString()}</p>
                </div>
              </div>

              {/* Patient and Booking Specifics */}
              <div className="py-6 space-y-4 text-xs text-slate-600 border-b border-dashed border-slate-200">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-extrabold uppercase tracking-wider text-[9px]">Receipt Reference ID</span>
                  <span className="font-mono font-black text-blue-600 uppercase text-sm select-all bg-white px-2.5 py-1 rounded-lg border border-slate-100 shadow-2xs">
                    {selectedReceipt.id}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-bold">Patient Name:</span>
                  <span className="font-extrabold text-slate-800">{selectedReceipt.patientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-semibold">Email Contact:</span>
                  <span className="font-bold text-slate-700">{selectedReceipt.patientEmail || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-semibold">Phone Contact:</span>
                  <span className="font-bold text-slate-700">{selectedReceipt.patientPhone || 'N/A'}</span>
                </div>
                
                <div className="border-t border-slate-200/50 my-2" />

                <div className="flex justify-between">
                  <span className="text-slate-400 font-bold">Medical Consultant:</span>
                  <span className="font-extrabold text-slate-800">{selectedReceipt.doctorName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-semibold">Department:</span>
                  <span className="font-black text-blue-700 bg-blue-50 px-2 py-0.5 rounded text-[10px] uppercase">
                    {selectedReceipt.department}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-semibold">Appointment Date:</span>
                  <span className="font-extrabold text-slate-800">{selectedReceipt.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-semibold">Scheduled Hour Slot:</span>
                  <span className="font-extrabold text-slate-800">{selectedReceipt.time}</span>
                </div>

                {selectedReceipt.notes && (
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-100 mt-2">
                    <span className="block text-[9px] font-extrabold uppercase text-slate-400 tracking-wider mb-1">Symptoms / Notes</span>
                    <p className="text-slate-500 font-medium italic">"{selectedReceipt.notes}"</p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="pt-6 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const printableText = `
==================================================
         CURECENTER SPECIALIST CARE RECEIPT
==================================================
Document ID       : ${selectedReceipt.id.toUpperCase()}
Patient Name      : ${selectedReceipt.patientName}
Email             : ${selectedReceipt.patientEmail || 'N/A'}
Phone             : ${selectedReceipt.patientPhone || 'N/A'}
Medical specialist: ${selectedReceipt.doctorName}
Department        : ${selectedReceipt.department}
Date & Time Slot  : ${selectedReceipt.date} at ${selectedReceipt.time}
Status            : ${selectedReceipt.status.toUpperCase()}
==================================================
`;
                    copyToClipboard(printableText);
                  }}
                  className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-blue-100"
                >
                  {copiedId ? <Check className="w-4 h-4 text-emerald-300 animate-pulse" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedId ? 'Receipt Text Copied!' : 'Copy Official Receipt'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer border border-slate-200"
                >
                  <Printer className="w-4 h-4 text-slate-400" />
                  <span>Print Document</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
