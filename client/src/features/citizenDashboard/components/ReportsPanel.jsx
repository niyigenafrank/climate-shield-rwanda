import React, { useState, useRef, useEffect } from 'react';
import { useVoiceNavigation } from '../context/VoiceNavigationContext';

// Simple SVG icons
const Camera = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
    <circle cx="12" cy="13" r="4"></circle>
  </svg>
);

const Upload = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="17 8 12 3 7 8"></polyline>
    <line x1="12" y1="3" x2="12" y2="15"></line>
  </svg>
);

const X = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const AlertTriangle = ({ className }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const ReportsPanel = ({ lang = 'en', onClose }) => {
  const { speak, announceAlert } = useVoiceNavigation();
  
  const [reportType, setReportType] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [severity, setSeverity] = useState('medium');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // Camera stream
  useEffect(() => {
    let stream = null;
    
    if (isCameraActive) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then((stream) => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch((error) => {
          console.error('Camera access error:', error);
          speak('Camera access denied. Please check your permissions.');
          setIsCameraActive(false);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isCameraActive, speak]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
        speak('Image uploaded successfully');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const imageData = canvas.toDataURL('image/jpeg');
      setCapturedImage(imageData);
      setIsCameraActive(false);
      speak('Photo captured successfully');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!reportType || !description || !location) {
      speak('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      speak('Report submitted successfully. Thank you for your contribution.');
      announceAlert('Your report has been received and is being processed', 'success');

      // Reset form after delay
      setTimeout(() => {
        setSubmitSuccess(false);
        setReportType('');
        setDescription('');
        setLocation('');
        setSeverity('medium');
        setUploadedImage(null);
        setCapturedImage(null);
        if (onClose) onClose();
      }, 3000);
    }, 2000);
  };

  const severityOptions = [
    { value: 'low', label: 'Low', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50' },
    { value: 'high', label: 'High', color: 'bg-orange-500/20 text-orange-400 border-orange-500/50' },
    { value: 'critical', label: 'Critical', color: 'bg-red-500/20 text-red-400 border-red-500/50' }
  ];

  const reportTypes = [
    'Flooding', 'Landslide', 'Drought', 'Fire', 'Wind Damage', 'Infrastructure Damage', 'Other'
  ];

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reports-panel-title"
    >
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-emerald-400" />
            </div>
            <h2 id="reports-panel-title" className="text-xl font-bold text-white">
              Report Climate Hazard
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white"
            aria-label="Close reports panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Report Type */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="report-type">
              Hazard Type <span className="text-red-400">*</span>
            </label>
            <select
              id="report-type"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              aria-required="true"
            >
              <option value="">Select hazard type...</option>
              {reportTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="description">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the situation, damage, or hazard details..."
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
              aria-required="true"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="location">
              Location <span className="text-red-400">*</span>
            </label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your location or district..."
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
              aria-required="true"
            />
          </div>

          {/* Severity */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="severity">
              Severity Level
            </label>
            <div className="flex flex-wrap gap-2">
              {severityOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSeverity(option.value)}
                  className={`px-4 py-2 rounded-lg border transition-all ${
                    severity === option.value
                      ? option.color
                      : 'bg-slate-800 border-slate-600 text-slate-400 hover:border-slate-500'
                  }`}
                  aria-pressed={severity === option.value}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Media Capture */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Evidence (Photo)
            </label>
            <div className="space-y-4">
              {/* File Upload */}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                  aria-label="Upload image file"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 hover:border-emerald-500 transition-colors text-slate-300 hover:text-white w-full"
                  aria-label="Upload image from device"
                >
                  <Upload className="w-5 h-5" />
                  Upload Photo
                </button>
              </div>

              {/* Camera Capture */}
              <button
                type="button"
                onClick={() => setIsCameraActive(!isCameraActive)}
                className="flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 hover:border-emerald-500 transition-colors text-slate-300 hover:text-white w-full"
                aria-label={isCameraActive ? 'Close camera' : 'Open camera'}
                aria-pressed={isCameraActive}
              >
                <Camera className="w-5 h-5" />
                {isCameraActive ? 'Close Camera' : 'Take Photo with Camera'}
              </button>

              {/* Camera Preview */}
              {isCameraActive && (
                <div className="relative rounded-lg overflow-hidden bg-slate-950 border border-slate-600">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-64 object-cover"
                    aria-label="Camera preview"
                  />
                  <button
                    type="button"
                    onClick={handleCameraCapture}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors"
                    aria-label="Capture photo"
                  >
                    Capture Photo
                  </button>
                </div>
              )}

              {/* Captured Canvas (hidden) */}
              <canvas ref={canvasRef} className="hidden" />

              {/* Image Preview */}
              {(uploadedImage || capturedImage) && (
                <div className="relative rounded-lg overflow-hidden border border-slate-600">
                  <img
                    src={uploadedImage || capturedImage}
                    alt="Captured evidence"
                    className="w-full h-48 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setUploadedImage(null);
                      setCapturedImage(null);
                    }}
                    className="absolute top-2 right-2 p-2 rounded-lg bg-black/50 hover:bg-black/70 text-white transition-colors"
                    aria-label="Remove image"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-lg bg-slate-800 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white transition-colors font-medium"
              aria-label="Cancel report"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Submit report"
            >
              {isSubmitting ? 'Submitting...' : submitSuccess ? 'Submitted!' : 'Submit Report'}
            </button>
          </div>
        </form>

        {/* Success Message */}
        {submitSuccess && (
          <div 
            className="mx-6 mb-6 p-4 rounded-lg bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 text-center"
            role="alert"
            aria-live="polite"
          >
            Report submitted successfully!
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportsPanel;
