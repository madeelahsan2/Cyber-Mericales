import React from 'react';
import { 
  StarIcon, 
  TrophyIcon, 
  UserGroupIcon, 
  FlagIcon 
} from '@heroicons/react/24/outline';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Emily Rodriguez",
      role: "Security Analyst",
      company: "TechCorp Inc.",
      avatar: "ER",
      rating: 5,
      text: "Cyber Miracles transformed my career! The hands-on CTF challenges and practical courses gave me the confidence to pursue cybersecurity professionally. The instructors are incredibly knowledgeable and supportive."
    },
    {
      name: "David Kim",
      role: "Penetration Tester",
      company: "SecureNet Solutions",
      avatar: "DK",
      rating: 5,
      text: "I was a complete beginner when I started. The structured learning path and real-world scenarios helped me understand complex security concepts. Now I'm working as a penetration tester!"
    },
    {
      name: "Sarah Thompson",
      role: "IT Security Manager",
      company: "Global Enterprises",
      avatar: "ST",
      rating: 5,
      text: "The quality of education here is outstanding. The courses are up-to-date with current threats and the community is amazing. Highly recommend for anyone serious about cybersecurity."
    }
  ];

  const achievements = [
    {
      icon: UserGroupIcon,
      number: "100+",
      label: "Students Trained",
      color: "cyber-blue"
    },
    {
      icon: FlagIcon,
      number: "50+",
      label: "CTF Events Hosted",
      color: "cyber-green"
    },
    {
      icon: TrophyIcon,
      number: "200+",
      label: "TryHackMe Achievements",
      color: "cyber-purple"
    },
    {
      icon: StarIcon,
      number: "4.9",
      label: "Average Rating",
      color: "cyber-blue"
    }
  ];

  return (
    <section className="py-20 bg-cyber-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-6">
            <span className="gradient-text">Student Success Stories</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Hear from our students who have transformed their careers and achieved 
            their cybersecurity goals through our programs.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="cyber-card bg-cyber-light-gray p-6 rounded-lg">
              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-cyber-blue to-cyber-green rounded-full flex items-center justify-center mr-4">
                  <span className="text-sm font-bold text-black">{testimonial.avatar}</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-cyber-blue text-sm">{testimonial.role}</p>
                  <p className="text-gray-400 text-xs">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="bg-cyber-gray p-8 rounded-lg">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Our Achievements
            </h3>
            <p className="text-gray-400">
              Milestones that showcase our commitment to cybersecurity education
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div key={index} className="text-center group">
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-${achievement.color} to-${achievement.color === 'cyber-blue' ? 'cyber-green' : 'cyber-blue'} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-black" />
                  </div>
                  <h4 className="text-3xl font-bold text-white mb-2">{achievement.number}</h4>
                  <p className="text-gray-400 text-sm">{achievement.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-cyber-blue to-cyber-green p-8 rounded-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-black mb-4">
              Ready to Start Your Cybersecurity Journey?
            </h3>
            <p className="text-black/80 mb-6">
              Join thousands of students who have already transformed their careers 
              with our comprehensive cybersecurity programs.
            </p>
            <button className="cyber-button bg-black text-white font-bold py-3 px-8 rounded-lg hover:scale-105 transition-transform duration-200">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 