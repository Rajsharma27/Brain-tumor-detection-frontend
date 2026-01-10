import React, { useState, useEffect, useRef } from 'react';
import ImageUpload from '../components/ImageUpload';
import PatientForm from '../components/PatientForm';
import ResultsDisplay from '../components/ResultsDisplay';
import { Brain, Activity, Shield, Zap } from 'lucide-react';
import { apiService } from '../services/api';
import toast from 'react-hot-toast';

const Home = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    symptoms: ''
  });
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const containerRef = useRef(null);

  // Re-run animation when results appear
  useEffect(() => {
    if (results) {
      // Results appeared, you can add custom handling here if needed
    }
  }, [results]);

  const handleImageSelect = (file) => {
    setSelectedImage(file);
    setResults(null); // Clear previous results
  };

  const handleImageClear = () => {
    setSelectedImage(null);
    setResults(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      toast.error('Please upload an MRI scan first');
      return;
    }

    if (!formData.name || !formData.age || !formData.gender) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    try {
      const analysisResult = await apiService.analyzeBrainScan(selectedImage, formData);
      setResults(analysisResult);
      toast.success('Analysis completed successfully!');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Failed to analyze the scan. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadReport = async (filename) => {
    try {
      await apiService.downloadReport(filename);
      toast.success('Report downloaded successfully!');
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download report. Please try again.');
    }
  };

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced deep learning model for accurate brain tumor detection',
      color: 'blue'
    },
    {
      icon: Zap,
      title: 'Real-Time Results',
      description: 'Get instant analysis results',
      color: 'green'
    },
    {
      icon: Activity,
      title: 'Medical Reports',
      description: 'Comprehensive PDF reports with AI-generated insights and recommendations',
      color: 'purple'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your medical data is processed securely',
      color: 'orange'
    }
  ];

  const getIconColor = (color) => {
    const colors = {
      blue: 'text-blue-400',
      green: 'text-green-400',
      purple: 'text-purple-400',
      orange: 'text-orange-400'
    };
    return colors[color] || 'text-slate-400';
  };

  const getBgColor = (color) => {
    const colors = {
      blue: 'bg-blue-500/20',
      green: 'bg-green-500/20',
      purple: 'bg-purple-500/20',
      orange: 'bg-orange-500/20'
    };
    return colors[color] || 'bg-slate-500/20';
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
    return (
      <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <div className="hero-content animate-fadeInUp text-center mb-16">
            <div className="inline-block mb-6 animate-float">
              <div className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium">
                ✨ Advanced AI-Powered Detection
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight" style={{ fontFamily: "'Space Grotesk'" }}>
              <span className="gradient-text">AI-Powered</span>
              <br />
              <span className="text-slate-100">Brain Tumor Detection</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-8 leading-relaxed">
              Advanced deep learning technology for accurate MRI brain scan analysis.
              Get instant results with comprehensive medical reports and AI-powered insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary px-8 py-4 rounded-lg font-semibold">
                Start Analysis
              </button>
              <button className="px-8 py-4 rounded-lg font-semibold border border-slate-600 text-slate-300 hover:bg-slate-800/50 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 stagger">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card-dark p-8 group">
                <div className={`w-14 h-14 ${getBgColor(feature.color)} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`h-7 w-7 ${getIconColor(feature.color)}`} />
                </div>
                <h3 className="font-black text-slate-100 mb-3 text-lg" style={{ fontFamily: "'Space Grotesk'" }}>{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Analysis Section */}
      <section className="analysis-section py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {/* Analysis Steps */}
            {!results && (
              <>
                <div className="animate-fadeInUp text-center mb-12">
                  <h2 className="text-4xl font-black text-slate-100 mb-4" style={{ fontFamily: "'Space Grotesk'" }}>Start Your Analysis</h2>
                  <p className="text-slate-400 text-lg">Upload an MRI scan and provide patient information to begin</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  {/* Image Upload */}
                  <div className="space-y-4 animate-slideInLeft">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-lg bg-blue-500/20 text-blue-400 font-bold">1</div>
                      <h3 className="text-2xl font-bold text-slate-100" style={{ fontFamily: "'Space Grotesk'" }}>Upload MRI Scan</h3>
                    </div>
                    <ImageUpload
                      onImageSelect={handleImageSelect}
                      selectedImage={selectedImage}
                      onClear={handleImageClear}
                    />
                  </div>

                  {/* Patient Form */}
                  <div className="space-y-4 animate-slideInRight">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-lg bg-purple-500/20 text-purple-400 font-bold">2</div>
                      <h3 className="text-2xl font-bold text-slate-100" style={{ fontFamily: "'Space Grotesk'" }}>Patient Information</h3>
                    </div>
                    <div className="card-dark p-8">
                      <PatientForm
                        formData={formData}
                        onChange={handleFormChange}
                        onSubmit={handleAnalyze}
                        isLoading={isLoading}
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Results */}
            {results && (
              <div className="results-container animate-scaleIn space-y-6">
                <div className="text-center">
                  <h2 className="text-4xl font-black text-slate-100 mb-4" style={{ fontFamily: "'Space Grotesk'" }}>Analysis Results</h2>
                  <p className="text-slate-400 text-lg">AI-powered analysis of the brain MRI scan</p>
                </div>

                <ResultsDisplay
                  results={results}
                  onDownloadReport={handleDownloadReport}
                />

                {/* Start New Analysis Button */}
                <div className="text-center pt-10">
                  <button
                    onClick={() => {
                      setResults(null);
                      setSelectedImage(null);
                      setFormData({
                        name: '',
                        age: '',
                        gender: '',
                        symptoms: ''
                      });
                    }}
                    className="btn-primary px-8 py-4 rounded-lg font-semibold transition-all duration-300"
                  >
                    Start New Analysis
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="disclaimer-box animate-fadeInUp py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-900/20 via-transparent to-amber-900/20 border-t border-amber-700/30">
        <div className="max-w-4xl mx-auto">
          <div className="card-dark p-8 border-amber-700/30 bg-amber-950/30">
            <div className="flex items-start space-x-4">
              <Shield className="h-7 w-7 text-amber-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-amber-300 mb-3 text-lg">Medical Disclaimer</h3>
                <p className="text-amber-200/80 text-sm leading-relaxed">
                  This AI-powered brain tumor detection system is designed for screening and educational purposes only.
                  It should not be used as a substitute for professional medical diagnosis, treatment, or advice.
                  Always consult with qualified healthcare professionals for proper medical evaluation and treatment decisions.
                  The system provides probability-based assessments and should be used as a supplementary tool alongside clinical expertise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;