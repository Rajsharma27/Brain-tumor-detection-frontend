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
      className="relative z-10 min-h-screen"
    >
      {/* HERO SECTION */}
      <section className="py-16 md:py-24 px-4 text-center">
        <div className="mb-14 max-w-4xl mx-auto">
          <div className="inline-block mb-6">
              <div className="px-4 py-2 rounded-full bg-white/55 border border-white text-[#8b64a8] text-sm shadow-sm">
              Advanced AI-powered detection
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 text-[#edf7fb] leading-[1.05]">
            <span className="gradient-text">See clearly.</span>
            <br />
            <span>Understand sooner.</span>
          </h1>

          <p className="text-lg md:text-xl text-[#77738f] max-w-2xl mx-auto mb-8 leading-relaxed">
            A calmer way to review brain scans, organize patient context, and explore an AI-assisted screening result.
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
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {!results ? (
            <div className="glass rounded-[28px] p-5 md:p-8 lg:p-10">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                <div className="text-left">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#a06fba] font-semibold mb-2">New analysis</p>
                  <h2 className="text-3xl font-bold text-[#edf7fb]">Build a patient snapshot</h2>
                  <p className="text-[#a6b9c8] mt-2">Upload an MRI and add the context that helps the model read it responsibly.</p>
                </div>
                <div className="text-sm text-[#a6d8d7] bg-[#123b49]/55 border border-[#6fe7d8]/20 rounded-full px-4 py-2">Private workspace</div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
                <ImageUpload onImageSelect={handleImageSelect} selectedImage={selectedImage} onClear={handleImageClear} />
                <PatientForm formData={formData} onChange={handleFormChange} onSubmit={handleAnalyze} isLoading={isLoading} />
              </div>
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
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="card-dark p-6 md:p-8 bg-amber-50/55 border-amber-200/70">
            <div className="flex space-x-4">
              <Shield className="h-7 w-7 text-amber-400" />
              <p className="text-amber-900/75 text-sm">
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
