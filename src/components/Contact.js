import React, { useState } from 'react';
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  PaperAirplaneIcon 
} from '@heroicons/react/24/outline';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: EnvelopeIcon,
      label: "Email",
      value: "cybermiracles@example.com",
      link: "mailto:cybermiracles@example.com"
    },
    {
      icon: PhoneIcon,
      label: "Phone",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: MapPinIcon,
      label: "Location",
      value: "Virtual Learning Platform",
      link: "#"
    }
  ];

  const socialLinks = [
    {
      name: "Facebook",
      url: "#",
      icon: "📘"
    },
    {
      name: "LinkedIn",
      url: "#",
      icon: "💼"
    },
    {
      name: "Twitter",
      url: "#",
      icon: "🐦"
    },
    {
      name: "GitHub",
      url: "#",
      icon: "🐙"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-cyber-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-6">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Have questions about our courses or services? We'd love to hear from you. 
            Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="cyber-card bg-cyber-light-gray p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue transition-colors duration-200"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue transition-colors duration-200"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue transition-colors duration-200 resize-none"
                  placeholder="Tell us about your inquiry..."
                />
              </div>

              <button
                type="submit"
                className="cyber-button w-full bg-gradient-to-r from-cyber-blue to-cyber-green text-black font-bold py-4 px-6 rounded-lg hover:scale-105 transition-transform duration-200 flex items-center justify-center"
              >
                <PaperAirplaneIcon className="w-5 h-5 mr-2" />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="cyber-card bg-cyber-light-gray p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyber-blue to-cyber-green rounded-full flex items-center justify-center mr-4">
                        <IconComponent className="w-6 h-6 text-black" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">{info.label}</p>
                        <a
                          href={info.link}
                          className="text-white hover:text-cyber-blue transition-colors duration-200"
                        >
                          {info.value}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Social Media */}
            <div className="cyber-card bg-cyber-light-gray p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-white mb-6">Follow Us</h3>
              
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="flex items-center p-4 bg-cyber-dark rounded-lg hover:bg-cyber-gray transition-colors duration-200 group"
                  >
                    <span className="text-2xl mr-3">{social.icon}</span>
                    <span className="text-white group-hover:text-cyber-blue transition-colors duration-200">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <div className="cyber-card bg-cyber-light-gray p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-white mb-6">Support Hours</h3>
              
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
              
              <p className="text-sm text-gray-400 mt-4">
                * All times are in Eastern Standard Time (EST)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 