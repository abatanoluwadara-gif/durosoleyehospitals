import { motion } from 'motion/react';
import { Sparkles, Baby, Stethoscope, Scissors, Eye, Activity, Pill, Bone, Microscope, UserRound, Search, Waves, Scan, Zap } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const departments = [
  {
    name: 'Dermatology',
    icon: Sparkles,
    description: 'Expert care for skin, hair, and nail conditions, including medical and cosmetic dermatology.',
    color: 'text-pink-600',
    bg: 'bg-pink-50'
  },
  {
    name: 'OB/GYN',
    icon: UserRound,
    description: 'Specialized care for women including maternity, reproductive health, and gynaecology.',
    color: 'text-pink-600',
    bg: 'bg-pink-50'
  },
  {
    name: 'Paediatrics',
    icon: Baby,
    description: 'Dedicated medical care for infants, children, and adolescents in a friendly environment.',
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    name: 'Orthopaedics',
    icon: Bone,
    description: 'Treatment of musculoskeletal conditions, fractures, and joint replacement surgeries.',
    color: 'text-orange-600',
    bg: 'bg-orange-50'
  },
  {
    name: 'Surgery',
    icon: Scissors,
    description: 'General and specialized surgical procedures performed by expert surgeons.',
    color: 'text-slate-700',
    bg: 'bg-slate-100'
  },
  {
    name: 'Ophthalmology',
    icon: Eye,
    description: 'Comprehensive eye examinations, vision correction, and treatment of eye diseases.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50'
  },
  {
    name: 'Internal Medicine',
    icon: Stethoscope,
    description: 'Management of complex adult illnesses and chronic disease prevention.',
    color: 'text-violet-600',
    bg: 'bg-violet-50'
  },
  {
    name: 'Physiotherapy',
    icon: Activity,
    description: 'Rehabilitation services to restore movement and function after injury or surgery.',
    color: 'text-teal-600',
    bg: 'bg-teal-50'
  },
  {
    name: 'Pathology',
    icon: Microscope,
    description: 'Advanced laboratory testing and diagnostic services for accurate clinical results.',
    color: 'text-rose-600',
    bg: 'bg-rose-50'
  },
  {
    name: 'Ultrasound',
    icon: Waves,
    description: 'Non-invasive imaging using sound waves to visualize internal body structures.',
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    name: 'Scan',
    icon: Scan,
    description: 'Comprehensive diagnostic scanning services including CT and MRI for detailed internal views.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50'
  },
  {
    name: 'X-ray',
    icon: Zap,
    description: 'Quick and efficient radiographic imaging for bone fractures and internal examinations.',
    color: 'text-amber-600',
    bg: 'bg-amber-50'
  }
];

export default function Departments() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDepartments = departments.filter(dept => 
    dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dept.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-24">
      {/* Page Hero */}
      <section className="bg-slate-900 py-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <div className="text-blue-400 font-bold uppercase tracking-widest text-sm">Our Specialties</div>
          <h1 className="text-4xl md:text-6xl font-bold text-white">Medical Departments</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Explore our wide range of specialist departments dedicated to providing expert care across all medical fields.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
        <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search departments or specialties..." 
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {['All', 'Clinical', 'Diagnostic', 'Surgical'].map((filter) => (
              <button 
                key={filter}
                className="px-6 py-3 rounded-xl bg-slate-50 text-slate-600 font-semibold hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDepartments.map((dept, idx) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className={`${dept.bg} ${dept.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <dept.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{dept.name}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {dept.description}
              </p>
              <Link 
                to="/book-appointment" 
                className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm hover:gap-3 transition-all"
              >
                Book Consultation
                <Activity size={16} />
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredDepartments.length === 0 && (
          <div className="text-center py-24 space-y-4">
            <div className="inline-flex p-6 bg-slate-100 rounded-full text-slate-400">
              <Search size={48} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No departments found</h3>
            <p className="text-slate-500">Try adjusting your search or filters.</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-blue-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Corporate Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-24">
        <div className="bg-slate-50 rounded-[2.5rem] p-12 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Corporate Health Packages</h2>
            <p className="text-slate-600 leading-relaxed">
              We offer customized health screening and medical services for corporate organizations and HMOs. Ensure your workforce stays healthy and productive with our comprehensive packages.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Annual Health Screenings',
                'Pre-employment Checks',
                'Executive Health Profiles',
                'On-site Medical Services'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  {item}
                </div>
              ))}
            </div>
            <Link to="/contact" className="inline-block bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-colors">
              Enquire for Corporate
            </Link>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
              alt="Corporate Health" 
              className="rounded-3xl shadow-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
