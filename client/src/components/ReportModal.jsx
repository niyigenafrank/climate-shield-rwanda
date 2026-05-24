import { useState, useRef, useEffect, useCallback } from "react";

const issueTypes = [
  "Deforestation",
  "Flooding",
  "Drought",
  "Soil Erosion",
  "Air Pollution",
  "Water Pollution",
  "Waste Management",
  "Landslide",
  "Wildfire",
  "Other",
];

const provincesList = [
  {
    name: "Kigali City",
    districts: ["Gasabo", "Kicukiro", "Nyarugenge"],
  },
  {
    name: "Northern Province",
    districts: ["Burera", "Gakenke", "Gicumbi", "Musanze", "Rulindo"],
  },
  {
    name: "Southern Province",
    districts: ["Gisagara", "Huye", "Kamonyi", "Muhanga", "Nyamagabe", "Nyanza", "Nyaruguru", "Ruhango"],
  },
  {
    name: "Eastern Province",
    districts: ["Bugesera", "Gatsibo", "Kayonza", "Kirehe", "Ngoma", "Nyagatare", "Rwamagana"],
  },
  {
    name: "Western Province",
    districts: ["Karongi", "Ngororero", "Nyabihu", "Nyamasheke", "Rubavu", "Rusizi", "Rutsiro"],
  },
];

const referenceImages = [
  { label: "Northern Deforestation", color: "bg-emerald-700" },
  { label: "Ruzizi Flood Zone", color: "bg-blue-600" },
  { label: "Eastern Drought Land", color: "bg-amber-700" },
  { label: "Kigali Landfill", color: "bg-gray-600" },
  { label: "Volcano Erosion", color: "bg-red-700" },
];

export default function ReportModal({ isOpen, onClose, onReportSubmit }) {
  const [step, setStep] = useState(1);
  const [capturedImage, setCapturedImage] = useState(null);
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [issueType, setIssueType] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const videoRef = useRef(null);
  const fileInputRef = useRef(null);
  const canvasRef = useRef(null);

  const currentDistricts = provincesList.find((p) => p.name === selectedProvince)?.districts || [];

  const stopCamera = useCallback(() => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      setCameraStream(null);
    }
    setCameraActive(false);
  }, [cameraStream]);

  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [cameraStream]);

  const prevOpen = useRef(isOpen);
  useEffect(() => {
    if (prevOpen.current && !isOpen) {
      setStep(1);
      setCapturedImage(null);
      setIssueType("");
      setSelectedProvince("");
      setSelectedDistrict("");
      setDescription("");
      setSubmitting(false);
      stopCamera();
    }
    prevOpen.current = isOpen;
  }, [isOpen, stopCamera]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      setCameraStream(stream);
      setCameraActive(true);
    } catch {
      alert("Unable to access camera. Please upload an image instead.");
    }
  };

  useEffect(() => {
    if (cameraActive && videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraActive, cameraStream]);

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext("2d").drawImage(video, 0, 0);
      const dataUrl = canvas.toDataURL("image/png");
      setCapturedImage(dataUrl);
      stopCamera();
      setStep(2);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setCapturedImage(ev.target.result);
        setStep(2);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSkip = () => {
    setStep(2);
  };

  const handleProvinceChange = (value) => {
    setSelectedProvince(value);
    setSelectedDistrict("");
  };

  const handleContinue = () => {
    if (!issueType || !selectedProvince || !selectedDistrict || !description.trim()) {
      alert("Please fill in all fields before continuing.");
      return;
    }
    setStep(3);
  };

  const handleSubmit = async () => {
    setSubmitting(true);

    await new Promise((r) => setTimeout(r, 1500));

    const report = {
      image: capturedImage,
      issueType,
      province: selectedProvince,
      district: selectedDistrict,
      description,
      date: new Date().toISOString(),
    };

    setSubmitting(false);
    if (onReportSubmit) onReportSubmit(report);
    onClose();
  };

  if (!isOpen) return null;

  const totalSteps = 3;

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <div
          className="relative w-full max-w-lg mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden animate-modal-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between px-6 pt-6 pb-3">
            <div>
              <h2 className="text-lg font-bold text-[#111827]">
                {step === 3 ? "Confirm Your Report" : "Report Climate Issue"}
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                {cameraActive ? "Camera" : `Step ${step} of ${totalSteps}`}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="px-6 pb-5">
            <div className="flex items-center gap-1">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-all ${step >= i + 1 ? "bg-emerald-500" : "bg-gray-200"}`}
                />
              ))}
            </div>
          </div>

          {/* Body */}
          <div className="px-6 pb-6 max-h-[70vh] overflow-y-auto scroll-smooth">
            {/* Step 1: Choose source */}
            {step === 1 && !cameraActive && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={startCamera}
                    className="flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 border-dashed border-gray-300 hover:border-emerald-400 hover:bg-emerald-50/40 transition-all group"
                  >
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-emerald-100 group-hover:bg-emerald-200 transition-colors">
                      <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">Use Camera</p>
                      <p className="text-xs text-gray-500 mt-0.5">Capture live photo</p>
                    </div>
                  </button>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 border-dashed border-gray-300 hover:border-emerald-400 hover:bg-emerald-50/40 transition-all group"
                  >
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-emerald-100 group-hover:bg-emerald-200 transition-colors">
                      <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">Upload Image</p>
                      <p className="text-xs text-gray-500 mt-0.5">Browse from device</p>
                    </div>
                  </button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileUpload}
                />

                <div className="text-center">
                  <button
                    onClick={handleSkip}
                    className="text-sm text-gray-500 hover:text-gray-700 transition-colors underline underline-offset-2 decoration-gray-300 hover:decoration-gray-500"
                  >
                    Skip photo, continue without image
                  </button>
                </div>
              </div>
            )}

            {/* Camera Preview (sub-view of step 1) */}
            {step === 1 && cameraActive && (
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden bg-black">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-3">
                    <button
                      onClick={capturePhoto}
                      className="w-14 h-14 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-lg transition-all"
                    >
                      <div className="w-10 h-10 rounded-full border-2 border-emerald-500" />
                    </button>
                  </div>
                  <button
                    onClick={() => { stopCamera(); }}
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-black/70 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <canvas ref={canvasRef} className="hidden" />
              </div>
            )}

            {/* Step 2: Issue details form */}
            {step === 2 && (
              <div className="space-y-5">
                {capturedImage && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
                    <img
                      src={capturedImage}
                      alt="Attachment preview"
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#111827]">Image attached</p>
                      <p className="text-xs text-gray-500 truncate">Photo will be submitted with your report</p>
                    </div>
                    <button
                      onClick={() => { setCapturedImage(null); setStep(1); }}
                      className="text-xs text-emerald-600 hover:text-emerald-700 font-medium whitespace-nowrap"
                    >
                      Change
                    </button>
                  </div>
                )}

                {/* Issue Type */}
                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-1.5">Type of Issue</label>
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm text-[#1F2937] bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all appearance-none"
                  >
                    <option value="">Select issue type</option>
                    {issueTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Province */}
                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-1.5">Province</label>
                  <select
                    value={selectedProvince}
                    onChange={(e) => handleProvinceChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm text-[#1F2937] bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all appearance-none"
                  >
                    <option value="">Select province</option>
                    {provincesList.map((p) => (
                      <option key={p.name} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>

                {/* District */}
                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-1.5">District</label>
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    disabled={!selectedProvince}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm text-[#1F2937] bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all appearance-none disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed"
                  >
                    <option value="">Select district</option>
                    {currentDistricts.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-1.5">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    placeholder="Describe the issue you are reporting..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm text-[#1F2937] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all resize-none"
                  />
                </div>

                {/* Continue Button */}
                <button
                  onClick={handleContinue}
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg text-sm font-medium transition-all"
                >
                  Continue
                </button>
              </div>
            )}

            {/* Step 3: Confirm Your Report */}
            {step === 3 && (
              <div className="space-y-5">
                {/* Reference Carousel */}
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">Reference Images</p>
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                    {referenceImages.map((ref, i) => (
                      <div
                        key={i}
                        className="flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden relative group cursor-pointer"
                      >
                        <div className={`w-full h-full ${ref.color} opacity-80 group-hover:opacity-100 transition-opacity`} />
                        <span className="absolute bottom-1 left-1 right-1 text-[9px] text-white font-medium leading-tight">
                          {ref.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Data Review Card */}
                <div className="rounded-xl bg-gray-50 border border-gray-200 divide-y divide-gray-200">
                  <div className="flex items-start px-4 py-3.5">
                    <span className="text-sm text-gray-500 w-24 flex-shrink-0">Issue Type</span>
                    <span className="text-sm font-semibold text-[#111827]">{issueType}</span>
                  </div>
                  <div className="flex items-start px-4 py-3.5">
                    <span className="text-sm text-gray-500 w-24 flex-shrink-0">Region</span>
                    <span className="text-sm font-semibold text-[#111827]">{selectedProvince}, {selectedDistrict}</span>
                  </div>
                  <div className="flex items-start px-4 py-3.5">
                    <span className="text-sm text-gray-500 w-24 flex-shrink-0">Description</span>
                    <span className="text-sm font-semibold text-[#111827]">{description}</span>
                  </div>
                  {capturedImage && (
                    <div className="flex items-start px-4 py-3.5">
                      <span className="text-sm text-gray-500 w-24 flex-shrink-0">Attachment</span>
                      <div className="flex items-center gap-2">
                        <img src={capturedImage} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        <span className="text-xs text-gray-500">1 image attached</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Authority Dispatch Notice */}
                <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-emerald-100 flex-shrink-0">
                    <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    This report will be sent to the relevant government authority (REMA, Ministry of Environment, or Rwanda National Police) based on the issue type.
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-300 disabled:cursor-not-allowed text-white rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.75 12a2.25 2.25 0 000 4.5h16.5a2.25 2.25 0 000-4.5L18 12M12 3v13.5m0 0l-3-3m3 3l3-3" />
                      </svg>
                      <span>Submit Report</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modal-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-modal-in {
          animation: modal-in 0.2s ease-out;
        }
        .scrollbar-thin::-webkit-scrollbar {
          height: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 2px;
        }
      `}</style>
    </>
  );
}
