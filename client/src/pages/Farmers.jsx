import { useLanguage } from "../context/LanguageContext";

const farmerData = [
  { id: 1, name: "Jean-Pierre Habimana", farm: "Green Hills Cooperative", location: "Musanze", crops: "Irish Potatoes, Maize", status: "active", district: "Musanze" },
  { id: 2, name: "Mukamana Gisele", farm: "Sunrise Organic Farm", location: "Huye", crops: "Coffee, Bananas", status: "active", district: "Huye" },
  { id: 3, name: "Emmanuel Rukundo", farm: "Golden Fields", location: "Nyagatare", crops: "Maize, Beans, Sorghum", status: "active", district: "Nyagatare" },
  { id: 4, name: "Alice Uwimana", farm: "Lakeside Agro", location: "Rubavu", crops: "Tea, Pyrethrum", status: "active", district: "Rubavu" },
  { id: 5, name: "Patrick Habimana", farm: "Volcanoes View Farm", location: "Musanze", crops: "Irish Potatoes, Wheat", status: "active", district: "Burera" },
];

const Farmers = () => {
  const { lang } = useLanguage();
  const isRw = lang === "KIN";

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A]">{isRw ? "Abahinzi" : "Farmers"}</h1>
            <p className="text-sm text-gray-500 mt-1">{isRw ? "Abahinzi bahuza n'ikoranabuhanga ry'ikirere" : "Farmers connected with climate intelligence"}</p>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all">
            + {isRw ? "Ongera Umuhinzi" : "Add Farmer"}
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-emerald-50 text-left">
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">{isRw ? "Izina" : "Name"}</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">{isRw ? "Ishamba" : "Farm"}</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">{isRw ? "Akarere" : "District"}</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">{isRw ? "Ibigori" : "Crops"}</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">{isRw ? "Ibihe" : "Status"}</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">{isRw ? "Ibikorwa" : "Actions"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {farmerData.map((farmer) => (
                  <tr key={farmer.id} className="hover:bg-emerald-50/40 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-[#1F2937]">{farmer.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{farmer.farm}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{farmer.district}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{farmer.crops}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                        {isRw ? "Gukora" : "Active"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-emerald-600 hover:text-emerald-800 text-sm font-medium mr-4 transition-colors">
                        {isRw ? "Hindura" : "Edit"}
                      </button>
                      <button className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors">
                        {isRw ? "Siba" : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Farmers;
