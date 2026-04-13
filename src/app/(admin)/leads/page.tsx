import { createClient } from "@/lib/supabase/server";
import { Users, Filter, Calendar } from "lucide-react";
import { format } from "date-fns";

export default async function LeadsPage() {
  const supabase = await createClient();
  
  const { data: leads, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching leads:", error);
  }

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'new': return 'bg-blue-100 text-blue-700';
      case 'contacted': return 'bg-amber-100 text-amber-700';
      case 'converted': return 'bg-green-100 text-green-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <Users className="text-primary" />
          Lead Management
        </h1>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 font-medium py-2 px-4 rounded-lg flex items-center gap-2 hover:bg-slate-50 transition-colors">
            <Filter size={18} /> Filter Status
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                  <tr>
                     <th className="py-4 px-6">Lead ID</th>
                     <th className="py-4 px-6">Customer Name</th>
                     <th className="py-4 px-6">Contact Number</th>
                     <th className="py-4 px-6">Service Requested</th>
                     <th className="py-4 px-6">Date</th>
                     <th className="py-4 px-6">Status</th>
                     <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
               </thead>
               <tbody className="text-slate-700 divide-y divide-slate-100">
                  {(!leads || leads.length === 0) ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-500">
                        <div className="flex flex-col items-center gap-2">
                           <Calendar size={40} className="text-slate-200" />
                           <p>No leads found in the database.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    leads.map((l) => (
                      <tr key={l.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-6 font-medium text-slate-500 text-xs">#{l.id.slice(0, 8)}</td>
                        <td className="py-4 px-6 font-bold">{l.name}</td>
                        <td className="py-4 px-6">{l.phone}</td>
                        <td className="py-4 px-6 capitalize">{l.service}</td>
                        <td className="py-4 px-6 text-slate-500">
                          {l.created_at ? format(new Date(l.created_at), "dd MMM yyyy") : "-"}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(l.status)}`}>
                            {l.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button className="text-primary font-medium hover:underline">View Update</button>
                        </td>
                      </tr>
                    ))
                  )}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  )
}
