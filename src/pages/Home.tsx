import { motion } from 'motion/react';
import { ArrowRight, Calendar, Activity, FlaskConical, PhoneCall, CheckCircle2, Star, Users, Building2, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Years of Excellence', value: '30+', icon: Award },
  { label: 'Specialist Departments', value: '9+', icon: Building2 },
  { label: 'Patients Served', value: '50k+', icon: Users },
];

const quickLinks = [
  { title: 'Book Appointment', icon: Calendar, color: 'bg-blue-600', path: '/book-appointment' },
  { title: 'Our Departments', icon: Building2, color: 'bg-indigo-600', path: '/departments' },
  { title: 'Lab Services', icon: FlaskConical, color: 'bg-emerald-600', path: '/services' },
  { title: 'Emergency', icon: PhoneCall, color: 'bg-red-600', path: 'tel:08089276541', isExternal: true },
];

const testimonials = [
  {
    name: 'Olawale Johnson',
    role: 'Patient',
    content: 'The care I received at Duro Soleye was exceptional. The doctors are highly professional and the facilities are top-notch.',
    rating: 5
  },
  {
    name: 'Chioma Adebayo',
    role: 'Mother',
    content: 'Best paediatric care in Ikeja. My children always feel comfortable here, and the staff is incredibly friendly.',
    rating: 5
  },
  {
    name: 'Ibrahim Musa',
    role: 'Corporate Client',
    content: 'We use their health screening packages for our employees. Efficient, thorough, and very professional service.',
    rating: 5
  }
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-12 pb-24 px-4 sm:px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000" 
            alt="Hospital Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-300 border border-blue-400/30 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider backdrop-blur-md">
              <Activity size={16} />
              Premier Healthcare in Lagos
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              Compassionate Care, <span className="text-blue-400">Expert Medicine.</span>
            </h1>
            <p className="text-lg text-slate-200 max-w-xl leading-relaxed">
              Duro Soleye Hospital provides world-class medical services with a focus on patient comfort and clinical excellence. Your health is our lifelong commitment.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link 
                to="/book-appointment" 
                className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2 group"
              >
                Book Appointment
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/services" 
                className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition-all"
              >
                Our Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71f1536780?auto=format&fit=crop&q=80&w=1000" 
                alt="Caucasian Doctor" 
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </section>

      {/* Quick Access Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((link, idx) => (
            <motion.div
              key={link.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
            >
              {link.isExternal ? (
                <a 
                  href={link.path}
                  className={`${link.color} text-white p-6 rounded-2xl flex items-center gap-4 shadow-lg hover:scale-[1.02] transition-transform cursor-pointer`}
                >
                  <div className="bg-white/20 p-3 rounded-xl">
                    <link.icon size={24} />
                  </div>
                  <span className="font-bold text-lg">{link.title}</span>
                </a>
              ) : (
                <Link 
                  to={link.path}
                  className={`${link.color} text-white p-6 rounded-2xl flex items-center gap-4 shadow-lg hover:scale-[1.02] transition-transform cursor-pointer`}
                >
                  <div className="bg-white/20 p-3 rounded-xl">
                    <link.icon size={24} />
                  </div>
                  <span className="font-bold text-lg">{link.title}</span>
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Over 30 Years of Trusted Healthcare</h2>
            <p className="text-slate-600 leading-relaxed">
              Founded with a vision to provide accessible and high-quality medical care in Lagos, Duro Soleye Hospital has grown into a leading multi-specialty facility. We combine advanced technology with a human touch to ensure the best outcomes for our patients.
            </p>
            <ul className="space-y-4">
              {[
                'State-of-the-art diagnostic laboratory',
                '24/7 Emergency and Trauma care',
                'Highly qualified specialist consultants',
                'Comfortable inpatient facilities'
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="text-emerald-500" size={20} />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
              Learn more about our history <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" alt="Hospital Interior" className="rounded-2xl shadow-lg aspect-square object-cover" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=600" alt="Specialist Doctor" className="rounded-2xl shadow-lg aspect-square object-cover mt-8" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-slate-900 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <div className="inline-flex p-3 bg-blue-600/20 rounded-xl mb-2">
                <stat.icon className="text-blue-400" size={24} />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What Our Patients Say</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We are proud to have served thousands of families in Lagos. Here is what some of them have to say about their experience.
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4"
            >
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-600 italic">"{t.content}"</p>
              <div>
                <div className="font-bold text-slate-900">{t.name}</div>
                <div className="text-sm text-slate-500">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-[2.5rem] p-12 text-center text-white space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold">Ready to prioritize your health?</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Schedule your consultation today with our expert specialists. We're here to provide the care you deserve.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link to="/book-appointment" className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors shadow-xl">
                Book an Appointment
              </Link>
              <Link to="/contact" className="bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-800 transition-colors border border-blue-500">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
