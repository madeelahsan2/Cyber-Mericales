import React from 'react';
import { 
  LightBulbIcon, 
  EyeIcon, 
  UserCircleIcon 
} from '@heroicons/react/24/outline';

const About = () => {
  // Placeholder founders data
  const founders = [
    {
      name: "Alex Chen",
      role: "Lead Security Researcher",
      avatar: "AC",
      bio: "10+ years in cybersecurity, former penetration tester at Fortune 500 companies."
    },
    {
      name: "Sarah Rodriguez",
      role: "CTF Champion & Instructor",
      avatar: "SR",
      bio: "Multiple CTF competition winner, specializes in reverse engineering and forensics."
    },
    {
      name: "Marcus Johnson",
      role: "Network Security Expert",
      avatar: "MJ",
      bio: "Certified CISSP, CISM with expertise in network defense and incident response."
    }
  ];

  return (
    <section id="about" className="py-20 bg-cyber-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-6">
            <span className="gradient-text">About Cyber Miracles</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We are passionate about democratizing cybersecurity education and creating 
            the next generation of cyber defenders.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Mission */}
          <div className="cyber-card bg-cyber-light-gray p-8 rounded-lg">
            <div className="flex items-center mb-6">
              <LightBulbIcon className="w-12 h-12 text-cyber-blue mr-4" />
              <h3 className="text-2xl font-bold text-cyber-blue">Our Mission</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              To educate and empower individuals through engaging, practical cybersecurity content. 
              We believe that everyone deserves access to quality security education, regardless of 
              their background or experience level. Our mission is to bridge the cybersecurity 
              skills gap by providing hands-on, real-world training that prepares students for 
              the challenges of tomorrow's digital landscape.
            </p>
          </div>

          {/* Vision */}
          <div className="cyber-card bg-cyber-light-gray p-8 rounded-lg">
            <div className="flex items-center mb-6">
              <EyeIcon className="w-12 h-12 text-cyber-green mr-4" />
              <h3 className="text-2xl font-bold text-cyber-green">Our Vision</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              A secure digital future through awareness and skill-building. We envision a world 
              where cybersecurity knowledge is accessible to all, where individuals and organizations 
              are equipped with the tools and knowledge to protect themselves in an increasingly 
              complex digital environment. Through education, we aim to create a more resilient 
              and secure cyberspace for future generations.
            </p>
          </div>
        </div>

        {/* Organization Description */}
        <div className="text-center mb-20">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-8 text-white">Who We Are</h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Cyber Miracles was founded by a team of cybersecurity professionals who recognized 
              the growing need for accessible, high-quality security education. We combine years 
              of industry experience with innovative teaching methodologies to create an engaging 
              learning experience that goes beyond traditional classroom settings.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Our platform offers a unique blend of theoretical knowledge and practical application, 
              featuring interactive courses, hands-on labs, and real-world scenarios that prepare 
              students for actual cybersecurity challenges. We're committed to staying at the 
              forefront of security trends and continuously updating our curriculum to reflect 
              the latest threats and defense strategies.
            </p>
          </div>
        </div>

        {/* Founders Section */}
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-12 text-white">Meet Our Founders</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {founders.map((founder, index) => (
              <div key={index} className="cyber-card bg-cyber-light-gray p-6 rounded-lg">
                {/* Avatar */}
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-cyber-blue to-cyber-green rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-black">{founder.avatar}</span>
                </div>
                
                {/* Founder Info */}
                <h4 className="text-xl font-bold text-white mb-2">{founder.name}</h4>
                <p className="text-cyber-blue font-medium mb-4">{founder.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{founder.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 