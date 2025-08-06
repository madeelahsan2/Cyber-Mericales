import React from 'react';
import { 
  AcademicCapIcon, 
  QuestionMarkCircleIcon, 
  FlagIcon, 
  MegaphoneIcon 
} from '@heroicons/react/24/outline';

const Services = () => {
  const services = [
    {
      icon: AcademicCapIcon,
      title: "Cybersecurity Courses",
      description: "Comprehensive online courses covering network security, ethical hacking, and digital forensics.",
      color: "cyber-blue"
    },
    {
      icon: QuestionMarkCircleIcon,
      title: "Quizzes & Tests",
      description: "Interactive assessments to test your knowledge and track your learning progress.",
      color: "cyber-green"
    },
    {
      icon: FlagIcon,
      title: "Capture the Flag (CTF)",
      description: "Hands-on challenges and competitions to practice real-world security scenarios.",
      color: "cyber-purple"
    },
    {
      icon: MegaphoneIcon,
      title: "Awareness Campaigns",
      description: "Educational initiatives to promote cybersecurity awareness in communities.",
      color: "cyber-blue"
    }
  ];

  return (
    <section id="services" className="py-20 bg-cyber-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-6">
            <span className="gradient-text">Our Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We offer a comprehensive suite of cybersecurity education services designed 
            to equip you with the skills needed in today's digital landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="cyber-card bg-cyber-light-gray p-6 rounded-lg text-center group">
                {/* Icon */}
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-${service.color} to-${service.color === 'cyber-blue' ? 'cyber-green' : 'cyber-blue'} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-black" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
                
                {/* Hover effect border */}
                <div className="mt-6 pt-4 border-t border-gray-700">
                  <div className={`w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-${service.color} to-${service.color === 'cyber-blue' ? 'cyber-green' : 'cyber-blue'} transition-all duration-300`}></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-cyber-gray p-8 rounded-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Why Choose Our Services?
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-cyber-blue rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">✓</span>
                </div>
                <h4 className="font-semibold text-white mb-2">Expert Instructors</h4>
                <p className="text-gray-400">Learn from industry professionals with real-world experience</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-cyber-green rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">✓</span>
                </div>
                <h4 className="font-semibold text-white mb-2">Hands-on Practice</h4>
                <p className="text-gray-400">Apply your knowledge through practical exercises and labs</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-cyber-purple rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">✓</span>
                </div>
                <h4 className="font-semibold text-white mb-2">Flexible Learning</h4>
                <p className="text-gray-400">Study at your own pace with 24/7 access to materials</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services; 