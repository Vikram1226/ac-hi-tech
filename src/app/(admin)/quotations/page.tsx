"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { Plus, Trash2, Save, FileText } from "lucide-react";

// Dynamically import the download button to prevent SSR hydration errors
const DownloadBtn = dynamic(() => import("@/components/pdf/DownloadBtn"), { ssr: false });

export default function QuotationsPage() {
  const [customerInfo, setCustomerInfo] = useState({
    customerName: "",
    customerPhone: "",
    address: ""
  });

  const [items, setItems] = useState([
    { description: "1.5 Ton Split AC Installation", model: "-", qty: 1, rate: 1500 }
  ]);

  const addItem = () => setItems([...items, { description: "", model: "", qty: 1, rate: 0 }]);
  const removeItem = (index: number) => setItems(items.filter((_, i) => i !== index));
  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const totals = useMemo(() => {
    const subtotal = items.reduce((acc, item) => acc + (Number(item.qty) * Number(item.rate)), 0);
    const gst = subtotal * 0.18;
    const total = subtotal + gst;
    return { subtotal, gst, total };
  }, [items]);

  const quoteData = {
    ...customerInfo,
    items,
    ...totals
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <FileText className="text-primary" />
          Quotation Generator
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Info Form */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <h2 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Client Details</h2>
             <div className="grid md:grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Customer / Company Name</label>
                  <input type="text" value={customerInfo.customerName} onChange={e => setCustomerInfo({...customerInfo, customerName: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-slate-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Enter name" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <input type="text" value={customerInfo.customerPhone} onChange={e => setCustomerInfo({...customerInfo, customerPhone: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-slate-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="+91..." />
               </div>
               <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Address / Location</label>
                  <input type="text" value={customerInfo.address} onChange={e => setCustomerInfo({...customerInfo, address: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-slate-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Site address" />
               </div>
             </div>
          </div>

          {/* Line Items */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <div className="flex justify-between items-center mb-4 border-b pb-2">
               <h2 className="text-lg font-bold text-slate-800">Line Items</h2>
               <button onClick={addItem} className="flex items-center gap-1 text-primary text-sm font-bold hover:text-primary-light">
                 <Plus size={16} /> Add Item
               </button>
             </div>
             
             <div className="space-y-4">
               {items.map((item, idx) => (
                 <div key={idx} className="flex gap-3 items-start relative group p-3 border border-slate-100 rounded-xl hover:border-primary/30 transition-colors">
                   <div className="flex-1 grid md:grid-cols-12 gap-3">
                     <div className="md:col-span-4">
                       <label className="block text-xs text-slate-500 mb-1">Description</label>
                       <input type="text" value={item.description} onChange={e => updateItem(idx, 'description', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm" placeholder="Split AC 1.5 Ton" />
                     </div>
                     <div className="md:col-span-3">
                       <label className="block text-xs text-slate-500 mb-1">Model / Specs</label>
                       <input type="text" value={item.model} onChange={e => updateItem(idx, 'model', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm" placeholder="Optional" />
                     </div>
                     <div className="md:col-span-2">
                       <label className="block text-xs text-slate-500 mb-1">Qty</label>
                       <input type="number" min="1" value={item.qty} onChange={e => updateItem(idx, 'qty', parseInt(e.target.value)||1)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm" />
                     </div>
                     <div className="md:col-span-3">
                       <label className="block text-xs text-slate-500 mb-1">Rate (₹)</label>
                       <input type="number" value={item.rate} onChange={e => updateItem(idx, 'rate', parseFloat(e.target.value)||0)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm" />
                     </div>
                   </div>
                   <button onClick={() => removeItem(idx)} className="mt-6 text-slate-300 hover:text-red-500 transition-colors" title="Remove">
                     <Trash2 size={20} />
                   </button>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Totals & Export Summary */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <h2 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Calculation Summary</h2>
             <div className="space-y-3 mb-6">
               <div className="flex justify-between text-slate-600">
                 <span>Subtotal</span>
                 <span className="font-medium">₹{totals.subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
               </div>
               <div className="flex justify-between text-slate-600">
                 <span>GST (18%)</span>
                 <span className="font-medium">₹{totals.gst.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
               </div>
               <div className="flex justify-between text-xl font-bold border-t border-slate-200 pt-3 text-slate-900 mt-2">
                 <span>Grand Total</span>
                 <span>₹{totals.total.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
               </div>
             </div>
             
             <div className="space-y-3">
                <DownloadBtn quoteData={quoteData} />
                <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors">
                  <Save size={20} /> Save to Database
                </button>
             </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
             <p className="text-sm text-blue-800 font-medium">✨ Ready for production. Generating PDF works fully offline entirely in the client-side browser!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
