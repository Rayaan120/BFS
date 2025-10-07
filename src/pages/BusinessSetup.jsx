import React from 'react';
import { motion } from 'framer-motion';
import { Building, FileText, Shield, Users, CheckCircle, ArrowRight, Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
const BusinessSetup = () => {
  const services = [
    {
      icon: Building,
      title: "Business Registration",
      description: "Complete incorporation services for all business types",
      features: ["LLC Formation", "Corporation Setup", "Partnership Registration", "DBA Filing"],
      
    },
    {
      icon: FileText,
      title: "Licensing & Permits",
      description: "Obtain all necessary licenses for your business operations",
      features: ["Business License", "Industry Permits", "Zoning Clearance", "Health Permits"],
      
    },
    {
      icon: Shield,
      title: "Compliance Management",
      description: "Ongoing compliance support and regulatory assistance",
      features: ["Annual Filings", "Tax Compliance", "Regulatory Updates", "Legal Monitoring"],
      
    },
    {
      icon: Users,
      title: "Business Consulting",
      description: "Strategic guidance for business growth and expansion",
      features: ["Business Planning", "Structure Optimization", "Growth Strategy", "Risk Assessment"],
      
    }
  ];

  const process = [
    {
      step: "01",
      title: "Initial Consultation",
      description: "We discuss your business goals and requirements in detail"
    },
    {
      step: "02",
      title: "Document Preparation",
      description: "Our experts prepare all necessary documentation and filings"
    },
    {
      step: "03",
      title: "Filing & Processing",
      description: "We handle all submissions and follow up with authorities"
    },
    {
      step: "04",
      title: "Completion & Support",
      description: "Receive your documents and ongoing compliance support"
    }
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
              Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">Business Setup</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Launch your business with confidence. Our comprehensive setup services handle every detail, 
              from incorporation to compliance, so you can focus on what matters most.
            </p>
            <Link to="/contact">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-8 py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-200 inline-flex items-center"
  >
    Get Started Today
    <ArrowRight className="h-5 w-5 ml-2" />
  </motion.button>
</Link>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Complete Business Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to establish and grow your business, backed by expert guidance and proven processes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 group"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Button where "Starting at" used to be */}
               {/* Button aligned to the left */}
<div className="flex justify-start mt-6">
   <Link to="/contact">
    <motion.button
      whileHover={{ scale: 1.05 }}
      className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200"
    >
      Learn More
    </motion.button>
  </Link>
</div>

              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Proven Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined approach that takes you from concept to compliance in the shortest time possible
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="relative text-center group"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-white">{item.step}</span>
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-200 to-cyan-200 transform translate-x-1/2"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-cyan-700">
        <div className="max-w-7xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Launch Your Business?</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Join thousands of successful businesses that chose BFS Legal for their setup needs. 
              Get started today with a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-8 py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-200 inline-flex items-center justify-center"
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

export default BusinessSetup;