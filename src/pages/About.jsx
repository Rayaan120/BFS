
import React, { useState, useEffect } from "react";

import { motion, AnimatePresence } from 'framer-motion';
import { Users, Award, Target, Heart, CheckCircle, Star, Clock } from 'lucide-react';
import {ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";


const About = () => {
   const journeySlides = [
    "/images/journey1.png",
    "/images/journey2.png",
    "/images/journey3.png",
  ];

  const [index, setIndex] = useState(0);

  // Auto play every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % journeySlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % journeySlides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + journeySlides.length) % journeySlides.length);
  };
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We deliver exceptional results through meticulous attention to detail and unwavering commitment to quality."
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "Our transparent approach and ethical practices have built lasting trust with clients worldwide."
    },
    {
      icon: Users,
      title: "Client-Centric",
      description: "Every solution is tailored to your unique needs, ensuring personalized service and optimal outcomes."
    }
  ];

  const achievements = [
    { number: "2500+", label: "Successful Cases" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "10+", label: "Years of Excellence" },
    { number: "50+", label: "Expert Team Members" }

  
  ];
   const team = [
    {
      name: "Sha Mohammed",
      role: "Senior Legal Consultant",
      image: "/images/sha.png",
    },
    {
      name: "Mohammed Abdulla Buhussain Alfalasi",
      role: "Visa Specialist",
      image: "/images/ameer.png",
    },
   
   ];
  
  return (
    <div className="pt-20">
      {/* Hero Section */}
     <section className="relative py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                BFS Legal
              </span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              A decade of excellence in legal services, business documentation,
              and visa consultation. We transform complex legal challenges into
              streamlined solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      {/* Left Column - Text */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-2xl blur opacity-20"></div>
          <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
            <Award className="h-12 w-12 text-blue-600 mb-6" />
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Journey
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Founded in 2006, BFS Legal began with a simple mission: to
              make complex legal processes accessible and efficient for
              businesses and individuals alike. What started as a small
              consultancy has grown into a comprehensive legal services
              firm.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Today, we're proud to serve over 4,500 clients worldwide,
              maintaining our commitment to excellence, integrity, and
              personalized service that sets us apart in the industry.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Right Column - Static Image */}
     {/* Right Column - Static Image */}
<motion.div
  initial={{ opacity: 0, x: 30 }}
  whileInView={{ opacity: 1, x: 0 }}
>
  <div className="relative w-full max-w-lg mx-auto overflow-hidden rounded-2xl shadow-lg bg-white flex justify-center items-center p-6">
    <img
      src="/images/logo1.png"
      alt="BFS Legal Office"
      className="w-full max-w-xs h-auto object-contain"
    />
  </div>
</motion.div>

    </div>
  </div>
</section>


      {/* Values Section - Timeline Layout */}
<section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
  <div className="max-w-5xl mx-auto px-6">
    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-center mb-20"
    >
      <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
        Our Core Values
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        The principles that guide every decision and drive our commitment to exceptional service
      </p>
    </motion.div>

    {/* Timeline */}
    <div className="relative border-l-4 border-gradient-to-b from-blue-600 to-cyan-500">
      {values.map((value, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.2 }}
          className="mb-12 ml-10 relative"
        >
          {/* Icon Bubble */}
          <div className="absolute -left-14 top-0 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg">
            <value.icon className="h-6 w-6 text-white" />
          </div>

          {/* Content */}
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {value.title}
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {value.description}
          </p>
        </motion.div>
      ))}
    </div>
  </div>

  {/* Decorative gradient glow */}
  <div className="absolute top-20 right-20 w-72 h-72 bg-cyan-300/30 rounded-full blur-3xl"></div>
  <div className="absolute bottom-10 left-20 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl"></div>
</section>


      {/* Team Section */}
     <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Expert Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our diverse team of legal experts, business consultants, and visa
              specialists bring decades of combined experience to serve your
              needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center items-center max-w-4xl mx-auto">
  {team.map((member, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl shadow-lg"
    >
      {/* Team Member Image */}
      <img
        src={member.image}
        alt={member.name}
        className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
      />

      {/* Overlay with name/role */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent"></div>
      <div className="absolute bottom-6 left-6 text-white">
        <div className="text-xl font-bold">{member.name}</div>
        <div className="text-blue-200">{member.role}</div>
      </div>
    </motion.div>
  ))}
</div>

   
        </div>
      </section>
    <section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-12 border border-blue-100"
    >
      <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
        Ready to Get Started?
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
        Contact us today for a free consultation and let our experts guide you through your legal journey.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {/* Free Consultation → /contact */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/contact"
            className="bg-gradient-to-r from-blue-700 to-cyan-600 hover:from-blue-600 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 inline-flex items-center justify-center"
          >
            <Clock className="h-5 w-5 mr-2" />
            Free Consultation
          </Link>
        </motion.div>

        {/* View All Services → /services */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/services"
            className="border-2 border-blue-600 hover:border-blue-700 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 inline-flex items-center justify-center"
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </motion.div>
  </div>
</section>

    </div>
  );
};

export default About;