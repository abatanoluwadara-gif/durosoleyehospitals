import { motion } from 'motion/react';
import { ShieldAlert, Microscope, FlaskConical, Pill, Bed, ClipboardCheck, ArrowRight, HeartPulse, Activity, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Emergency & Trauma',
    icon: ShieldAlert,
    description: '24/7 rapid response for critical medical emergencies, accidents, and life-threatening conditions. Our trauma team is always on standby.',
    features: ['24/7 Ambulance Service', 'ICU Support', 'Critical Care Nursing'],
    color: 'text-red-600',
    bg: 'bg-red-50'
  },
  {
    title: 'Radiology & Imaging',
    icon: Activity,
    description: 'Advanced diagnostic imaging services including X-ray, Ultrasound, and CT scans for accurate internal diagnosis.',
    features: ['Digital X-Ray', '4D Ultrasound', 'CT Scanning'],
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    title: 'Laboratory & Pathology',
    icon: FlaskConical,
    description: 'Comprehensive clinical laboratory services providing accurate and timely results for blood tests, biopsies, and more.',
    features: ['Automated Testing', 'Molecular Biology', 'Histopathology'],
    color: 'text-emerald-600',
    bg: 'bg-emerald-50'
  },
  {
    title: 'Pharmacy',
    icon: Pill,
    description: 'Fully stocked in-house pharmacy providing genuine medications and professional pharmaceutical advice to our patients.',
    features: ['24/7 Availability', 'Genuine Medicines', 'Expert Pharmacists'],
    color: 'text-indigo-600',
    bg: 'bg-indigo-50'
  },
  {
    title: 'Inpatient Wards',
    icon: Bed,
    description: 'Comfortable and well-equipped private and semi-private wards for patients requiring overnight stay and monitoring.',
    features: ['Private Suites', '24/7 Nursing Care', 'Patient-centric Meals'],
    color: 'text-violet-600',
    bg: 'bg-violet-50'
  },
  {
    title: 'Health Screenings',
    icon: ClipboardCheck,
    description: 'Tailored health check-up packages for individuals and corporate executives to detect potential health issues early.',
    features: ['Executive Packages', 'Pre-marital Screening', 'Cancer Screening'],
    color: 'text-orange-600',
    bg: 'bg-orange-50'
  }
];

export default function Services() {
  return (
    <div className="pb-24">
      {/* Page Hero */}
      <section className="bg-blue-600 py-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="text-blue-100 font-bold uppercase tracking-widest text-sm">Comprehensive Care</div>
          <h1 className="text-4xl md:text-6xl font-bold text-white">Our Medical Services</h1>
          <p className="text-blue-50 max-w-2xl mx-auto text-lg">
            From emergency response to advanced diagnostics, we provide a full spectrum of healthcare services under one roof.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col"
            >
              <div className="p-8 flex-grow space-y-6">
                <div className={`${service.bg} ${service.color} w-16 h-16 rounded-2xl flex items-center justify-center`}>
                  <service.icon size={32} />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
                <ul className="space-y-3 pt-4">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <Zap size={14} className="text-blue-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <Link 
                  to="/book-appointment" 
                  className="flex items-center justify-between w-full text-blue-600 font-bold hover:text-blue-700 transition-colors"
                >
                  Book Service
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Specialty Strip */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                <HeartPulse size={16} />
                Specialized Diagnostics
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Advanced Laboratory & Imaging Center
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Our diagnostic center is equipped with the latest technology to ensure precision in every test. We understand that accurate diagnosis is the first step to effective treatment.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex-grow">
                  <div className="text-3xl font-bold text-white mb-1">99.9%</div>
                  <div className="text-sm text-slate-400 font-medium">Accuracy Rate</div>
                </div>
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex-grow">
                  <div className="text-3xl font-bold text-white mb-1">24/7</div>
                  <div className="text-sm text-slate-400 font-medium">Lab Availability</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1579154276502-7bc2461d796c?auto=format&fit=crop&q=80&w=800" 
                alt="Laboratory" 
                className="rounded-[2rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
                    <Microscope size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">ISO Certified</div>
                    <div className="text-xs text-slate-500">International Standards</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HMO Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Partner HMOs & Insurance</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We work with major health insurance providers and HMOs in Nigeria to ensure your medical expenses are covered seamlessly.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60 grayscale hover:grayscale-0 transition-all">
          {/* Placeholder logos for HMOs */}
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-12 bg-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-400 text-sm">
              HMO PARTNER {i}
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/contact" className="text-blue-600 font-bold hover:underline">
            Don't see your HMO? Contact us to verify coverage
          </Link>
        </div>
      </section>
    </div>
  );
}
