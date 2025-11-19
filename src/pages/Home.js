import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
      blue: 'text-blue-600',
      green: 'text-green-600',
      purple: 'text-purple-600',
      orange: 'text-orange-600'
    };
    return colors[color] || 'text-gray-600';
  };

  const getBgColor = (color) => {
    const colors = {
      blue: 'bg-blue-100',
      green: 'bg-green-100',
      purple: 'bg-purple-100',
      orange: 'bg-orange-100'
    };
    return colors[color] || 'bg-gray-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-slate-100 to-gray-200">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              AI-Powered{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Brain Tumor
              </span>{' '}
              Detection
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Advanced deep learning technology for accurate MRI brain scan analysis. 
              Get instant results with comprehensive medical reports and AI-powered insights.
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {features.map((feature, index) => (
              <div key={index} className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${getBgColor(feature.color)} rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className={`h-6 w-6 ${getIconColor(feature.color)}`} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Analysis Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-200/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Analysis Steps */}
            {!results && (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Start Your Analysis</h2>
                  <p className="text-gray-600">Upload an MRI scan and provide patient information to begin</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Image Upload */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">1. Upload MRI Scan</h3>
                    <ImageUpload
                      onImageSelect={handleImageSelect}
                      selectedImage={selectedImage}
                      onClear={handleImageClear}
                    />
                  </div>

                  {/* Patient Form */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">2. Patient Information</h3>
                    <div className="bg-gray-50 rounded-lg p-6">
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
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Analysis Results</h2>
                  <p className="text-gray-600">AI-powered analysis of the brain MRI scan</p>
                </div>
                
                <ResultsDisplay
                  results={results}
                  onDownloadReport={handleDownloadReport}
                />

                {/* Start New Analysis Button */}
                <div className="text-center pt-8">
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
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-md hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Start New Analysis
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-yellow-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-white rounded-lg p-6 border border-yellow-200"
          >
            <div className="flex items-start space-x-3">
              <Shield className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-yellow-900 mb-2">Medical Disclaimer</h3>
                <p className="text-yellow-800 text-sm leading-relaxed">
                  This AI-powered brain tumor detection system is designed for screening and educational purposes only. 
                  It should not be used as a substitute for professional medical diagnosis, treatment, or advice. 
                  Always consult with qualified healthcare professionals for proper medical evaluation and treatment decisions. 
                  The system provides probability-based assessments and should be used as a supplementary tool alongside clinical expertise.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;