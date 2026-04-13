import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

Font.register({
  family: 'Open Sans',
  src: 'https://fonts.gstatic.com/s/opensans/v34/memSYaGs126MiZpBA-UvWbX2vVnXBbObj2OVZyOOSr4dVJWUgsjZ0B4gaVc.ttf',
});

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Open Sans', fontSize: 10, color: '#333' },
  headerSpace: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 40 },
  companyName: { fontSize: 24, fontWeight: 'bold', color: '#1e3a8a' }, // Primary blue
  companyDetails: { fontSize: 9, color: '#555', marginTop: 4, lineHeight: 1.4 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#ef4444', textAlign: 'right' }, // Red accent
  quoteInfo: { textAlign: 'right', marginTop: 10, fontSize: 10, color: '#555' },
  clientSection: { marginBottom: 30 },
  clientLabel: { fontSize: 10, fontWeight: 'bold', color: '#1e3a8a', marginBottom: 4 },
  table: { width: '100%', marginBottom: 30, borderTop: 1, borderTopColor: '#e2e8f0' },
  tableHeader: { flexDirection: 'row', backgroundColor: '#f8fafc', borderBottom: 1, borderBottomColor: '#e2e8f0', padding: 8, fontWeight: 'bold', color: '#1e3a8a' },
  tableRow: { flexDirection: 'row', borderBottom: 1, borderBottomColor: '#e2e8f0', padding: 8 },
  col1: { width: '5%' },
  col2: { width: '45%' },
  col3: { width: '15%', textAlign: 'center' },
  col4: { width: '15%', textAlign: 'right' },
  col5: { width: '20%', textAlign: 'right' },
  totalsContainer: { width: '40%', alignSelf: 'flex-end' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  grandTotalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderTop: 2, borderTopColor: '#1e3a8a', marginTop: 4 },
  grandTotalText: { fontSize: 12, fontWeight: 'bold', color: '#1e3a8a' },
  footer: { position: 'absolute', bottom: 40, left: 40, right: 40, textAlign: 'center', color: '#94a3b8', fontSize: 8, borderTop: 1, borderTopColor: '#e2e8f0', paddingTop: 10 },
  terms: { marginTop: 40, fontSize: 8, color: '#64748b' },
  termsTitle: { fontWeight: 'bold', marginBottom: 4 }
});

interface QuoteItem {
  description: string;
  model: string;
  qty: number;
  rate: number;
}

export interface QuotationData {
  customerName: string;
  customerPhone?: string;
  address?: string;
  items: QuoteItem[];
  subtotal: number;
  gst: number;
  total: number;
}

interface QuotationPDFProps {
  data: QuotationData;
  quoteId: string;
  date: string;
}

export const QuotationPDF = ({ data, quoteId, date }: QuotationPDFProps) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <View style={styles.headerSpace}>
        <View>
          <Text style={styles.companyName}>AC HI-TECH</Text>
          <Text style={styles.companyDetails}>
            Shop No: 2, GR Home&apos;s, 207, 4th Cross Rd,{'\n'}
            KSRP Quarters, Opp Rayasandra,{'\n'}
            Bengaluru, Karnataka 560100{'\n'}
            Phone: +91 98765 43210
          </Text>
        </View>
        <View>
          <Text style={styles.title}>QUOTATION</Text>
          <View style={styles.quoteInfo}>
            <Text>Date: {date}</Text>
            <Text>Quote #: {quoteId}</Text>
          </View>
        </View>
      </View>

      {/* Client Info */}
      <View style={styles.clientSection}>
        <Text style={styles.clientLabel}>Quotation For:</Text>
        <Text style={{ fontWeight: 'bold', fontSize: 12 }}>{data.customerName || 'Customer Name'}</Text>
        <Text>{data.customerPhone || 'Phone'}</Text>
        {data.address && <Text>{data.address}</Text>}
      </View>

      {/* Table */}
      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={styles.col1}>#</Text>
          <Text style={styles.col2}>Description & Model</Text>
          <Text style={styles.col3}>Qty</Text>
          <Text style={styles.col4}>Rate</Text>
          <Text style={styles.col5}>Amount</Text>
        </View>
        
        {data.items?.map((item, index) => (
          <View key={index} style={styles.tableRow}>
            <Text style={styles.col1}>{index + 1}</Text>
            <View style={styles.col2}>
              <Text style={{ fontWeight: 'bold' }}>{item.description}</Text>
              <Text style={{ fontSize: 8, color: '#64748b', marginTop: 2 }}>{item.model}</Text>
            </View>
            <Text style={styles.col3}>{item.qty}</Text>
            <Text style={styles.col4}>₹{Number(item.rate).toLocaleString()}</Text>
            <Text style={styles.col5}>₹{(Number(item.qty) * Number(item.rate)).toLocaleString()}</Text>
          </View>
        ))}
      </View>

      {/* Totals */}
      <View style={styles.totalsContainer}>
        <View style={styles.totalRow}>
          <Text>Subtotal:</Text>
          <Text>₹{data.subtotal?.toLocaleString()}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text>GST (18%):</Text>
          <Text>₹{data.gst?.toLocaleString()}</Text>
        </View>
        <View style={styles.grandTotalRow}>
          <Text style={styles.grandTotalText}>Total Amount:</Text>
          <Text style={styles.grandTotalText}>₹{data.total?.toLocaleString()}</Text>
        </View>
      </View>

      <View style={styles.terms}>
         <Text style={styles.termsTitle}>Terms & Conditions</Text>
         <Text>1. Quotation valid for 15 days.</Text>
         <Text>2. 50% advance along with PO, 50% on delivery before installation.</Text>
         <Text>3. Installation charges extra if not specifically mentioned.</Text>
         <Text>4. GST is charged at 18% as per standard norms.</Text>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        Thank you for your business. For any queries regarding this quotation, please contact us.
      </Text>
    </Page>
  </Document>
);
