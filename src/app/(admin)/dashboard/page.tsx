import { Users, FileText, CheckCircle2, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    { label: "Total Leads (This Month)", value: "128", icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Quotations Sent", value: "45", icon: FileText, color: "text-indigo-500", bg: "bg-indigo-50" },
    { label: "Converted Deals", value: "32", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-50" },
    { label: "Revenue Est.", value: "₹4.5L", icon: TrendingUp, color: "text-amber-500", bg: "bg-amber-50" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
              <h3 className="text-3xl font-extrabold text-slate-900">{stat.value}</h3>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Leads</h2>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="text-slate-500 text-sm border-b">
                     <tr>
                        <th className="pb-3 font-medium">Name</th>
                        <th className="pb-3 font-medium">Service</th>
                        <th className="pb-3 font-medium">Date</th>
                        <th className="pb-3 font-medium">Status</th>
                     </tr>
                  </thead>
                  <tbody className="text-slate-700">
                     {[
                        { name: "Rahul M", srv: "AC Installation", date: "Today", status: "New", color: "bg-blue-100 text-blue-700" },
                        { name: "Tech Park IT", srv: "VRV AMC", date: "Yesterday", status: "Contacted", color: "bg-amber-100 text-amber-700" },
                        { name: "Priya S", srv: "Repair", date: "Apr 07", status: "Converted", color: "bg-green-100 text-green-700" },
                     ].map((l, i) => (
                        <tr key={i} className="border-b last:border-0 hover:bg-slate-50">
                           <td className="py-4 font-medium">{l.name}</td>
                           <td className="py-4">{l.srv}</td>
                           <td className="py-4 text-slate-500">{l.date}</td>
                           <td className="py-4">
                             <span className={`px-3 py-1 rounded-full text-xs font-bold ${l.color}`}>{l.status}</span>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
         <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h2>
            <div className="space-y-4">
               <a href="/quotations" className="block w-full bg-primary hover:bg-primary-light text-white text-center font-semibold py-3 rounded-xl transition-colors">
                 Create Quotation
               </a>
               <a href="/leads" className="block w-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-center font-semibold py-3 rounded-xl transition-colors">
                 View All Leads
               </a>
               <a href="/employees" className="block w-full border border-slate-200 hover:border-slate-300 text-slate-700 text-center font-semibold py-3 rounded-xl transition-colors">
                 Manage Attendance
               </a>
            </div>
         </div>
      </div>
    </div>
  );
}
