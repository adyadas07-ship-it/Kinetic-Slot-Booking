import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import MainLayout from '../../layouts/MainLayout';
import Hero from '../../components/Hero/Hero';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import Loader from '../../components/Loader/Loader';
import { serviceService } from '../../services/serviceService';
import { useBookings } from '../../hooks/useBookings';
import { Shield, Heart, Activity, CheckCircle, HelpCircle, ArrowRight, UserCheck, Star, Sparkles } from 'lucide-react';

const Home = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setSelectedService } = useBookings();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTopServices = async () => {
      try {
        const res = await serviceService.getServices();
        if (res.success) {
          setServices(res.services.slice(0, 3)); // Display top 3
        }
      } catch (err) {
        console.error('Failed to load services:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopServices();
  }, []);

  const handleSelectService = (service) => {
    setSelectedService(service);
    navigate('/book-slot');
  };

  const whyChooseUsData = [
    {
      icon: Shield,
      title: 'Geriatric Specialists',
      desc: 'All programs are led by certified physical therapists specializing in senior joint care and motor recovery.',
    },
    {
      icon: Heart,
      title: 'Personalized Programs',
      desc: 'Each session is tailored to your specific mobility baseline, joint flexibility, and energy level.',
    },
    {
      icon: Activity,
      title: 'Fall Prevention & Balance',
      desc: 'Proven neuro-muscular exercises designed to rebuild core stability and prevent accidental slips.',
    },
    {
      icon: UserCheck,
      title: '1-on-1 Guided Care',
      desc: 'Enjoy direct focus from dedicated wellness practitioners in a comfortable, gentle environment.',
    },
  ];

  const testimonials = [
    {
      quote: "KineticAge completely restored my confidence after my hip replacement. The balance training made walking enjoyable again!",
      author: "Eleanor Vance, 72",
      role: "Retired Educator",
      stars: 5,
    },
    {
      quote: "The slot booking is so easy to use, and I love that I can pick my exact time slot without waiting. Outstanding service!",
      author: "Arthur Pendelton, 68",
      role: "Senior Member",
      stars: 5,
    },
    {
      quote: "Physiotherapy here transformed my knee joint stiffness within 3 weeks. Highly recommend the Fall Prevention course!",
      author: "Margaret Brooks, 75",
      role: "Community Leader",
      stars: 5,
    },
  ];

  const faqs = [
    {
      q: "How does the slot booking capacity work?",
      a: "Each time slot has a strict maximum capacity to guarantee personalized, non-crowded attention. Once all slots are taken, it immediately shows as 'Fully Booked' to prevent double booking.",
    },
    {
      q: "What payment options are available?",
      a: "We support both Prepaid Online Payment (simulated instant confirmation) and Cash on Delivery / Pay at Clinic upon arrival.",
    },
    {
      q: "Can I cancel or reschedule my appointment?",
      a: "Yes! You can manage or cancel any upcoming appointment directly from your Client Dashboard at any time.",
    },
    {
      q: "Are the exercises suitable for beginners or recovering seniors?",
      a: "Absolutely. All our Senior Wellness & Mobility sessions are specifically calibrated for senior comfort and safety.",
    },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <section className="py-20 bg-slate-900/50 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-400 bg-brand-500/10 px-3.5 py-1.5 rounded-full border border-brand-500/20 inline-block">
              Premier Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Senior Wellness & Mobility Programs
            </h2>
            <p className="text-base text-slate-300">
              Select from our specialized health programs tailored for active aging, joint longevity, and independent living.
            </p>
          </div>

          {loading ? (
            <Loader text="Loading featured wellness programs..." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service) => (
                <ServiceCard
                  key={service._id}
                  service={service}
                  onSelect={handleSelectService}
                />
              ))}
            </div>
          )}

          <div className="text-center pt-6">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition-all shadow-md"
            >
              View All 7 Wellness Programs
              <ArrowRight className="w-4 h-4 text-brand-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-400 bg-brand-500/10 px-3.5 py-1.5 rounded-full border border-brand-500/20 inline-block">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Dedicated Care for Senior Active Living
            </h2>
            <p className="text-slate-300 text-base">
              We combine modern clinical physiotherapy with holistic wellness practices designed to keep you moving with ease.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUsData.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="glass-card p-6 rounded-2xl border border-slate-700/80 space-y-4 text-center sm:text-left"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-teal-400 text-slate-950 flex items-center justify-center font-bold shadow-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-r from-brand-900/90 via-slate-900 to-teal-950/80 p-8 sm:p-14 border border-brand-500/30 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-brand-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-brand-400" />
              Limited Capacity Per Slot
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Ready to Book Your Senior Wellness Slot?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Book within the next 3 days to secure your preferred morning or afternoon time slot. Instant confirmation & zero double bookings.
            </p>
          </div>

          <Link
            to="/book-slot"
            className="px-8 py-4 rounded-xl bg-brand-500 hover:bg-brand-400 text-slate-950 font-extrabold text-base shadow-xl shadow-brand-500/30 transition-all shrink-0"
          >
            Reserve Slot Now
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-400 bg-brand-500/10 px-3.5 py-1.5 rounded-full border border-brand-500/20 inline-block">
              Client Feedback
            </span>
            <h2 className="text-3xl font-extrabold text-white">Trusted by Active Seniors</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-card p-6 rounded-2xl border border-slate-700/80 space-y-4">
                <div className="flex text-amber-400 gap-1">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 italic">"{t.quote}"</p>
                <div className="pt-4 border-t border-slate-800">
                  <h4 className="text-sm font-bold text-white">{t.author}</h4>
                  <span className="text-xs text-slate-400">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-400 bg-brand-500/10 px-3.5 py-1.5 rounded-full border border-brand-500/20 inline-block">
            Got Questions?
          </span>
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-brand-400 shrink-0" />
                {faq.q}
              </h3>
              <p className="text-sm text-slate-300 pl-7">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
