import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, Globe, Linkedin, Menu, X, ArrowRight } from 'lucide-react';
import Image from 'next/image';

// --- Reusable Animated Section Component ---
// This component is a reusable wrapper for sections that adds a fade-in animation.
const AnimatedSection = ({ children, className = '', id = '' }) => {
  return (
    <motion.section
      id={id} // Added ID for navigation
      className={`py-20 md:py-28 px-6 ${className}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="container mx-auto max-w-6xl">
        {children}
      </div>
    </motion.section>
  );
};

// --- Navigation Component ---
// This component displays the navigation bar.
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = React.useRef(null);

  const navLinks = [
    { title: 'Philosophy', id: 'philosophy' },
    { title: 'Services', id: 'services' },
    { title: 'About', id: 'about' },
    { title: 'Contact', id: 'contact' },
  ];

  // --- FIX: This function handles the smooth scrolling ---
  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navHeight = navRef.current?.offsetHeight || 0;
      const top = element.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 bg-ivory-50/80 backdrop-blur-md border-b border-gray-900/10">
      <div className="container mx-auto max-w-6xl px-6 py-4 flex justify-between items-center">
        <a 
          href="#" 
          onClick={(e) => { 
            e.preventDefault(); 
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }} 
          className="text-xl font-bold text-gray-900 tracking-tight" 
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          JULIA INTERNATIONAL BUSINESS SOLUTIONS LLC
        </a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <button 
              key={link.title} 
              onClick={() => scrollToSection(link.id)} 
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              {link.title}
            </button>
          ))}
          <motion.button
            onClick={() => scrollToSection('contact')}
            className="ml-4 px-5 py-2 text-sm font-medium text-white bg-accent-gold rounded-full shadow-lg hover:bg-yellow-600 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book a Consultation
          </motion.button>
        </div>

        {/* Mobile Nav Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden fixed inset-0 z-40 bg-ivory-50 p-6 pt-24"
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col items-center space-y-8">
            {navLinks.map((link) => (
              <button 
                key={link.title} 
                onClick={() => scrollToSection(link.id)} 
                className="text-3xl font-medium text-gray-700 hover:text-gray-900"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {link.title}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full text-center px-5 py-4 text-lg font-medium text-white bg-accent-gold rounded-full shadow-lg hover:bg-yellow-600 transition-colors"
            >
              Book a Consultation
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

// --- Hero Section Component ---
// This component displays the main hero section with a background image and a call to action.
const HeroSection = () => {
  return (
    <section 
      id="hero"
      className="relative flex items-center justify-center min-h-screen pt-20 text-center text-white overflow-hidden"
    >
      {/* Background Image */}
      <Image 
        src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809" 
        alt="Abstract background" 
        className="object-cover z-0"
        fill
        priority
      />
      
      <div className="relative z-10 p-6 flex flex-col items-center">
        <motion.h1 
          className="text-4xl md:text-7xl font-bold text-gray-900 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Wealth Is Not Just an Asset.
          <br />
          It's a State of Well-Being.
        </motion.h1>
        <motion.p 
          className="mt-6 text-lg md:text-xl max-w-3xl text-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Julia Agnes Diakova guides discerning clients to invest in the
          intersection of personal longevity and meaningful wealth.
        </motion.p>
        <motion.a
          href="#philosophy"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-12 inline-flex items-center gap-3 px-8 py-4 bg-accent-gold text-white text-lg font-medium rounded-full shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.05, shadow: '0px 10px 20px rgba(0,0,0,0.15)' }}
        >
          Discover the Philosophy
          <ArrowRight className="h-5 w-5" />
        </motion.a>
      </div>
    </section>
  );
};

// --- Authority Bar Component ---
// This component displays the logos of publications where the business has been featured.
const AuthorityBar = () => {
  return (
    <section className="py-12 bg-ivory-50/50">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.h2 
          className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          As Featured In
        </motion.h2>
        <motion.div 
          className="flex justify-center space-x-10 items-center mt-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <span className="text-2xl font-bold text-gray-600 italic transition-transform duration-300 hover:scale-110">FORBES</span>
          <span className="text-2xl font-bold text-gray-600 italic transition-transform duration-300 hover:scale-110">GQ</span>
        </motion.div>
      </div>
    </section>
  );
};

// --- Philosophy Section Component ---
// This component displays the philosophy of the business.
const PhilosophySection = () => {
  return (
    <AnimatedSection id="philosophy" className="bg-white">
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            The Wealth Fund of Beauty and Joy
          </h2>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
            <p>
              {'I believe true wealth is a holistic measure of well-being. My work is dedicated to a single mission: to invest beautiful things that bring us joy into businesses that bring real value.'}
            </p>
            <p>
              &quot;We focus on opportunities in longevity, wellness, art, and human potential—ventures that enrich both the portfolio and the soul.&quot;
            </p>
            <p className="mt-8 text-lg font-medium text-gray-900">
              — Julia Agnes Diakova, MSc.
            </p>
          </div>
        </div>
        <Image 
          src="https://images.pexels.com/photos/6620858/pexels-photo-6620858.jpeg" 
          alt="Abstract art of gold and emerald green fluid" 
          className="w-full max-h-[500px] object-cover rounded-lg shadow-lg"
          width={800}
          height={500}
        />
      </div>
    </AnimatedSection>
  );
};

// --- Services Section Component ---
// This component displays the services offered.
const ServicesSection = () => {
  const services = [
    {
      icon: <Brain size={32} className="text-gray-900" />,
      title: "Longevity & Wellness Consulting",
      description: "Private advisory for HNWIs and families to navigate and access the global cutting-edge of longevity, healthcare, and personal wellness solutions."
    },
    {
      icon: <TrendingUp size={32} className="text-gray-900" />,
      title: "Strategic Investor Relations",
      description: "Connecting private capital with innovative, high-value businesses in the beauty, healthcare, and wellness sectors."
    },
    {
      icon: <Globe size={32} className="text-gray-900" />,
      title: "GCC Market Entry",
      description: "Expert guidance for world-class doctors, medical experts, and luxury wellness brands seeking to relocate and launch in the GCC region."
    }
  ];

  return (
    <AnimatedSection id="services" className="bg-ivory-50">
      <h2 className="text-3xl md:text-5xl font-bold text-gray-900 text-center">
        A Strategic Approach to Holistic Wealth
      </h2>
      <motion.div 
        className="mt-16 grid md:grid-cols-3 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.2 }}
      >
        {services.map((service, index) => (
          <motion.div 
            key={index} 
            className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
          >
            <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded-full mb-6">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
            <p className="text-gray-700">{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </AnimatedSection>
  );
};

// --- Expert Opinion Section ---
// This component displays an expert opinion from Julia Agnes Diakova.
const ExpertOpinionSection = () => (
  <AnimatedSection className="bg-white">
    <div className="container mx-auto px-6 max-w-3xl">
      <h3 className="text-center text-sm font-medium text-gray-500 uppercase tracking-widest">
        Expert Opinion
      </h3>
      <blockquote className="mt-8 text-center">
        <p className="text-2xl md:text-3xl font-medium text-gray-900 leading-snug" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          &quot;First, you have to define your go-to market strategy... Second, you have to do a thorough market research... Third, local market is different from a European one and you have to prepare an adaptive strategy...&quot;
        </p>
        <footer className="mt-6">
          <p className="text-lg font-medium text-gray-900">Julia Agnès Diakova, Founder & CEO</p>
          <p className="text-sm text-gray-600">Julia International Business Solutions</p>
        </footer>
      </blockquote>
    </div>
  </AnimatedSection>
);

// --- About Section Component ---
// This component displays information about Julia Agnes Diakova.
const AboutSection = () => {
  return (
    <AnimatedSection id="about" className="bg-ivory-50">
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <Image 
          src="https://media.licdn.com/dms/image/v2/D4E03AQG4ku9RK9VvMA/profile-displayphoto-crop_800_800/B4EZqEzBmSKYAI-/0/1763164560650?e=1764806400&v=beta&t=xtu6luCfftvUe3_mLuNgXNQKS2OGADwK0CeKFJygQ6c" 
          alt="Professional portrait of Julia Agnes Diakova" 
          className="w-full max-h-[500px] object-cover rounded-lg shadow-lg"
          width={500}
          height={500}
        />
        <div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            A Partner in Meaningful Innovation
          </h2>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
            <p>
              With a Master's Degree in International Business and a global network spanning luxury, healthcare, and finance, I act as a strategic partner for my clients.
            </p>
            <p>
              {'My background in high-level communications (Puig, Oris) and international business development allows me to build bridges that others don\'t see—connecting the right people to the right opportunities, all guided by a philosophy of purpose and beauty.'}
            </p>
          </div>
          <a 
            href="https://www.linkedin.com/in/agnesjd" 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center text-lg font-medium text-gray-900 group"
          >
            <span className="bg-left-bottom bg-gradient-to-r from-gray-900 to-gray-900 bg-[length:0%_2px] bg-no-repeat group-hover:bg-[length:100%_2px] transition-all duration-300 ease-out">
              View LinkedIn Profile
            </span>
            <Linkedin className="h-5 w-5 ml-2 text-gray-600 group-hover:text-gray-900 transition-colors" />
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
};

import { db } from '../lib/firebase';
import { collection, addDoc } from "firebase/firestore"; 

// --- Contact Section Component ---
// This component displays the contact information and a contact form.
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: 'Longevity & Wellness Consulting',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await addDoc(collection(db, "leads"), {
        ...formData,
        createdAt: new Date(),
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error("Error adding document: ", error);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatedSection id="contact" className="bg-gray-900 text-white">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Begin Your Journey
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Contact the office to schedule a private, confidential consultation. 
            My work begins with understanding your unique vision of wealth and well-being.
          </p>
          
          <div className="mt-10 space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Email</h3>
              <a 
                href="mailto:agnesjd.agnesjd@gmail.com" 
                className="block text-lg text-white hover:text-gray-300 transition-colors mt-2"
              >
                agnesjd.agnesjd@gmail.com
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Phone</h3>
              <a 
                href="tel:+971551547405" 
                className="block text-lg text-white hover:text-gray-300 transition-colors mt-2"
              >
                +971 55 1547405
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Connect</h3>
              <a 
                href="https://www.linkedin.com/in/agnesjd" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block text-lg text-white hover:text-gray-300 transition-colors mt-2"
              >
                LinkedIn Profile
              </a>
            </div>
             <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Location</h3>
              <p className="text-lg text-white mt-2">
                Dubai, United Arab Emirates
              </p>
            </div>
          </div>
        </div>
        
        {isSubmitted ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Thank You!</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Your message has been sent successfully. We will get back to you shortly.
            </p>
          </div>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <p className="text-red-500">{error}</p>}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300">Name</label>
              <input 
                type="text" 
                name="name" 
                id="name" 
                required
                className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-white" 
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
              <input 
                type="email" 
                name="email" 
                id="email" 
                required
                className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-white" 
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="interest" className="block text-sm font-medium text-gray-300">I am interested in...</label>
              <select 
                id="interest" 
                name="interest"
                className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-white"
                value={formData.interest}
                onChange={handleChange}
              >
                <option>Longevity & Wellness Consulting</option>
                <option>Strategic Investor Relations</option>
                <option>GCC Market Entry</option>
                <option>Other Inquiry</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
              <textarea 
                name="message" 
                id="message" 
                rows="4"
                className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-white"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <div>
              <motion.button
                type="submit"
                className="w-full px-8 py-4 text-lg font-medium text-white bg-accent-gold rounded-full shadow-lg hover:bg-yellow-600 transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Request Confidential Consultation'}
              </motion.button>
            </div>
          </form>
        )}
      </div>
    </AnimatedSection>
  );
};

// --- Footer Component ---
// This component displays the footer with copyright information.
const Footer = () => {
  return (
    <footer className="py-12 bg-white border-t border-gray-200">
      <div className="container mx-auto max-w-6xl px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Julia International Business Solutions LLC. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Dubai, United Arab Emirates
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Main Page Component ---
// This is the main component that brings all the sections together.
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      <Navbar />
      <main>
        <HeroSection />
        <AuthorityBar />
        <PhilosophySection />
        <ServicesSection />
        <ExpertOpinionSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}