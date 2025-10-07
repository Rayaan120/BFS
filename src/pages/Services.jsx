import React from 'react';
import { motion } from 'framer-motion';
import { Plane, FileText, Users, Shield, Globe, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const visaServices = [
    {
      title: "Business Visa",
      description: "Professional visa services for business travelers and entrepreneurs",
      features: ["B-1/B-2 Visas", "Investor Visas", "Work Permits", "Document Review"],
      icon: Users,
      color: "from-blue-600 to-cyan-500"
    },
    {
      title: "Immigration Support",
      description: "Comprehensive immigration assistance and family reunification",
      features: [
    "Family Sponsorship Visas",
    "Residence Visa Applications",
    "Employment Visa Assistance",
    "Status Adjustment & Renewals"
  ],
      icon: Globe,
      color: "from-cyan-600 to-blue-600"
    },
    {
      title: "Documentation",
      description: "Expert document preparation and verification services",
      features: ["Document Translation", "Apostille Services", "Notarization", "Authentication"],
      icon: FileText,
      color: "from-blue-700 to-cyan-600"
    }
  ];

  const legalServices = [
    {
      title: "Contract Drafting",
      description: "Professional contract preparation and review services",
      icon: FileText
    },
    {
      title: "Legal Consultation",
      description: "Expert legal advice for business and personal matters",
      icon: Users
    },
    {
      title: "Compliance Services",
      description: "Ongoing compliance monitoring and regulatory support",
      icon: Shield
    },
    {
      title: "Document Services",
      description: "Comprehensive document preparation and filing",
      icon: FileText
    }
  ];

  const benefits = [
    "Expert Legal Team",
    "Fast Processing Times",
    "Transparent Pricing",
    "24/7 Support",
    "Success Guarantee",
    "Confidential Service"
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-blue-500/20 to-cyan-300/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white"
          >
            <h1 className="text-[2.75rem] sm:text-5xl lg:text-6xl font-bold mb-6 leading-snug pt-4">
  Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">Legal Services</span>
</h1>

            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
              From visa applications to business documentation, we provide expert legal services 
              tailored to your specific needs with guaranteed results.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium"
                >
                  {benefit}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Visa Services Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Plane className="h-4 w-4 mr-2" />
              Visa & Immigration Services
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Expert Visa Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Navigate the complex world of immigration with our experienced team of visa specialists
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {visaServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className={`w-full bg-gradient-to-r ${service.color} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2`}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Legal Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Additional Legal Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive legal support for all your business and personal needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {legalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border border-blue-100 hover:border-blue-200 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-cyan-700">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16 text-white"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">How We Work</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Our streamlined process ensures efficient handling of your legal needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Free initial consultation to understand your needs" },
              { step: "02", title: "Documentation", desc: "Prepare and review all necessary documents" },
              { step: "03", title: "Processing", desc: "Handle submissions and follow-up communications" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="text-center text-white"
              >
                <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-white/20">
                  <span className="text-2xl font-bold">{item.step}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-blue-100">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-12 border border-blue-100"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Contact us today for a free consultation and let our experts guide you through your legal journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              
             <Link to="/contact">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-gradient-to-r from-blue-700 to-cyan-600 hover:from-blue-600 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 inline-flex items-center justify-center"
  >
    <Clock className="h-5 w-5 mr-2" />
    Free Consultation
  </motion.button>
</Link>
             
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;