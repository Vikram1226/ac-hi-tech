"use client";

import React from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { QuotationPDF, QuotationData } from "./QuotationPDF";
import { Download, Loader2 } from "lucide-react";

export default function DownloadBtn({ quoteData }: { quoteData: QuotationData }) {
  const [isMounted, setIsMounted] = React.useState(false);
  const [quoteId, setQuoteId] = React.useState("");
  const [date, setDate] = React.useState("");

  React.useEffect(() => {
    setIsMounted(true);
    // Initialize random data ONLY on client mount for 100% purity during initial render
    setQuoteId(`Q-${Math.floor(1000 + Math.random() * 9000)}`);
    setDate(new Date().toLocaleDateString());
  }, []);

  if (!isMounted) {
    return (
      <button className="bg-primary hover:bg-primary-light text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-primary/30 w-full opacity-50 cursor-not-allowed">
        <Loader2 size={20} className="animate-spin" />
        <span>Preparing PDF...</span>
      </button>
    );
  }

  return (
    <PDFDownloadLink
      document={<QuotationPDF data={quoteData} quoteId={quoteId} date={date} />}
      fileName={`Quotation_${quoteData.customerName?.replace(/\s+/g, '_') || 'Draft'}.pdf`}
      className="bg-primary hover:bg-primary-light text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-primary/30 w-full"
    >
      {({ loading }) => (
        loading ? (
           <>
              <Loader2 size={20} className="animate-spin" />
              <span>Generating PDF...</span>
           </>
        ) : (
           <>
              <Download size={20} />
              <span>Download PDF Quote</span>
           </>
        )
      )}
    </PDFDownloadLink>
  );
}
