import { motion } from 'motion/react';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { useState, FormEvent } from 'react';

const departments = [
  'Dermatology', 'OB/GYN', 'Paediatrics', 'Orthopaedics', 
  'Surgery', 'Ophthalmology', 'Internal Medicine', 
  'Physiotherapy', 'Pathology', 'Ultrasound', 'Scan', 'X-ray',
  'General Consultation', 'Health Screening'
];

const steps = [
  { title: 'Choose Specialty', description: 'Select the department you need' },
  { title: 'Pick a Date', description: 'Choose your preferred timing' },
  { title: 'Your Details', description: 'Provide your contact info' },
  { title: 'Confirmation', description: 'Receive a call within 2 hours' }
];

export default function BookAppointment() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[2.5rem] shadow-2xl border border-slate-100 text-center space-y-6"
        >
          <div className="inline-flex p-6 bg-emerald-100 text-emerald-600 rounded-full mb-4">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900">Booking Received!</h2>
          <p className="text-slate-600 leading-relaxed">
            Thank you for choosing Duro Soleye Hospital. Our patient coordinator will call or email you within <strong>2 hours</strong> to confirm your appointment details.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors"
          >
            Book Another Appointment
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Page Hero */}
      <section className="bg-slate-50 py-20 px-4 sm:px-6 border-b border-slate-200">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900">Book an Appointment</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Schedule a visit with our expert specialists. Quick, easy, and reliable healthcare at your fingertips.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 grid lg:grid-cols-3 gap-12">
        {/* How it Works */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-blue-600 rounded-3xl p-8 text-white space-y-8">
            <h3 className="text-2xl font-bold">How it Works</h3>
            <div className="space-y-6">
              {steps.map((step, idx) => (
                <div key={step.title} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="font-bold">{step.title}</div>
                    <div className="text-blue-100 text-sm">{step.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-6">
            <div className="flex items-center gap-3 text-blue-400">
              <Phone size={24} />
              <h4 className="font-bold">Need Help?</h4>
            </div>
            <p className="text-slate-400 text-sm">
              If you're experiencing a medical emergency, please call our 24/7 emergency line immediately.
            </p>
            <a href="tel:08089276541" className="block text-2xl font-bold hover:text-blue-400 transition-colors">
              08089276541
            </a>
          </div>
        </div>

        {/* Booking Form */}
        <div className="lg:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <User size={16} className="text-blue-600" />
                    Full Name
                  </label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Phone size={16} className="text-blue-600" />
                    Phone Number
                  </label>
                  <input 
                    required
                    type="tel" 
                    placeholder="08089276541" 
                    className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Mail size={16} className="text-blue-600" />
                    Email Address
                  </label>
                  <input 
                    required
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Calendar size={16} className="text-blue-600" />
                    Department
                  </label>
                  <select 
                    required
                    className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white"
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Calendar size={16} className="text-blue-600" />
                    Preferred Date
                  </label>
                  <input 
                    required
                    type="date" 
                    className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Clock size={16} className="text-blue-600" />
                    Preferred Time
                  </label>
                  <select 
                    required
                    className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white"
                  >
                    <option value="">Select Time Slot</option>
                    <option value="morning">Morning (8am - 12pm)</option>
                    <option value="afternoon">Afternoon (12pm - 4pm)</option>
                    <option value="evening">Evening (4pm - 8pm)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <MessageSquare size={16} className="text-blue-600" />
                  Reason for Visit
                </label>
                <textarea 
                  rows={4}
                  placeholder="Briefly describe your symptoms or reason for consultation..." 
                  className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Confirm Booking
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
              
              <p className="text-center text-xs text-slate-500">
                By booking, you agree to our terms of service and privacy policy. 
                We will contact you shortly to finalize your appointment.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
