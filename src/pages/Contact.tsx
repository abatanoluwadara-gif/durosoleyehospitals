import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ChevronDown, Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useState, FormEvent } from 'react';

const contactInfo = [
  {
    title: 'Hospital Address',
    content: '12 Allen Avenue, Ikeja, Lagos, Nigeria',
    icon: MapPin,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    title: 'General Enquiry',
    content: '08089276541',
    subContent: 'info@durosoleyehospital.com',
    icon: Phone,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50'
  },
  {
    title: 'Ambulance / Emergency',
    content: '08089276541',
    subContent: '24/7 Rapid Response',
    icon: ShieldAlert,
    color: 'text-red-600',
    bg: 'bg-red-50'
  }
];

const faqs = [
  {
    question: 'What are your visiting hours?',
    answer: 'General visiting hours are from 10:00 AM to 12:00 PM and 4:00 PM to 6:00 PM daily. However, specific wards may have different schedules.'
  },
  {
    question: 'Do you accept international insurance?',
    answer: 'Yes, we partner with several international insurance providers. Please contact our billing department to verify your specific provider.'
  },
  {
    question: 'How can I get my medical records?',
    answer: 'Medical records can be requested through our Records Department. You will need to provide valid identification and complete a release form.'
  }
];

export default function Contact() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="pb-24">
      {/* Page Hero */}
      <section className="bg-slate-900 py-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white">Contact Us</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Have questions or need assistance? Our team is here to help you 24/7. Reach out to us through any of the channels below.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 grid lg:grid-cols-3 gap-12">
        {/* Contact Info Cards */}
        <div className="lg:col-span-1 space-y-6">
          {contactInfo.map((info) => (
            <div key={info.title} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex gap-6">
              <div className={`${info.bg} ${info.color} w-14 h-14 rounded-2xl flex items-center justify-center shrink-0`}>
                <info.icon size={28} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900">{info.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{info.content}</p>
                {info.subContent && <p className="text-blue-600 text-sm font-medium">{info.subContent}</p>}
              </div>
            </div>
          ))}

          {/* Opening Hours */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-6">
            <div className="flex items-center gap-3 text-blue-400">
              <Clock size={24} />
              <h4 className="font-bold">Opening Hours</h4>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Monday - Saturday</span>
                <span className="font-bold">8:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Sunday</span>
                <span className="font-bold text-red-400">Emergency Only</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Emergency Services</span>
                <span className="font-bold text-emerald-400">24 Hours / 7 Days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form & Map */}
        <div className="lg:col-span-2 space-y-12">
          {/* Map Embed Placeholder */}
          <div className="bg-slate-200 rounded-[2.5rem] h-[400px] overflow-hidden relative shadow-inner">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.385319888448!2d3.3541423147711!3d6.59891699522788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b923f6633379d%3A0x80352ef200923f66!2s12%20Allen%20Ave%2C%20Ikeja%20101233%2C%20Ikeja%2C%20Lagos!5e0!3m2!1sen!2sng!4v1649534012345!5m2!1sen!2sng" 
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Contact Form Accordion */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
            <button 
              onClick={() => setActiveAccordion(activeAccordion === 0 ? null : 0)}
              className="w-full p-8 flex items-center justify-between hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                  <Send size={24} />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-slate-900">Send us a Message</h3>
                  <p className="text-slate-500 text-sm">We'll get back to you as soon as possible</p>
                </div>
              </div>
              <ChevronDown 
                size={24} 
                className={`text-slate-400 transition-transform duration-300 ${activeAccordion === 0 ? 'rotate-180' : ''}`} 
              />
            </button>

            <AnimatePresence>
              {activeAccordion === 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-8 pt-0 border-t border-slate-50">
                    {isSubmitted ? (
                      <div className="py-12 text-center space-y-4">
                        <div className="inline-flex p-4 bg-emerald-100 text-emerald-600 rounded-full">
                          <CheckCircle2 size={32} />
                        </div>
                        <h4 className="text-2xl font-bold text-slate-900">Message Sent!</h4>
                        <p className="text-slate-600">Thank you for reaching out. We will respond to your enquiry shortly.</p>
                        <button 
                          onClick={() => setIsSubmitted(false)}
                          className="text-blue-600 font-bold hover:underline"
                        >
                          Send another message
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6 mt-8">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Your Name</label>
                            <input required type="text" placeholder="John Doe" className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Email Address</label>
                            <input required type="email" placeholder="john@example.com" className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                          </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Phone Number</label>
                            <input required type="tel" placeholder="08089276541" className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Subject</label>
                            <select required className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                              <option value="">Select Subject</option>
                              <option value="general">General Enquiry</option>
                              <option value="appointment">Appointment</option>
                              <option value="billing">Billing</option>
                              <option value="records">Records</option>
                              <option value="feedback">Feedback</option>
                              <option value="corporate">HMO/Corporate</option>
                            </select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700">Your Message</label>
                          <textarea required rows={5} placeholder="How can we help you today?" className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                          Send Message
                        </button>
                      </form>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
