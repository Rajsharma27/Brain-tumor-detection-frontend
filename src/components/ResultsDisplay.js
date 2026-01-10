import React, { useEffect, useRef } from 'react';
import { Download, AlertTriangle, CheckCircle, Info, Clock } from 'lucide-react';
import gsap from 'gsap';

const ResultsDisplay = ({ results, onDownloadReport }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (results && containerRef.current) {
      const ctx = gsap.context(() => {
        gsap.from(".result-card", {
          y: 20,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out"
        });
      }, containerRef);
      return () => ctx.revert();
    }
  }, [results]);

  if (!results) return null;

  const getTumorInfo = (prediction) => {
    const tumorTypes = {
      'glioma_tumor': {
        name: 'Glioma Tumor',
        description: 'A type of brain tumor that originates in glial cells. These tumors can be aggressive and require immediate medical attention.',
        severity: 'high',
        color: 'red',
        icon: AlertTriangle
      },
      'meningioma_tumor': {
        name: 'Meningioma Tumor',
        description: 'A tumor that develops in the meninges (membranes surrounding the brain). Usually benign and slow-growing.',
        severity: 'medium',
        color: 'yellow',
        icon: Info
      },
      'pituitary_tumor': {
        name: 'Pituitary Tumor',
        description: 'A tumor in the pituitary gland that can affect hormone production. Often treatable with medication or surgery.',
        severity: 'medium',
        color: 'blue',
        icon: Info
      },
      'no_tumor': {
        name: 'No Tumor Detected',
        description: 'The scan appears normal with no signs of tumor. Continue regular medical check-ups as recommended by your physician.',
        severity: 'low',
        color: 'green',
        icon: CheckCircle
      }
    };

    return tumorTypes[prediction] || tumorTypes['no_tumor'];
  };

  const tumorInfo = getTumorInfo(results.prediction);
  const Icon = tumorInfo.icon;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'from-red-500 to-red-600';
      case 'medium': return 'from-yellow-500 to-yellow-600';
      case 'low': return 'from-green-500 to-green-600';
      default: return 'from-blue-500 to-blue-600';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.9) return 'text-green-600';
    if (confidence >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div ref={containerRef} className="result-card space-y-6 opacity-1">
      {/* Main Result */}
      <div className={`p-6 rounded-xl bg-gradient-to-r ${getSeverityColor(tumorInfo.severity)} text-white`}>
        <div className="flex items-center space-x-3">
          <Icon className="h-8 w-8" />
          <div>
            <h3 className="text-2xl font-bold">{tumorInfo.name}</h3>
            <p className={`text-lg font-medium ${getConfidenceColor(results.confidence)}`}>
              Confidence: {(results.confidence * 100).toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-gray-700">{tumorInfo.description}</p>
      </div>

      {/* Patient Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded-lg border">
          <h4 className="font-semibold text-gray-900 mb-2">Patient Information</h4>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Name:</span> {results.patient?.name}</p>
            <p><span className="font-medium">Age:</span> {results.patient?.age} years</p>
            <p><span className="font-medium">Gender:</span> {results.patient?.gender}</p>
            {results.patient?.symptoms && (
              <p><span className="font-medium">Symptoms:</span> {results.patient.symptoms}</p>
            )}
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg border">
          <h4 className="font-semibold text-gray-900 mb-2">Analysis Details</h4>
          <div className="space-y-1 text-sm">
            <p className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span className="font-medium">Analyzed:</span>
              <span>{new Date(results.timestamp).toLocaleString()}</span>
            </p>
            <p><span className="font-medium">Session:</span> {results.session_id}</p>
          </div>
        </div>
      </div>

      {/* Probability Distribution */}
      <div className="p-4 bg-white rounded-lg border">
        <h4 className="font-semibold text-gray-900 mb-4">Probability Distribution</h4>
        <div className="space-y-3">
          {Object.entries(results.probabilities || {}).map(([type, probability]) => {
            const info = getTumorInfo(type);
            const percentage = (probability * 100).toFixed(1);

            return (
              <div key={type} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{info.name}</span>
                  <span>{percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`probability-bar h-2 rounded-full bg-gradient-to-r ${getSeverityColor(info.severity)}`}
                    style={{ '--bar-width': `${percentage}%`, width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Report Download */}
      {results.report_filename && (
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-blue-900">Medical Report Generated</h4>
              <p className="text-sm text-blue-700">Download the comprehensive analysis report</p>
            </div>
            <button
              onClick={() => onDownloadReport(results.report_filename)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
        <div className="flex items-start space-x-2">
          <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="font-medium text-yellow-900">Important Disclaimer</p>
            <p className="text-yellow-800 mt-1">
              This AI analysis is for screening purposes only and should not replace professional medical diagnosis.
              Please consult with a qualified healthcare professional for proper medical evaluation and treatment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;