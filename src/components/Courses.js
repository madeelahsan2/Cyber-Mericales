import React from 'react';
import { 
  ClockIcon, 
  UserIcon, 
  StarIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline';

const Courses = () => {
  const courses = [
    {
      title: "Introduction to Cybersecurity",
      level: "Beginner",
      duration: "8 weeks",
      students: "1,250",
      rating: 4.8,
      description: "Learn the fundamentals of cybersecurity, including basic concepts, threats, and defense strategies. Perfect for beginners with no prior experience.",
      topics: ["Security Fundamentals", "Threat Landscape", "Basic Defense", "Security Tools"],
      color: "cyber-blue"
    },
    {
      title: "Ethical Hacking & Penetration Testing",
      level: "Intermediate",
      duration: "12 weeks",
      students: "850",
      rating: 4.9,
      description: "Master the art of ethical hacking and penetration testing. Learn to identify vulnerabilities and secure systems through hands-on practice.",
      topics: ["Network Scanning", "Vulnerability Assessment", "Exploitation", "Reporting"],
      color: "cyber-green"
    },
    {
      title: "Digital Forensics & Incident Response",
      level: "Advanced",
      duration: "10 weeks",
      students: "620",
      rating: 4.7,
      description: "Develop skills in digital forensics and incident response. Learn to investigate cyber incidents and preserve digital evidence.",
      topics: ["Evidence Collection", "Memory Analysis", "Network Forensics", "Incident Handling"],
      color: "cyber-purple"
    },
    {
      title: "Web Application Security",
      level: "Intermediate",
      duration: "6 weeks",
      students: "980",
      rating: 4.6,
      description: "Focus on securing web applications against common vulnerabilities like SQL injection, XSS, and CSRF attacks.",
      topics: ["OWASP Top 10", "Secure Coding", "Testing Tools", "Defense Strategies"],
      color: "cyber-blue"
    }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case "Beginner":
        return "bg-green-500";
      case "Intermediate":
        return "bg-yellow-500";
      case "Advanced":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <section id="courses" className="py-20 bg-cyber-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-6">
            <span className="gradient-text">Featured Courses</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Explore our comprehensive cybersecurity curriculum designed to take you from 
            beginner to expert level with hands-on practical experience.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <div key={index} className="cyber-card bg-cyber-light-gray rounded-lg overflow-hidden group">
              {/* Course Header */}
              <div className="p-6 border-b border-gray-700">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyber-blue transition-colors duration-200">
                    {course.title}
                  </h3>
                  <span className={`${getLevelColor(course.level)} text-black text-xs font-bold px-2 py-1 rounded-full`}>
                    {course.level}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {course.description}
                </p>

                {/* Course Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <UserIcon className="w-4 h-4 mr-1" />
                    <span>{course.students} students</span>
                  </div>
                  <div className="flex items-center">
                    <StarIcon className="w-4 h-4 mr-1 text-yellow-400" />
                    <span>{course.rating}</span>
                  </div>
                </div>
              </div>

              {/* Course Topics */}
              <div className="p-6">
                <h4 className="text-sm font-semibold text-white mb-3">What you'll learn:</h4>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {course.topics.map((topic, topicIndex) => (
                    <div key={topicIndex} className="flex items-center text-xs text-gray-400">
                      <div className="w-1.5 h-1.5 bg-cyber-blue rounded-full mr-2"></div>
                      {topic}
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="cyber-button w-full bg-gradient-to-r from-cyber-blue to-cyber-green text-black font-bold py-3 px-6 rounded-lg hover:scale-105 transition-transform duration-200 flex items-center justify-center">
                  <span>Learn More</span>
                  <ArrowRightIcon className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Courses CTA */}
        <div className="text-center mt-12">
          <button className="cyber-button border-2 border-cyber-blue text-cyber-blue font-bold py-4 px-8 rounded-lg text-lg hover:bg-cyber-blue hover:text-black transition-all duration-200">
            View All Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses; 