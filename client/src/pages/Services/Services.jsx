import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import Loader from '../../components/Loader/Loader';
import { serviceService } from '../../services/serviceService';
import { useBookings } from '../../hooks/useBookings';
import { SERVICE_CATEGORIES } from '../../utils/constants';
import { Search, Filter, Sparkles } from 'lucide-react';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { setSelectedService } = useBookings();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const res = await serviceService.getServices(selectedCategory, searchQuery);
        if (res.success) {
          setServices(res.services);
        }
      } catch (err) {
        console.error('Error fetching services:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [selectedCategory, searchQuery]);

  const handleSelectService = (service) => {
    setSelectedService(service);
    navigate('/book-slot');
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Senior Healthcare Programs</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white">Our Specialized Services</h1>
          <p className="text-slate-300 text-base">
            Explore our clinically proven senior rehabilitation, balance training, fall prevention, and mobility programs.
          </p>
        </div>

        {/* Filters & Search Bar */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search programs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-brand-400"
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 self-start sm:self-auto">
              <Filter className="w-4 h-4 text-brand-400" />
              Filter by Category
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-brand-500 text-slate-950 shadow-md shadow-brand-500/20'
                    : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        {loading ? (
          <Loader text="Loading wellness programs..." />
        ) : services.length === 0 ? (
          <div className="glass-card p-12 rounded-2xl text-center text-slate-400 space-y-3">
            <p className="text-base font-semibold">No services found matching your filter criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-brand-500 text-slate-950 font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
                onSelect={handleSelectService}
              />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Services;
