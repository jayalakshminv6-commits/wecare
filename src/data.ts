import { Department, Doctor } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    description: 'Comprehensive heart care including diagnostics, surgery, and preventive wellness.',
    icon: 'Heart',
    longDescription: 'Our Cardiology department is staffed by world-class specialists equipped with state-of-the-art diagnostic and surgical technologies. We specialize in early detection, intervention, and rehabilitation of all heart and vascular conditions.',
    services: [
      'Electrocardiogram (ECG) & Stress Testing',
      'Echocardiography & Cardiac Imaging',
      'Angioplasty & Pacemaker Implantation',
      'Heart Failure Management Program'
    ]
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Gentle, expert care for children from infancy through adolescence.',
    icon: 'Baby',
    longDescription: 'Our Pediatrics team provides compassionate, child-friendly medical care. We understand that children are not just mini-adults, which is why our specialized ward is designed to make young patients feel safe, relaxed, and happy.',
    services: [
      'Newborn & Infant Wellness Exams',
      'Childhood Immunization & Vaccinations',
      'Pediatric Chronic Disease Care',
      'Developmental & Growth Assessments'
    ]
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'Expert diagnostics and treatment for complex brain and nervous system disorders.',
    icon: 'Brain',
    longDescription: 'We provide specialized clinical and therapeutic services for patients suffering from neurological diseases. Our neurosurgeons and neurologists work hand-in-hand to offer holistic management of stroke, epilepsy, and spinal conditions.',
    services: [
      'Advanced MRI & EEG Neurodiagnostics',
      'Migraine & Chronic Pain Therapies',
      'Stroke Treatment & Rehabilitation',
      'Neuro-oncology & Neuromuscular Care'
    ]
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    description: 'Dedicated specialists for bone, joint, ligament, and muscle restoration.',
    icon: 'Activity',
    longDescription: 'From sports injuries to degenerative arthritis, our orthopedic doctors help restore your physical mobility and strength. We emphasize minimally invasive procedures to ensure faster recovery and less post-operative discomfort.',
    services: [
      'Total Knee & Hip Replacements',
      'Sports Injury Treatment & Arthroscopy',
      'Spinal Alignment & Corrective Surgery',
      'Physical Therapy & Fracture Care'
    ]
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    description: 'Advanced medical and aesthetic skincare therapies for all age groups.',
    icon: 'Sparkles',
    longDescription: 'Our dermatology clinic treats general skin, hair, and nail diseases. We also offer standard laser therapies and clinical assessments for skin cancers, ensuring you receive healthy, protective care for your body’s largest organ.',
    services: [
      'Eczema, Acne & Psoriasis Treatments',
      'Skin Cancer Screenings & Biopsies',
      'Allergy Testing & Dermatitis Diagnosis',
      'Laser & Micro-surgical Scar Removal'
    ]
  },
  {
    id: 'general-medicine',
    name: 'General Medicine',
    description: 'Primary, general care, prevention, and ongoing chronic disease management.',
    icon: 'Stethoscope',
    longDescription: 'The foundation of WeCare Hospital is our General Medicine division. We serve as your primary care team, conducting routine wellness checkups, coordinating specialty care, and managing common acute illnesses.',
    services: [
      'Annual Physicals & Health Screenings',
      'Chronic Conditions Management (Diabetes, Hypertension)',
      'Acute Illness Diagnostics (Flu, Infections)',
      'Lifestyle & Nutritional Counseling'
    ]
  }
];

export const SEED_DOCTORS: Doctor[] = [
  {
    id: 'doc-jenkins',
    name: 'Dr. Sarah Jenkins',
    department: 'Cardiology',
    specialty: 'Invasive Cardiology',
    degree: 'MD, Cardiologist',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    availability: 'Mon, Wed, Fri'
  },
  {
    id: 'doc-vance',
    name: 'Dr. Marcus Vance',
    department: 'Cardiology',
    specialty: 'Heart Failure Specialist',
    degree: 'MBBS, MD',
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    availability: 'Tue, Thu'
  },
  {
    id: 'doc-ross',
    name: 'Dr. Emily Ross',
    department: 'Pediatrics',
    specialty: 'Developmental Pediatrics',
    degree: 'MBBS, MD',
    imageUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=400',
    availability: 'Mon, Tue, Wed, Thu'
  },
  {
    id: 'doc-mercer',
    name: 'Dr. Alan Mercer',
    department: 'Pediatrics',
    specialty: 'Pediatric Allergy & Asthma',
    degree: 'MBBS, MD',
    imageUrl: 'https://images.unsplash.com/photo-16124349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    availability: 'Wed, Fri'
  },
  {
    id: 'doc-cho',
    name: 'Dr. David Cho',
    department: 'Neurology',
    specialty: 'Clinical Neurophysiology & Epilepsy',
    degree: 'MD, Neurologist',
    imageUrl: 'https://images.unsplash.com/photo-1612531388330-6021410537cd?auto=format&fit=crop&q=80&w=400',
    availability: 'Mon, Thu'
  },
  {
    id: 'doc-sterling',
    name: 'Dr. Sophia Sterling',
    department: 'Neurology',
    specialty: 'Functional Brain Mapping',
    degree: 'MD, Neurosurgeon',
    imageUrl: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400',
    availability: 'Tue, Fri'
  },
  {
    id: 'doc-chen',
    name: 'Dr. Robert Chen',
    department: 'Orthopedics',
    specialty: 'Joint Reconstruction & Trauma',
    degree: 'MS, Orthopedic Surgeon',
    imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    availability: 'Mon, Wed, Fri'
  },
  {
    id: 'doc-patel',
    name: 'Dr. Lisa Patel',
    department: 'Orthopedics',
    specialty: 'Sports Medicine & Arthroscopy',
    degree: 'MBBS, MS (Ortho)',
    imageUrl: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&q=80&w=400',
    availability: 'Tue, Thu, Sat'
  },
  {
    id: 'doc-oswald',
    name: 'Dr. Clara Oswald',
    department: 'Dermatology',
    specialty: 'Clinical & Cosmetic Dermatology',
    degree: 'MBBS, MD (Derm)',
    imageUrl: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=400',
    availability: 'Mon, Tue, Thu'
  },
  {
    id: 'doc-wilson',
    name: 'Dr. James Wilson',
    department: 'General Medicine',
    specialty: 'Internal Medicine',
    degree: 'MBBS, MD',
    imageUrl: 'https://images.unsplash.com/photo-1550831107-15d3db2ca264?auto=format&fit=crop&q=80&w=400',
    availability: 'Mon, Tue, Wed, Thu, Fri'
  }
];
