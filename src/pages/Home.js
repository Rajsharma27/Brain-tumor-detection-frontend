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

  useEffect(() => {
    if (results) {
      // Optional animation hook
    }
  }, [results]);

  const handleImageSelect = (file) => {
    setSelectedImage(file);
    setResults(null);
  };

  const handleImageClear = () => {
    setSelectedImage(null);
    setResults(null);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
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
      const analysisResult = await apiService.analyzeBrainScan(
        selectedImage,
        formData
      );
      setResults(analysisResult);
      toast.success('Analysis completed successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to analyze the scan.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadReport = async (filename) => {
    try {
      await apiService.downloadReport(filename);
      toast.success('Report downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download report.');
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
      description: 'Comprehensive PDF reports with AI-generated insights',
      color: 'purple'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your medical data is processed securely',
      color: 'orange'
    }
  ];

  const getIconColor = (color) =>
    ({
      blue: 'text-blue-400',
      green: 'text-green-400',
      purple: 'text-purple-400',
      orange: 'text-orange-400'
    }[color] || 'text-slate-400');

  const getBgColor = (color) =>
    ({
      blue: 'bg-blue-500/20',
      green: 'bg-green-500/20',
      purple: 'bg-purple-500/20',
      orange: 'bg-orange-500/20'
    }[color] || 'bg-slate-500/20');

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
    >
      {/* HERO SECTION */}
      <section className="py-24 px-4 text-center">
        <div className="mb-16">
          <div className="inline-block mb-6">
            <div className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm">
              ✨ Advanced AI-Powered Detection
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6">
            <span className="gradient-text">AI-Powered</span>
            <br />
            <span className="text-slate-100">Brain Tumor Detection</span>
          </h1>

          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-8">
            Advanced deep learning technology for accurate MRI brain scan analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="card-dark p-8">
              <div
                className={`w-14 h-14 ${getBgColor(
                  feature.color
                )} rounded-xl flex items-center justify-center mb-6`}
              >
                <feature.icon
                  className={`h-7 w-7 ${getIconColor(feature.color)}`}
                />
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ANALYSIS SECTION */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {!results ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <ImageUpload
                onImageSelect={handleImageSelect}
                selectedImage={selectedImage}
                onClear={handleImageClear}
              />

              <PatientForm
                formData={formData}
                onChange={handleFormChange}
                onSubmit={handleAnalyze}
                isLoading={isLoading}
              />
            </div>
          ) : (
            <ResultsDisplay
              results={results}
              onDownloadReport={handleDownloadReport}
            />
          )}
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="py-16 px-4 border-t border-amber-700/30">
        <div className="max-w-4xl mx-auto">
          <div className="card-dark p-8 bg-amber-950/30">
            <div className="flex space-x-4">
              <Shield className="h-7 w-7 text-amber-400" />
              <p className="text-amber-200 text-sm">
                This system is for educational purposes only and is not a
                substitute for professional medical advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
