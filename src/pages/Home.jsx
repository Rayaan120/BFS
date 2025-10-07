import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, CheckCircle, Users, Award, Clock, Shield, FileText, ClipboardCheck, CreditCard, Receipt, Handshake, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const reviews = [
    {
      name: "Mohammed Ahmed Al Mazrouei",
      rating: 5,
      text: "Exceptional service for our business incorporation. The team handled everything professionally and efficiently.",
      date: "2 weeks ago"
    },
    {
      name: "Khalifa Saeed Al Mansoori",
      rating: 5,
      text: "Outstanding visa consultation services. They guided us through the entire process seamlessly.",
      date: "1 month ago"
    },
    {
      name: "Sultan Rashid Al Nuaimi",
      rating: 5,
      text: "Professional, reliable, and knowledgeable. Highly recommend for any legal documentation needs.",
      date: "3 weeks ago"
    },
    {
  name: "Aisha Mohammed Al Suwaidi",
  rating: 5,
  text: "Impressive experience from start to finish. The staff made our company setup quick and completely hassle-free.",
  date: "2 weeks ago"
},
{
  name: "Fatma Khalid Al Mehairi",
  rating: 5,
  text: "Amazing support with our visa process. Every step was clearly explained, and the turnaround time was excellent.",
  date: "1 month ago"
},
{
  name: "Maryam Saeed Al Dhaheri",
  rating: 5,
  text: "Extremely professional and attentive team. Their expertise made our paperwork process smooth and stress-free.",
  date: "3 weeks ago"
}

  ];

  const stats = [
    { number: "4,500+", label: "Clients Served" },
    { number: "98%", label: "Success Rate" },
    { number: "20+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section - Unique Diagonal Layout */}
    <section
  className="relative flex items-center justify-center overflow-hidden"
  style={{
    height: '100vh',
    minHeight: '-webkit-fill-available',
    position: 'relative',
  }}
>
  {/* Background video */}
  <video
    src="/videos/dubai-skyline.mp4"
    autoPlay
    loop
    muted
    playsInline
    preload="auto"
    className="absolute top-1/2 left-1/2 object-cover"
    style={{
      width: '100%',
      height: '100%',
      minWidth: '100%',
      minHeight: '100%',
      transform: 'translate(-50%, -50%) scale(1.3)', // <— THIS IS THE FIX
      objectFit: 'cover',
    }}
  />

  <div className="absolute inset-0 bg-black/30"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
    {/* Hero text content */}
    <div className="text-white text-center lg:text-left">
      <div className="inline-flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
        <Award className="h-4 w-4 mr-2" />
        Trusted Legal Partners Since 2006
      </div>

     <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold leading-tight mb-6">
  <span className="block">Premium</span>
  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
    Legal Solutions
  </span>
</h1>


      <p className="text-lg sm:text-xl text-blue-100 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
        Expert business documentation, visa services, and legal consultation
        tailored for your success. We transform complex legal processes into
        simple solutions.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
        <Link
          to="/contact"
          className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-200"
        >
          Start Your Journey
          <ArrowRight className="h-5 w-5 ml-2" />
        </Link>
        <Link
          to="/services"
          className="border-2 border-white/30 hover:border-white/50 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-semibold flex items-center justify-center backdrop-blur-sm transition-all duration-200"
        >
          Explore Services
        </Link>
      </div>
    </div>
  </div>
</section>



      {/* Stats Section */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-cyan-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview - Unique Card Layout */}
{/* Services Preview - Unified Gradient for All Cards */}
<section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
  <div className="max-w-7xl mx-auto px-6">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
        Our Premium Services
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Comprehensive legal and business solutions designed to accelerate your success
      </p>
    </motion.div>

    <div className="grid lg:grid-cols-2 gap-8">
      {/* PRO Business Services */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        whileHover={{ y: -5 }}
        className="group relative bg-gradient-to-br from-blue-700 to-cyan-600 rounded-3xl p-8 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-cyan-500/50 group-hover:from-blue-500/50 group-hover:to-cyan-400/50 transition-all duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <Users className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold mb-4">PRO Business Services</h3>
          <p className="text-blue-100 mb-6">
            Complete business setup, incorporation, licensing, and compliance services 
            to establish your business with confidence.
          </p>
          <ul className="space-y-2 mb-8">
            {["Business Registration", "License Applications", "Tax Planning", "Legal Compliance"].map((item) => (
              <li key={item} className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-cyan-300" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/business-setup"
            className="inline-flex items-center text-cyan-300 hover:text-cyan-200 font-medium"
          >
            Learn More <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </motion.div>

      {/* Visa Services */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        whileHover={{ y: -5 }}
        className="group relative bg-gradient-to-br from-blue-700 to-cyan-600 rounded-3xl p-8 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-cyan-500/50 group-hover:from-blue-500/50 group-hover:to-cyan-400/50 transition-all duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <Shield className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Visa Services</h3>
          <p className="text-blue-100 mb-6">
            Expert visa consultation and application services for business, 
            investment, and personal immigration needs.
          </p>
          <ul className="space-y-2 mb-8">
            {["Visa Applications", "Documentation", "Interview Prep", "Status Updates"].map((item) => (
              <li key={item} className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-cyan-300" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/services"
            className="inline-flex items-center text-cyan-300 hover:text-cyan-200 font-medium"
          >
            Learn More <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </motion.div>

      {/* Legal Documentation */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        whileHover={{ y: -5 }}
        className="group relative bg-gradient-to-br from-blue-700 to-cyan-600 rounded-3xl p-8 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-cyan-500/50 group-hover:from-blue-500/50 group-hover:to-cyan-400/50 transition-all duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <FileText className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Legal Documentation</h3>
          <p className="text-blue-100 mb-6">
            Preparation and processing of all required legal documents for smooth operations.
          </p>
          <Link to="/services" className="inline-flex items-center text-cyan-300 hover:text-cyan-200 font-medium">
            Learn More <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </motion.div>

      {/* Documents Clearing */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        whileHover={{ y: -5 }}
        className="group relative bg-gradient-to-br from-blue-700 to-cyan-600 rounded-3xl p-8 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-cyan-500/50 group-hover:from-blue-500/50 group-hover:to-cyan-400/50 transition-all duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <ClipboardCheck className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Documents Clearing</h3>
          <p className="text-blue-100 mb-6">
            Fast and reliable clearing of all types of business and legal documents efficiently.
          </p>
          <Link to="/services" className="inline-flex items-center text-cyan-300 hover:text-cyan-200 font-medium">
            Learn More <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </motion.div>

      {/* Bank Account Opening */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        whileHover={{ y: -5 }}
        className="group relative bg-gradient-to-br from-blue-700 to-cyan-600 rounded-3xl p-8 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-cyan-500/50 group-hover:from-blue-500/50 group-hover:to-cyan-400/50 transition-all duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <CreditCard className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Bank Account Opening</h3>
          <p className="text-blue-100 mb-6">
            Hassle-free assistance in opening corporate and personal bank accounts.
          </p>
          <Link to="/services" className="inline-flex items-center text-cyan-300 hover:text-cyan-200 font-medium">
            Learn More <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </motion.div>

      {/* VAT Certification */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        whileHover={{ y: -5 }}
        className="group relative bg-gradient-to-br from-blue-700 to-cyan-600 rounded-3xl p-8 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-cyan-500/50 group-hover:from-blue-500/50 group-hover:to-cyan-400/50 transition-all duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <Receipt className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold mb-4">VAT Certification</h3>
          <p className="text-blue-100 mb-6">
            End-to-end VAT registration and certification services for businesses.
          </p>
          <Link to="/services" className="inline-flex items-center text-cyan-300 hover:text-cyan-200 font-medium">
            Learn More <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </motion.div>

      {/* Reliable Local Sponsors */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        whileHover={{ y: -5 }}
        className="group relative bg-gradient-to-br from-blue-700 to-cyan-600 rounded-3xl p-8 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-cyan-500/50 group-hover:from-blue-500/50 group-hover:to-cyan-400/50 transition-all duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <Handshake className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Reliable Local Sponsors</h3>
          <p className="text-blue-100 mb-6">
            Trusted sponsorship solutions to support your business establishment in the region.
          </p>
          <Link to="/services" className="inline-flex items-center text-cyan-300 hover:text-cyan-200 font-medium">
            Learn More <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </motion.div>

      {/* Labour Emigration */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        whileHover={{ y: -5 }}
        className="group relative bg-gradient-to-br from-blue-700 to-cyan-600 rounded-3xl p-8 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-cyan-500/50 group-hover:from-blue-500/50 group-hover:to-cyan-400/50 transition-all duration-300"></div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
            <Globe className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Labour Emigration</h3>
          <p className="text-blue-100 mb-6">
            Comprehensive support for labor emigration processes and workforce relocation.
          </p>
          <Link to="/services" className="inline-flex items-center text-cyan-300 hover:text-cyan-200 font-medium">
            Learn More <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </motion.div>
    </div>
  </div>
</section>



     {/* Google Reviews Section - Free Flowing Side Scroll */}
<section className="relative py-24 bg-gradient-to-br from-blue-50 to-cyan-50 overflow-hidden">
  <div className="max-w-7xl mx-auto px-6 text-center mb-12">
    <div className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
      <Star className="h-4 w-4 mr-2 fill-current" />
      4.9/5 Average Rating
    </div>
    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
      What Our Clients Say
    </h2>
    <p className="text-xl text-gray-600">
      Join thousands of satisfied clients who trust us with their legal needs
    </p>
  </div>

  {/* Infinite Scroll Container */}
  <div className="relative overflow-hidden">
    <motion.div
      className="flex space-x-6"
      animate={{ x: ["0%", "-100%"] }}
      transition={{
        ease: "linear",
        duration: 40, // adjust speed
        repeat: Infinity,
      }}
    >
      {/* Duplicate reviews twice for seamless loop */}
      {[...reviews, ...reviews].map((review, index) => (
        <div
          key={index}
          className="flex-shrink-0 w-[350px] bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-md border border-blue-100"
        >
          <div className="flex items-center space-x-1 mb-4">
            {[...Array(review.rating)].map((_, i) => (
              <Star
                key={i}
                className="h-5 w-5 text-yellow-400 fill-current"
              />
            ))}
          </div>
          <p className="text-gray-700 mb-6 italic">“{review.text}”</p>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-gray-900">
                {review.name}
              </div>
              <div className="text-sm text-gray-500">{review.date}</div>
            </div>
            <span className="text-2xl">💬</span>
          </div>
        </div>
      ))}
    </motion.div>

    {/* Gradient fade edges */}
    <div className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-blue-50 to-transparent pointer-events-none"></div>
    <div className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-cyan-50 to-transparent pointer-events-none"></div>
  </div>

  {/* CTA */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 }}
    className="text-center mt-16"
  >
    <Link
      to="/contact"
      className="inline-flex items-center bg-gradient-to-r from-blue-700 to-cyan-600 hover:from-blue-600 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
    >
      Start Your Success Story
      <ArrowRight className="h-5 w-5 ml-2" />
    </Link>
  </motion.div>
</section>

    </div>
  );
};

export default Home;