const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('../models/Service');
const connectDB = require('../config/db');

dotenv.config();

const servicesData = [
  {
    title: 'Senior Wellness Consultation',
    description: 'Comprehensive health & vitality assessment designed specifically for seniors to enhance daily energy, joint flexibility, and overall well-being.',
    price: 80,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    category: 'Wellness',
  },
  {
    title: 'Physiotherapy',
    description: 'Targeted physical therapy sessions aimed at relieving chronic joint pain, improving spinal alignment, and restoring fluid body movement.',
    price: 120,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    category: 'Therapy',
  },
  {
    title: 'Mobility Assessment',
    description: 'Detailed analysis of posture, gait, muscle strength, and range of motion to identify potential movement limitations and build customized plans.',
    price: 95,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
    category: 'Assessment',
  },
  {
    title: 'Fall Prevention Program',
    description: 'Evidence-based training focusing on core stability, reflexive response, and environmental safety awareness to prevent slips and falls.',
    price: 110,
    duration: 50,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800',
    category: 'Prevention',
  },
  {
    title: 'Rehabilitation Session',
    description: 'Post-surgery and injury recovery program focused on safe, gradual muscle re-conditioning and pain-free movement restoration.',
    price: 130,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800',
    category: 'Rehabilitation',
  },
  {
    title: 'Yoga Therapy',
    description: 'Gentle, breath-centered yoga techniques tailored for seniors to enhance muscular endurance, mental calm, and body balance.',
    price: 75,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    category: 'Holistic',
  },
  {
    title: 'Balance Training',
    description: 'Specialized exercises targeting vestibular confidence, footwork coordination, and lower body strength for maximum stability.',
    price: 85,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800',
    category: 'Training',
  },
];

const seedServices = async () => {
  try {
    await connectDB();
    await Service.deleteMany({});
    const createdServices = await Service.insertMany(servicesData);
    console.log(`[Seed Services Success]: Seeded ${createdServices.length} Senior Wellness services.`);
    process.exit(0);
  } catch (error) {
    console.error(`[Seed Services Error]: ${error.message}`);
    process.exit(1);
  }
};

if (require.main === module) {
  seedServices();
}

module.exports = seedServices;
