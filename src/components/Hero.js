import React from 'react';
import { 
  ShieldCheckIcon, 
  AcademicCapIcon, 
  UserGroupIcon 
} from '@heroicons/react/24/outline';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-dark via-cyber-darker to-cyber-dark">
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-cyber-blue rounded-full animate-pulse-slow"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-cyber-green rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-cyber-purple rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-2 h-2 bg-cyber-blue rounded-full animate-pulse-slow"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #00d4ff 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Tagline */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-cyber font-bold leading-tight">
              <span className="gradient-text">Cyber Miracles</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 font-light">
              Empowering the Next Generation of Cyber Warriors
            </p>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Master the art of cybersecurity through our comprehensive online courses, 
            interactive quizzes, and hands-on capture the flag challenges. 
            Join thousands of students building a secure digital future.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="cyber-button bg-gradient-to-r from-cyber-blue to-cyber-green text-black font-bold py-4 px-8 rounded-lg text-lg hover:scale-105 transition-transform duration-200 shadow-lg">
              <AcademicCapIcon className="inline-block w-6 h-6 mr-2" />
              Explore Courses
            </button>
            <button className="cyber-button border-2 border-cyber-blue text-cyber-blue font-bold py-4 px-8 rounded-lg text-lg hover:bg-cyber-blue hover:text-black transition-all duration-200">
              <UserGroupIcon className="inline-block w-6 h-6 mr-2" />
              Join Us
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <ShieldCheckIcon className="w-12 h-12 text-cyber-blue" />
              </div>
              <h3 className="text-3xl font-bold text-cyber-blue">100+</h3>
              <p className="text-gray-400">Students Trained</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <AcademicCapIcon className="w-12 h-12 text-cyber-green" />
              </div>
              <h3 className="text-3xl font-bold text-cyber-green">50+</h3>
              <p className="text-gray-400">CTF Events</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <UserGroupIcon className="w-12 h-12 text-cyber-purple" />
              </div>
              <h3 className="text-3xl font-bold text-cyber-purple">25+</h3>
              <p className="text-gray-400">Courses Available</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyber-blue rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cyber-blue rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 