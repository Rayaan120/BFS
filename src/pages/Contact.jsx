import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ChevronDown } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  // Chatbase bot loader
  useEffect(() => {
    if (document.getElementById("BCtbFD6-ddUfpo4BMU8U7")) return;

    const script = document.createElement("script");
    script.src = "https://www.chatbase.co/embed.min.js";
    script.id = "BCtbFD6-ddUfpo4BMU8U7"; // Replace with your actual bot ID if needed
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: [], // Multiple selection
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const toggleService = (service) => {
    setFormData((prev) => ({
      ...prev,
      service: prev.service.includes(service)
        ? prev.service.filter((s) => s !== service)
        : [...prev.service, service]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // 👇 Build EmailJS template params
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      services: formData.service.join(', '),
      message: formData.message,
    };

    // 👇 Replace with your own IDs from EmailJS dashboard
    emailjs
      .send('service_wpyjduc', 'template_1khl46h', templateParams, '_MaMl2caEo5gsW8HH')
      .then(() => {
        setIsSending(false);
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: [],
          message: ''
        });
        setTimeout(() => setIsSubmitted(false), 3000);
      })
      .catch((error) => {
        console.error('EmailJS Error:', error);
        setIsSending(false);
        alert('Error sending message. Please try again later.');
      });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+971 58 951 4368", "+971 50 394 3504"],
      color: "from-blue-600 to-cyan-500"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@businessfactoryservices.com"],
      color: "from-cyan-600 to-blue-600"
    },
    {
      icon: MapPin,
      title: "Office",
      details: ["Suite M 07, Al Shraifi Center 01, Zaa’beel Road, Dubai, UAE"],
      color: "from-blue-700 to-cyan-600"
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Fri: 9AM-6PM", "Sat: 9AM-7PM"],
      color: "from-cyan-700 to-blue-700"
    }
  ];

  const services = [
    "Business Registration",
    "Visa Services",
    "Legal Consultation",
    "Document Services",
    "Compliance Support",
    "Other"
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">Touch</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Ready to start your legal journey? Contact our expert team for personalized consultation 
              and discover how we can help achieve your goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
  <div className="max-w-7xl mx-auto px-6">
    <div className="grid lg:grid-cols-2 gap-16 justify-center items-start">
      
      {/* Contact Form */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="bg-white rounded-3xl p-8 shadow-lg border border-blue-100 w-full max-w-lg mx-auto"
      >
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600">Thank you for contacting us. We'll be in touch soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="+971 50 123 4567"
                      />
                    </div>

                    {/* Multi-select dropdown */}
                    <div ref={dropdownRef} className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Service Needed</label>
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="w-full flex justify-between items-center px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                      >
                        <span>
                          {formData.service.length > 0
                            ? formData.service.join(', ')
                            : 'Select a service'}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {isDropdownOpen && (
                        <div className="absolute mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-20 max-h-60 overflow-auto">
                          {services.map((service) => (
                            <label
                              key={service}
                              className="flex items-center px-4 py-2 hover:bg-blue-50 cursor-pointer space-x-2"
                            >
                              <input
                                type="checkbox"
                                checked={formData.service.includes(service)}
                                onChange={() => toggleService(service)}
                                className="text-blue-600 focus:ring-blue-500 rounded"
                              />
                              <span className="text-gray-800">{service}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Tell us about your needs..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isSending}
                    className={`w-full bg-gradient-to-r from-blue-700 to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
                      isSending ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-xl hover:from-blue-600 hover:to-cyan-500'
                    }`}
                  >
                    <Send className="h-5 w-5" />
                    <span>{isSending ? 'Sending…' : 'Send Message'}</span>
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Contact Info Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
                <p className="text-gray-600 mb-8">
                  Multiple ways to reach our expert team. We're here to help you succeed.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg border border-blue-100 hover:border-blue-200 transition-all duration-200"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${info.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <info.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-600">{detail}</p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Emergency Contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-6 text-white"
              >
                <h3 className="text-xl font-bold mb-2">Urgent Legal Assistance</h3>
                <p className="text-blue-100 mb-4">Need immediate help? Our emergency line is available 24/7.</p>
                <div className="text-2xl font-bold">+971 58 951 4368</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    



      {/* Map Section */}
{/* Map Section */}
<section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-center mb-12"
    >
      <h2 className="text-4xl font-bold text-gray-900 mb-4">Visit Our Office</h2>
      <p className="text-xl text-gray-600">
        Conveniently located in the heart of Dubai’s business district
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 border border-blue-100"
    >
      {/* ✅ Clickable Google Map */}
      <a
        href="https://maps.app.goo.gl/6YnyfGigSbg2BUpn9"
        target="_blank"
        rel="noopener noreferrer"
        className="block aspect-video rounded-2xl overflow-hidden border border-blue-200 shadow-md hover:shadow-xl transition-shadow duration-300"
      >
        <iframe
          title="Business Factory Services Location"
          src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d115480.39476227383!2d55.22424826874326!3d25.24492864238561!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x3e5f42d648c04a5d%3A0x6a1448415efbc40!2sKuwait%20Street%2C%20Al%20Shraifi%2C%20Mezanine%20floor%2C%20M%2007%20-%20Dubai!3m2!1d25.2449515!2d55.306649799999995!5e0!3m2!1sen!2sae!4v1759609455568!5m2!1sen!2sae"
          width="100%"
          height="100%"
          style={{ border: 0, pointerEvents: "none" }} // prevent iframe click so outer link works
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </a>
    </motion.div>
  </div>
   <a
  href="https://wa.me/971589514368"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-20 right-4 bg-green-500 hover:bg-green-600 text-white rounded-full p-3 shadow-lg flex items-center justify-center z-50 transition-colors duration-300"
  aria-label="Chat on WhatsApp"
>
  <FaWhatsapp className="h-6 w-6" />
</a>

</section>


    </div>
  );
};

export default Contact;