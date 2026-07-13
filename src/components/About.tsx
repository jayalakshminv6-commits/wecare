import React from 'react';
import { motion } from 'motion/react';
import { Award, Shield, HeartPulse, History, Users2, ShieldAlert } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <HeartPulse className="w-6 h-6 text-blue-600" />,
      title: 'Compassionate Care',
      description: 'We treat every patient like our own family. Our primary objective is to make you feel respected, relaxed, and fully cared for.'
    },
    {
      icon: <Shield className="w-6 h-6 text-blue-600" />,
      title: 'Secure Records Vault',
      description: 'We prioritize absolute privacy. Patient health records are securely guarded and fully HIPAA-compliant within our cloud portal.'
    },
    {
      icon: <Award className="w-6 h-6 text-blue-600" />,
      title: 'Clinical Excellence',
      description: 'Our specialists are highly qualified professionals with international training and certifications in active clinical research.'
    }
  ];

  const milestones = [
    {
      year: '2012',
      title: 'Hospital Founded',
      description: 'WeCare commenced healthcare services with 3 key clinics and 15 staff members, focused on local primary family healthcare.'
    },
    {
      year: '2016',
      title: 'Pediatric & Trauma Wing Extension',
      description: 'Built a specialized state-of-the-art emergency ICU and child-friendly outpatient centers to handle advanced clinical trauma.'
    },
    {
      year: '2020',
      title: 'Advanced Robotic Surgery & MRI Center',
      description: 'Integrated highly detailed, AI-assisted neurosurgery scanners and modern, minimally-invasive laparoscopy devices.'
    },
    {
      year: '2026',
      title: 'Paperless Secure Patient Cloud',
      description: 'Launched a secure electronic health records portal for patients to book visits, retrieve lab results, and review medical history.'
    }
  ];

  return (
    <div className="space-y-24 py-12 pb-20 text-left">
      {/* Intro section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-sm font-bold text-blue-600 tracking-wider uppercase">Our Mission</span>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-tight">
              Pioneering Tomorrow’s <span className="text-blue-600">Healthcare Solution</span> Today.
            </h1>
            <p className="text-slate-500 leading-relaxed text-base font-medium">
              At WeCare Hospital, we are committed to providing premium, comprehensive medical treatment that prioritizes the patient first. We combine highly personalized care with advanced diagnostic and surgical technologies.
            </p>
            <p className="text-slate-500 leading-relaxed text-base">
              Our vision is to build a unified healthcare ecosystem where you can consult with renowned specialists, book transparent appointments, and securely manage your private laboratory and clinical records with zero hassle.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-100">
              <div>
                <span className="block text-3xl font-extrabold text-slate-900">14+ Years</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Serving Communities</span>
              </div>
              <div>
                <span className="block text-3xl font-extrabold text-slate-900">100% HIPAA</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Secure Records</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" 
              alt="Medical Team in Hospital" 
              className="rounded-3xl shadow-xl object-cover aspect-5/4 w-full border border-slate-100"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-slate-50/50 py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">The WeCare Standard</span>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Our Core Clinical Values</h2>
            <p className="text-slate-500 font-medium">
              These fundamental guidelines govern our daily operations, ensuring that patient well-being and privacy always remain our highest priorities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-start"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{val.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Timeline</span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Our Path of Hospital Growth</h2>
          <p className="text-slate-500 font-medium">
            Over the past decade, WeCare has expanded from a local clinic to a major diagnostic and multi-specialty clinical hub.
          </p>
        </div>

        <div className="relative border-l-2 border-slate-100 ml-4 md:ml-32 space-y-12">
          {milestones.map((milestone, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12">
              {/* Timeline dot */}
              <div className="absolute -left-[13px] top-1.5 w-6 h-6 rounded-full border-4 border-white bg-blue-600 shadow-md" />
              
              {/* Year Label */}
              <div className="md:absolute md:-left-32 md:top-1.5 md:w-24 text-left font-extrabold text-blue-600 text-xl tracking-tight mb-2 md:mb-0">
                {milestone.year}
              </div>

              {/* Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow max-w-2xl">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{milestone.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
