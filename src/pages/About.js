import React, { useEffect, useRef } from 'react';
import { Brain, Target, Users, Award, TrendingUp, Shield } from 'lucide-react';
import Chatbot from '../components/Chatbot';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Section
      gsap.from(".hero-content", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Stats Grid
      gsap.from(".stat-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 80%"
        }
      });

      // Tech Section
      gsap.from(".tech-content", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".tech-section",
          start: "top 75%"
        }
      });

      // Tumor Types
      gsap.from(".tumor-card", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".tumor-types-grid",
          start: "top 80%"
        }
      });

      // Privacy Section
      gsap.from(".privacy-section", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".privacy-section",
          start: "top 80%"
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Target, label: 'Accuracy Rate', value: '97.5%', color: 'blue' },
    { icon: Users, label: 'Scans Analyzed', value: '10,000+', color: 'green' },
    { icon: Award, label: 'Medical Validation', value: 'FDA Ready', color: 'purple' },
    { icon: TrendingUp, label: 'Detection Speed', value: '< 30 sec', color: 'orange' }
  ];

  const tumorTypes = [
    {
      name: 'Glioma Tumor',
      description: 'Aggressive brain tumor originating in glial cells',
      characteristics: ['Fast-growing', 'Requires immediate attention', 'Various grades'],
      color: 'red'
    },
    {
      name: 'Meningioma Tumor',
      description: 'Tumor developing in brain membrane layers',
      characteristics: ['Usually benign', 'Slow-growing', 'Often treatable'],
      color: 'yellow'
    },
    {
      name: 'Pituitary Tumor',
      description: 'Tumor affecting the pituitary gland',
      characteristics: ['Hormone-related', 'Often treatable', 'Various sizes'],
      color: 'blue'
    },
    {
      name: 'No Tumor',
      description: 'Healthy brain tissue with no abnormalities',
      characteristics: ['Normal scan', 'No intervention needed', 'Regular monitoring'],
      color: 'green'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200' },
      green: { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200' },
      red: { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200' }
    };
    return colors[color] || colors.blue;
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="hero-content opacity-0 text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-6">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Our{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                AI System
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Cutting-edge artificial intelligence technology that revolutionizes brain tumor detection
              through advanced deep learning and medical imaging analysis.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => {
              const colors = getColorClasses(stat.color);
              return (
                <div key={index} className="stat-card opacity-0 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center mb-4`}>
                    <stat.icon className={`h-6 w-6 ${colors.text}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="tech-section py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="tech-content opacity-0">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Advanced Technology</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our system leverages state-of-the-art deep learning technology for accurate and reliable brain tumor detection.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">VGG16 Architecture</h3>
                  <p className="text-gray-700 mb-4">
                    Built on the proven VGG16 convolutional neural network architecture,
                    pre-trained on millions of images and fine-tuned for medical imaging.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 16 deep layers for comprehensive feature extraction</li>
                    <li>• Transfer learning from ImageNet dataset</li>
                    <li>• Optimized for 224x224 RGB medical images</li>
                  </ul>
                </div>

                <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">AI-Powered Reports</h3>
                  <p className="text-gray-700 mb-4">
                    Automated medical report generation using advanced language models
                    that provide detailed analysis and recommendations.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Comprehensive PDF report generation</li>
                    <li>• Evidence-based recommendations</li>
                    <li>• Professional medical formatting</li>
                  </ul>
                </div>
              </div>

              <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Model Performance</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">Accuracy</span>
                      <span>97.5%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '97.5%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">Precision</span>
                      <span>96.8%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '96.8%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">Recall</span>
                      <span>97.2%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '97.2%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">F1-Score</span>
                      <span>97.0%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '97.0%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tumor Types Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="tumor-types-grid">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Detection Classifications</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our AI system can accurately identify and classify four different types of brain conditions from MRI scans.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tumorTypes.map((type, index) => {
                const colors = getColorClasses(type.color);
                return (
                  <div
                    key={index}
                    className={`tumor-card opacity-0 p-6 bg-white rounded-lg border-2 ${colors.border} hover:shadow-md transition-shadow`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-3 h-3 rounded-full ${colors.bg} border-2 ${colors.border} mt-2 flex-shrink-0`}></div>
                      <div className="flex-1">
                        <h3 className={`text-xl font-semibold ${colors.text} mb-2`}>{type.name}</h3>
                        <p className="text-gray-700 mb-4">{type.description}</p>
                        <ul className="space-y-1">
                          {type.characteristics.map((char, i) => (
                            <li key={i} className="text-sm text-gray-600 flex items-center">
                              <span className={`w-1.5 h-1.5 rounded-full ${colors.bg} mr-2`}></span>
                              {char}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Security & Privacy Section */}
      <section className="privacy-section opacity-0 py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Privacy & Security</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Your medical data privacy and security are our top priorities. We implement industry-leading
              security measures to protect your sensitive information.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 bg-white rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">Data Encryption</h3>
                <p className="text-gray-600 text-sm">All data is encrypted in transit and at rest using industry-standard protocols</p>
              </div>
              <div className="p-6 bg-white rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">Temporary Storage</h3>
                <p className="text-gray-600 text-sm">Images are processed temporarily and automatically deleted after analysis</p>
              </div>
              <div className="p-6 bg-white rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">HIPAA Compliant</h3>
                <p className="text-gray-600 text-sm">Built with healthcare privacy regulations and compliance standards in mind</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};

export default About;