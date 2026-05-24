import { useState, useRef, useEffect } from "react";

const provinces = ["Kigali City", "Northern Province", "Southern Province", "Eastern Province", "Western Province"];

const ProfileModal = ({ isOpen, onClose, user, updateUser, isRw }) => {
  const [form, setForm] = useState({ name: "", province: "", phone: "", avatar: "" });
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm({ name: user?.name || "", province: user?.province || "", phone: user?.phone || "", avatar: user?.avatar || "" });
    setPreview(user?.avatar || null);
    // user and updateUser are now optional — auth deps removed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setPreview(dataUrl);
      setForm((f) => ({ ...f, avatar: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (updateUser) updateUser(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-sm font-bold text-[#111827]">{isRw ? "Andika Profili" : "Edit Profile"}</h3>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 space-y-5">
          {/* Avatar upload */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative w-20 h-20 rounded-full overflow-hidden bg-emerald-100 flex items-center justify-center ring-2 ring-emerald-200">
              {preview ? (
                <img src={preview} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl font-bold text-emerald-600">{user?.name?.charAt(0) || "?"}</span>
              )}
              <button
                onClick={() => fileRef.current?.click()}
                className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors flex items-center justify-center"
              >
                <svg className="w-6 h-6 text-white opacity-0 hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.16a15.53 15.53 0 01-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                </svg>
              </button>
            </div>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
            <button onClick={() => fileRef.current?.click()} className="text-xs font-medium text-emerald-600 hover:text-emerald-500 transition-colors">
              {isRw ? "Shyira ifoto" : "Upload Photo"}
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">{isRw ? "Izina" : "Name"}</label>
            <input type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">{isRw ? "Intara" : "Province"}</label>
            <select value={form.province} onChange={(e) => setForm((f) => ({ ...f, province: e.target.value }))} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all">
              {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">{isRw ? "Telefoni" : "Phone"}</label>
            <input type="text" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all" />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 px-6 pb-6">
          <button onClick={onClose} className="px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition-all">{isRw ? "Guhagarika" : "Cancel"}</button>
          <button onClick={handleSave} className="px-5 py-2 rounded-xl text-sm font-medium bg-emerald-500 text-white hover:bg-emerald-400 transition-all">{isRw ? "Bika" : "Save"}</button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
