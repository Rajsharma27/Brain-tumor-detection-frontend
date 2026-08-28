import React from 'react';

const PatientForm = ({ formData, onChange, onSubmit, isLoading }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Patient Name */}
        <div>
          <label htmlFor="name" className="field-label">
            Patient Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={onChange}
            required
            className="glass-input px-4 py-3"
            placeholder="Enter patient's full name"
          />
        </div>

        {/* Age */}
        <div>
          <label htmlFor="age" className="field-label">
            Age *
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={onChange}
            required
            min="1"
            max="120"
            className="glass-input px-4 py-3"
            placeholder="Enter age"
          />
        </div>

        {/* Gender */}
        <div>
          <label htmlFor="gender" className="field-label">
            Gender *
          </label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={onChange}
            required
            className="glass-input px-4 py-3"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Symptoms */}
        <div className="md:col-span-2">
          <label htmlFor="symptoms" className="field-label">
            Symptoms (Optional)
          </label>
          <textarea
            id="symptoms"
            name="symptoms"
            value={formData.symptoms}
            onChange={onChange}
            rows={3}
            className="glass-input px-4 py-3 resize-none"
            placeholder="Describe any symptoms or relevant medical history..."
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center pt-4">
        <button
          type="submit"
          disabled={isLoading || !formData.name || !formData.age || !formData.gender}
          className={`soft-button px-8 py-3 rounded-xl font-semibold text-white transition-all duration-300 ${
            isLoading || !formData.name || !formData.age || !formData.gender
              ? 'bg-[#b9b2c5] cursor-not-allowed shadow-none'
              : 'hover:-translate-y-0.5'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="spinner w-4 h-4"></div>
              <span>Analyzing...</span>
            </div>
          ) : (
            'Analyze Brain Scan'
          )}
        </button>
      </div>
    </form>
  );
};

export default PatientForm;