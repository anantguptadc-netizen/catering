/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Receipt,
  PiggyBank,
  TrendingUp,
  FileBarChart,
  UserCheck,
  ShieldCheck,
  MessageCircle,
  Plus,
  X,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Download,
  Upload,
  Printer,
  ChevronRight,
  TrendingDown,
  Percent
} from 'lucide-react';
import {
  EventInvoice,
  GeneralVoucher,
  FeedbackLog,
  AuditTrailLog,
  Booking
} from '../types';

interface FinanceAdminViewProps {
  bookings: Booking[];
  invoices: EventInvoice[];
  vouchers: GeneralVoucher[];
  feedbacks: FeedbackLog[];
  auditLogs: AuditTrailLog[];
  totalEarnings: number;
  totalExpenses: number;
  onAddVoucher: (vch: GeneralVoucher) => void;
  onAddInvoice: (inv: EventInvoice) => void;
  onAddFeedback: (fb: FeedbackLog) => void;
  onBackupRestore: (action: 'Backup' | 'Restore') => void;
  initialSubTab?: 'billing' | 'accounts' | 'reports' | 'feedback' | 'admin';
}

export default function FinanceAdminView({
  bookings,
  invoices,
  vouchers,
  feedbacks,
  auditLogs,
  totalEarnings,
  totalExpenses,
  onAddVoucher,
  onAddInvoice,
  onAddFeedback,
  onBackupRestore,
  initialSubTab
}: FinanceAdminViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'billing' | 'accounts' | 'reports' | 'feedback' | 'admin'>('billing');

  React.useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);
  
  // States for Invoice drafting tool (Submenu 15)
  const [showInvForm, setShowInvForm] = useState(false);
  const [selBookingNo, setSelBookingNo] = useState(bookings[0]?.no || '');
  const [invoiceActualGuests, setInvoiceActualGuests] = useState(bookings[0]?.guestCount || 200);
  const [chargeType, setChargeType] = useState<'Decoration' | 'Transportation' | 'Generator' | 'Accommodation' | 'Additional Menu' | 'Other'>('Generator');
  const [chargeDesc, setChargeDesc] = useState('Silent Genset fuel cost 12 hours run');
  const [chargeAmt, setChargeAmt] = useState(12000);
  const [invoiceDiscount, setInvoiceDiscount] = useState(5000);

  // States for New Voucher form (Submenu 16b)
  const [showVchForm, setShowVchForm] = useState(false);
  const [vchType, setVchType] = useState<GeneralVoucher['type']>('Receipt');
  const [vchGroup, setVchGroup] = useState('Direct Income');
  const [vchFrom, setVchFrom] = useState('');
  const [vchTo, setVchTo] = useState('');
  const [vchAmt, setVchAmt] = useState(10000);
  const [vchNarration, setVchNarration] = useState('');

  // States for Customer Feedback Form (Submenu 18)
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [fbEventNo, setFbEventNo] = useState(bookings[0]?.no || '');
  const [fbCustomer, setFbCustomer] = useState('');
  const [fbRating, setFbRating] = useState(5);
  const [fbFoodRating, setFbFoodRating] = useState(5);
  const [fbServiceRating, setFbServiceRating] = useState(5);
  const [fbStaffRating, setFbStaffRating] = useState(5);
  const [fbNotes, setFbNotes] = useState('');
  const [fbComplaints, setFbComplaints] = useState('');

  // Admin and System Simulation state
  const [backupActivity, setBackupActivity] = useState<string | null>(null);

  // Cost calculations for the Costing Engine
  const activeInvoice = invoices[0]; // Sample invoice for analysis
  
  // Calculations for dynamic P&L
  const netProfit = totalEarnings - totalExpenses;
  const gstLiability = Math.round(totalEarnings * 0.18);

  const handleCreateInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bobj = bookings.find(b => b.no === selBookingNo);
    if (!bobj) return;

    const basePkgRate = 850; // Mock base plate rate
    const guestDiff = Math.max(0, invoiceActualGuests - bobj.guestCount);
    const extraChargesVal = guestDiff * basePkgRate;
    
    const additionalServicesCost = Number(chargeAmt) || 0;
    const preTaxSubtotal = (bobj.guestCount * basePkgRate) + extraChargesVal + additionalServicesCost - Number(invoiceDiscount);
    const calculatedGST = Math.round(preTaxSubtotal * 0.18);
    const computedGrandTotal = preTaxSubtotal + calculatedGST;

    const newInvoice: EventInvoice = {
      invoiceNo: `INV-2026-${Date.now().toString().slice(-3)}`,
      date: new Date().toISOString().split('T')[0],
      bookingNo: selBookingNo,
      customerName: bobj.customerName,
      baseGuests: bobj.guestCount,
      actualGuests: Number(invoiceActualGuests),
      ratePerPlate: basePkgRate,
      extraGuestsCharge: extraChargesVal,
      additionalCharges: [
        { type: chargeType, notes: chargeDesc, amt: additionalServicesCost }
      ],
      discount: Number(invoiceDiscount) || 0,
      taxAmount: calculatedGST,
      totalBill: computedGrandTotal,
      paidAmount: computedGrandTotal, // assume cleared on simulation
      dueAmount: 0
    };

    onAddInvoice(newInvoice);
    setShowInvForm(false);
  };

  const handleVoucherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vchFrom || !vchTo) return;

    const newVch: GeneralVoucher = {
      id: `VCH-${Date.now().toString().slice(-3)}`,
      type: vchType,
      date: new Date().toISOString().split('T')[0],
      accountGroup: vchGroup,
      fromAccount: vchFrom,
      toAccount: vchTo,
      debitAmount: Number(vchAmt),
      creditAmount: Number(vchAmt),
      narration: vchNarration
    };

    onAddVoucher(newVch);
    setShowVchForm(false);
    setVchFrom('');
    setVchTo('');
    setVchNarration('');
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbCustomer) return;

    const newFb: FeedbackLog = {
      id: `FDB-${Date.now().toString().slice(-3)}`,
      eventNo: fbEventNo,
      customerName: fbCustomer,
      rating: Number(fbRating),
      foodQuality: Number(fbFoodRating),
      serviceQuality: Number(fbServiceRating),
      staffBehavior: Number(fbStaffRating),
      overallSatisfaction: Math.round((Number(fbFoodRating) + Number(fbServiceRating) + Number(fbStaffRating)) / 3),
      notes: fbNotes,
      complaints: fbComplaints,
      registeredDate: new Date().toISOString().split('T')[0]
    };

    onAddFeedback(newFb);
    setShowFeedbackForm(false);
    setFbCustomer('');
    setFbNotes('');
    setFbComplaints('');
  };

  const handleBackupRestoreFlow = (action: 'Backup' | 'Restore') => {
    setBackupActivity(`Executing ERP Database ${action} procedure...`);
    onBackupRestore(action);
    setTimeout(() => {
      setBackupActivity(`${action === 'Backup' ? 'Snapshot "Caterease_DB_June2026.json" successfully written to physical storage block.' : 'Restored physical state variables successfully.'}`);
    }, 1500);
  };

  return (
    <div className="space-y-6" id="finance-admin-root">
      
      {/* Module Title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Finance & Administrative Control Centre</h1>
        <p className="text-xs text-gray-500">Collect client invoices, audit tax books, review CRM comments and manage secure ERP system directories</p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-gray-150 overflow-x-auto text-xs bg-white p-1 rounded-xl shadow-3xs gap-1">
        <button
          onClick={() => setActiveSubTab('billing')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'billing' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Receipt className="w-3.5 h-3.5" /> Billing & Event Invoice
        </button>
        <button
          onClick={() => setActiveSubTab('accounts')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'accounts' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <PiggyBank className="w-3.5 h-3.5" /> Bookkeeping & Cash Vouchers
        </button>
        <button
          onClick={() => setActiveSubTab('reports')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'reports' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <FileBarChart className="w-3.5 h-3.5" /> MIS Analytics & GST Reports
        </button>
        <button
          onClick={() => setActiveSubTab('feedback')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'feedback' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <MessageCircle className="w-3.5 h-3.5" /> Reviews & CRM Feedback
        </button>
        <button
          onClick={() => setActiveSubTab('admin')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'admin' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" /> System Audit & DB Backups
        </button>
      </div>

      {/* SUB TAB 1: Billing & Invoice creation (Submenus 15 & Costings adjustments) */}
      {activeSubTab === 'billing' && (
        <div className="space-y-6" id="subtab-billing">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-gray-100 gap-3">
            <div>
              <p className="text-xs text-gray-400 font-mono">Deduct deposits and add outstanding markups</p>
              <h2 className="text-base font-bold text-gray-900">Event Billing Invoicing</h2>
            </div>
            
            <button
              onClick={() => setShowInvForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 hover:bg-black text-white rounded-xl flex items-center gap-1 shadow-3xs transition"
            >
              <Plus className="w-4 h-4" /> Issue Event Invoice
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {invoices.map(inv => (
              <div key={inv.invoiceNo} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start border-b border-gray-50 pb-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 p-1 px-2.5 rounded">
                        TAX INVOICE {inv.invoiceNo}
                      </span>
                      <h3 className="text-base font-bold text-gray-900 mt-2">{inv.customerName}</h3>
                      <p className="text-xs text-gray-400 font-mono">Date Issued: {inv.date} | Order No: {inv.bookingNo}</p>
                    </div>
                    <div className="text-right">
                      <span className="p-1 px-2 text-[9px] font-bold bg-emerald-50 text-emerald-600 rounded">
                        COMPLIANT GST 18%
                      </span>
                    </div>
                  </div>

                  {/* Calculations breakdown sheet */}
                  <div className="space-y-2 py-4 border-b border-gray-50 text-xs font-sans text-gray-600">
                    <div className="flex justify-between font-medium text-gray-800">
                      <span>Base portions portion: ({inv.baseGuests} guests count @ ₹{inv.ratePerPlate})</span>
                      <span className="font-mono">₹{(inv.baseGuests * inv.ratePerPlate).toLocaleString('en-IN')}</span>
                    </div>

                    {inv.actualGuests > inv.baseGuests && (
                      <div className="flex justify-between text-indigo-600 font-semibold bg-indigo-50/50 p-2 rounded-lg">
                        <span>👥 Plate count variation: ({inv.actualGuests - inv.baseGuests} extra plates @ ₹{inv.ratePerPlate})</span>
                        <span className="font-mono">₹{inv.extraGuestsCharge.toLocaleString('en-IN')}</span>
                      </div>
                    )}

                    {inv.additionalCharges.map((chg, id) => (
                      <div key={id} className="flex justify-between text-amber-700">
                        <span>⚡ {chg.type} Charge: ({chg.notes})</span>
                        <span className="font-mono">₹{chg.amt.toLocaleString('en-IN')}</span>
                      </div>
                    ))}

                    <div className="flex justify-between text-rose-500 font-medium">
                      <span>🎟️ Promotional Deductions/Discount:</span>
                      <span className="font-mono">-₹{inv.discount.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>CGST + SGST tax pool (18%):</span>
                      <span className="font-mono">₹{inv.taxAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Grand total summaries */}
                  <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-150/5 mt-4 text-xs font-sans">
                    <div>
                      <span className="text-gray-400 block text-[10px] uppercase">Invoice Total Grand Sum:</span>
                      <span className="text-lg font-black text-gray-900 font-mono">₹{inv.totalBill.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-gray-400 block text-[10px] uppercase">Settled Status:</span>
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded font-mono font-bold text-[10px]">
                        CLEARED & PAID
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 justify-end pt-5 text-xs">
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 border border-gray-150 text-gray-500 hover:bg-gray-50 rounded-xl font-semibold transition flex items-center gap-1 shadow-3xs"
                  >
                    <Printer className="w-3.5 h-3.5" /> PDF Paper Invoice
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB TAB 2: Bookkeeping Vouchers (Submenu 16) */}
      {activeSubTab === 'accounts' && (
        <div className="space-y-6" id="subtab-accounts">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-gray-100 gap-3">
            <div>
              <p className="text-xs text-gray-400 font-mono">Double entry ledger receipts & payments</p>
              <h2 className="text-base font-bold text-gray-900">Voucher Registries</h2>
            </div>
            
            <button
              onClick={() => setShowVchForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 hover:bg-black text-white rounded-xl flex items-center gap-1 shadow-3xs"
            >
              <Plus className="w-4 h-4" /> Create Journal Voucher
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-4">Voucher No</th>
                  <th className="p-4">Tx Date</th>
                  <th className="p-4">Voucher Nature</th>
                  <th className="p-4">Transferred From</th>
                  <th className="p-4">Transferred To</th>
                  <th className="p-4 text-right">Accounting Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 font-sans">
                {vouchers.map(vch => (
                  <tr key={vch.id} className="hover:bg-gray-50/50">
                    <td className="p-4 font-mono font-bold text-gray-500">{vch.id}</td>
                    <td className="p-4 text-gray-600">{vch.date}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase ${
                        vch.type === 'Receipt' ? 'bg-emerald-50 text-emerald-600' :
                        vch.type === 'Payment' ? 'bg-rose-50 text-rose-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {vch.type} - {vch.accountGroup}
                      </span>
                    </td>
                    <td className="p-4 font-semibold text-gray-900">{vch.fromAccount}</td>
                    <td className="p-4 font-semibold text-gray-900">{vch.toAccount}</td>
                    <td className="p-4 text-right font-mono font-extrabold text-xs text-gray-900">
                      ₹{vch.debitAmount.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB TAB 3: Real time MIS Reports & Costings analyses (Submenu 19) */}
      {activeSubTab === 'reports' && (
        <div className="space-y-6" id="subtab-reports">
          
          {/* Active Profitability dashboard costing engine */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs space-y-4">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="p-1.5 bg-emerald-50 text-emerald-600 rounded bg-emerald-50"><Percent className="w-5 h-5 text-emerald-600" /></span>
                <h3 className="text-base font-bold text-gray-900">Premium Event Costing Engine Projections</h3>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Real-time calculations for raw food cost, personnel salaries, and logistics markups</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-sans">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-150/4">
                <span className="text-[10px] text-gray-400 font-bold block uppercase mb-1 tracking-wider">Raw material food cost %</span>
                <span className="text-xl font-bold font-mono text-gray-800">22.8%</span>
                <p className="text-[10px] text-gray-400 mt-1">Highly lucrative threshold</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-150/4">
                <span className="text-[10px] text-gray-400 font-bold block uppercase mb-1 tracking-wider">Human Personnel salary allocations</span>
                <span className="text-xl font-bold font-mono text-gray-800">₹22,000 / event</span>
                <p className="text-[10px] text-gray-400 mt-1">1 chief, 2 helpers, 3 stewards</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-150/4">
                <span className="text-[10px] text-gray-400 font-bold block uppercase mb-1 tracking-wider">Dispatch Fuel & logistics</span>
                <span className="text-xl font-bold font-mono text-gray-800">₹7,800/transit</span>
                <p className="text-[10px] text-gray-400 mt-1">Cargo dispatches & vehicle routing</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-150/4">
                <span className="text-[10px] text-gray-400 font-bold block uppercase mb-1 tracking-wider">Projected Average Net Yield</span>
                <span className="text-xl font-bold font-mono text-emerald-600">38.4% Net Profit</span>
                <p className="text-[10px] text-emerald-600 mt-1 font-medium">Auto-deducted wastage</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Real-time Profit and Loss statement (Submenu 16) */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Corporate Trial Balance & P&L Sheet</h3>
              
              <div className="border border-gray-50 rounded-xl overflow-hidden divide-y divide-gray-50 text-xs">
                <div className="p-4 flex justify-between bg-emerald-50/20 font-bold text-emerald-800">
                  <span>Direct Revenue Receipts (Plate collections)</span>
                  <span className="font-mono text-xs">₹{totalEarnings.toLocaleString('en-IN')}</span>
                </div>

                <div className="p-4 flex justify-between font-medium text-gray-700">
                  <span>Less: Fresh Vegetables, Dairy, Meat raw stocks</span>
                  <span className="font-mono text-rose-500">-₹{(totalExpenses * 0.35).toFixed(0)}</span>
                </div>

                <div className="p-4 flex justify-between font-medium text-gray-700">
                  <span>Less: Kitchen Assistant & Waiters wages</span>
                  <span className="font-mono text-rose-500">-₹{(totalExpenses * 0.25).toFixed(0)}</span>
                </div>

                <div className="p-4 flex justify-between font-medium text-gray-700">
                  <span>Less: Gas Cylinders & Generator fuels</span>
                  <span className="font-mono text-rose-500">-₹{(totalExpenses * 0.15).toFixed(0)}</span>
                </div>

                <div className="p-4 flex justify-between font-medium text-gray-700">
                  <span>Less: Vehicle Fleet Maintenance and Toll transits</span>
                  <span className="font-mono text-rose-500">-₹{(totalExpenses * 0.10).toFixed(0)}</span>
                </div>

                <div className="p-4 flex justify-between bg-indigo-50 font-extrabold text-indigo-700">
                  <span>Net EBITDA Earnings Yield (Net profit)</span>
                  <span className="font-mono text-xs">₹{netProfit.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* GST Reports compliance (Submenu 16) */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">GST 18% Compliance & Tax returns reports</h3>
                
                <div className="space-y-4 text-xs font-sans">
                  <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-150/4">
                    <div>
                      <span className="font-bold text-gray-800 block">Outward Tax (Liability CGST+SGST)</span>
                      <p className="text-[10px] text-gray-400">Total collected taxes on generated invoices</p>
                    </div>
                    <span className="text-base font-extrabold font-mono text-gray-700">₹{gstLiability.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-150/4">
                    <div>
                      <span className="font-bold text-gray-800 block">Simulated ITC (Input Tax Credit)</span>
                      <p className="text-[10px] text-gray-400">Total inward taxes claimed on vendor raw stock POs</p>
                    </div>
                    <span className="text-base font-extrabold font-mono text-emerald-600">₹{(gstLiability * 0.45).toFixed(0)}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-50 pt-4 mt-4 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Estimated Net Payable GST (CGST+SGST):</span>
                  <span className="text-lg font-black font-mono text-indigo-600">₹{(gstLiability - (gstLiability * 0.45)).toFixed(0)}</span>
                </div>
                
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 bg-gray-900 border border-gray-950 hover:bg-black text-white text-[11px] font-bold rounded-xl flex items-center gap-1 shadow-3xs"
                >
                  <Download className="w-3.5 h-3.5" /> GSTR-1 File Export
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SUB TAB 4: Customer Review & Feedback logs (Submenu 18) */}
      {activeSubTab === 'feedback' && (
        <div className="space-y-6" id="subtab-feedback">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-gray-100 gap-3">
            <div>
              <p className="text-xs text-gray-400 font-mono">Collect guest feedback on quality metrics</p>
              <h2 className="text-base font-bold text-gray-900">CRM Quality Audit Logs</h2>
            </div>
            
            <button
              onClick={() => setShowFeedbackForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 hover:bg-black text-white rounded-xl flex items-center gap-1 shadow-3xs transition"
            >
              <Plus className="w-4 h-4" /> Register Guest Feedback
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans text-xs text-gray-600">
            {feedbacks.map(fb => (
              <div key={fb.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start border-b border-gray-50 pb-3.5">
                    <div>
                      <span className="text-[9px] font-mono font-bold bg-amber-50 text-amber-700 p-0.5 px-2 rounded">
                        CRM FEEDBACK {fb.id}
                      </span>
                      <h4 className="font-extrabold text-[#111] text-sm mt-1.5">{fb.customerName}</h4>
                      <p className="text-[10px] text-gray-400 font-mono">Assoc Booking: {fb.eventNo} | Date: {fb.registeredDate}</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-[9px] text-gray-400">Yield score rating</p>
                      <p className="text-lg font-black text-amber-500 font-mono">{fb.overallSatisfaction}/5 Stars</p>
                    </div>
                  </div>

                  {/* Rating parameters */}
                  <div className="grid grid-cols-3 gap-2.5 py-4 border-b border-gray-50 text-[10px]">
                    <div className="bg-gray-50 p-2.5 rounded-lg text-center">
                      <span className="text-gray-400 block mb-0.5 font-bold uppercase">Food Quality</span>
                      <span className="font-bold text-gray-800">{fb.foodQuality}/5</span>
                    </div>
                    <div className="bg-gray-50 p-2.5 rounded-lg text-center">
                      <span className="text-gray-400 block mb-0.5 font-bold uppercase">Service Speed</span>
                      <span className="font-bold text-gray-800">{fb.serviceQuality}/5</span>
                    </div>
                    <div className="bg-gray-50 p-2.5 rounded-lg text-center">
                      <span className="text-gray-400 block mb-0.5 font-bold uppercase">Staff Behavior</span>
                      <span className="font-bold text-gray-800">{fb.staffBehavior}/5</span>
                    </div>
                  </div>

                  {/* Comments notes */}
                  <div className="mt-3 text-xs italic text-gray-700 leading-relaxed font-sans">
                    " {fb.notes || 'No remarks recorded.'} "
                  </div>

                  {fb.complaints && (
                    <div className="p-3 bg-red-50/50 rounded-lg border border-red-100 text-[11px] text-red-700 mt-3 font-mono">
                      🚨 REGISTERED COMPLAINT: {fb.complaints}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB TAB 5: Super Admin db audit (Submenu 20) */}
      {activeSubTab === 'admin' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans text-xs" id="subtab-admin">
          
          {/* Controls backups and config */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs space-y-5">
            <div>
              <h3 className="text-base font-bold text-gray-900">Super Admin ERP Settings</h3>
              <p className="text-xs text-gray-500 mt-0.5">Physical local storage backups & configurations</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="flex gap-2">
                <button
                  onClick={() => handleBackupRestoreFlow('Backup')}
                  className="flex-1 py-3 text-center border border-gray-150 rounded-xl hover:bg-gray-50 text-gray-700 font-bold flex items-center justify-center gap-1 shadow-3xs transition"
                >
                  <Download className="w-4 h-4 text-gray-400" /> Export DB Backup
                </button>
                <button
                  onClick={() => handleBackupRestoreFlow('Restore')}
                  className="flex-1 py-3 text-center bg-gray-50 hover:bg-gray-100 rounded-xl text-gray-700 font-bold flex items-center justify-center gap-1 transition"
                >
                  <Upload className="w-4 h-4 text-gray-400" /> Restore Snapshot
                </button>
              </div>

              {backupActivity && (
                <div className="p-3.5 bg-indigo-50/50 text-indigo-800 rounded-xl border border-indigo-100 font-mono text-[10px] animate-pulse">
                  {backupActivity}
                </div>
              )}
            </div>

            <div className="border-t border-gray-50 pt-4 space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase block">Active security rights:</span>
              <p className="text-gray-600 block leading-tight">Your browser login has been established as <b>ROLE: SUPER ADMN</b> which allows direct double-entry journal postings, inventory write offs, and CRM complaints removal.</p>
            </div>
          </div>

          {/* System Audit logs (Submenu 20f) */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-gray-900 mb-4">ERP Enterprise Activity Audit Trail</h3>
              
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {auditLogs.map(log => (
                  <div key={log.id} className="p-3 bg-gray-50 rounded-xl border border-gray-150/1 text-[11px] text-gray-600 space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
                      <span>Log stamp: {log.timestamp}</span>
                      <span>User ID: {log.user}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-bold text-gray-800">[{log.action}]</span>
                      <p className="text-gray-700 flex-1">{log.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[10px] text-gray-400 italic text-center border-t border-gray-50 pt-4 mt-4">
              🛡️ Under ISO 22000 catering security protocols, audit trails are hardcoded in physical local log caches and cannot be doctored.
            </p>
          </div>

        </div>
      )}

      {/* MODAL 1: CREATE EVENT INVOICE */}
      <AnimatePresence>
        {showInvForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 font-sans">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">Issue Event Invoice</h3>
                <button onClick={() => setShowInvForm(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateInvoiceSubmit} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Select Event Booking</label>
                    <select
                      value={selBookingNo}
                      onChange={(e) => setSelBookingNo(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      {bookings.map(b => (
                        <option key={b.no} value={b.no}>{b.name} (Plan: {b.guestCount} pax)</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Actual Guest plates consumed</label>
                    <input
                      type="number"
                      required
                      value={invoiceActualGuests}
                      onChange={(e) => setInvoiceActualGuests(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3">
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase">Accessory Additional Fees markups</h4>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <label className="block text-[10px] text-gray-500 mb-1">Accessory Class</label>
                      <select
                        value={chargeType}
                        onChange={(e) => setChargeType(e.target.value as any)}
                        className="w-full p-2 bg-white border border-gray-150/10 rounded-lg text-[11px]"
                      >
                        <option value="Generator">Generator fuel markup</option>
                        <option value="Transportation">Transportation dispatch</option>
                        <option value="Decoration">Exotic Flowers Decor</option>
                        <option value="Additional Menu">Desserts Fountain</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 mb-1">Details description</label>
                      <input
                        type="text"
                        value={chargeDesc}
                        onChange={(e) => setChargeDesc(e.target.value)}
                        className="w-full p-2 bg-white border border-gray-150/10 rounded-lg text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 mb-1">Accessory Fee (₹)</label>
                      <input
                        type="number"
                        value={chargeAmt}
                        onChange={(e) => setChargeAmt(Number(e.target.value))}
                        className="w-full p-2 bg-white border border-gray-150/10 rounded-lg text-[11px] font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Promotional Discount deduction (₹)</label>
                  <input
                    type="number"
                    value={invoiceDiscount}
                    onChange={(e) => setInvoiceDiscount(Number(e.target.value))}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                  />
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowInvForm(false)}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    Export compliant tax Invoice
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: JOURNAL VOUCHER */}
      <AnimatePresence>
        {showVchForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4 font-sans">
                <h3 className="text-lg font-bold text-gray-900">Post Double-Entry Journal</h3>
                <button onClick={() => setShowVchForm(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleVoucherSubmit} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Voucher Nature</label>
                    <select
                      value={vchType}
                      onChange={(e) => setVchType(e.target.value as any)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      <option value="Receipt">📥 Cash/Cheque Receipt</option>
                      <option value="Payment">📤 Expense payment</option>
                      <option value="Journal">🔧 Book Adjustment Journal</option>
                      <option value="Contra">🏦 Contra Bank/Cash transfer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Account Category Group</label>
                    <input
                      type="text"
                      value={vchGroup}
                      onChange={(e) => setVchGroup(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">From Account (Credit)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Cash in Hand, Grover advance"
                      value={vchFrom}
                      onChange={(e) => setVchFrom(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">To Account (Debit)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bank Account, Fuel expenses"
                      value={vchTo}
                      onChange={(e) => setVchTo(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Accounting Value (₹)</label>
                    <input
                      type="number"
                      required
                      value={vchAmt}
                      onChange={(e) => setVchAmt(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Narration Statement</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Received portion advance..."
                      value={vchNarration}
                      onChange={(e) => setVchNarration(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowVchForm(false)}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    Post Voucher Statement
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: SUBMIT FEEDBACK */}
      <AnimatePresence>
        {showFeedbackForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">CRM Feedback & Complaint Intake</h3>
                <button onClick={() => setShowFeedbackForm(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleFeedbackSubmit} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Event Order Ref</label>
                    <select
                      value={fbEventNo}
                      onChange={(e) => setFbEventNo(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-semibold"
                    >
                      {bookings.map(b => (
                        <option key={b.no} value={b.no}>{b.no} - {b.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Guest Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Nair"
                      value={fbCustomer}
                      onChange={(e) => setFbCustomer(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                  <div>
                    <label className="block text-gray-400 font-bold uppercase mb-1">Food</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={5}
                      value={fbFoodRating}
                      onChange={(e) => setFbFoodRating(Number(e.target.value))}
                      className="w-full p-2 bg-gray-50 border border-gray-100 rounded-lg text-xs text-center font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 font-bold uppercase mb-1">Service</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={5}
                      value={fbServiceRating}
                      onChange={(e) => setFbServiceRating(Number(e.target.value))}
                      className="w-full p-2 bg-gray-50 border border-gray-100 rounded-lg text-xs text-center font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 font-bold uppercase mb-1">Staff</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={5}
                      value={fbStaffRating}
                      onChange={(e) => setFbStaffRating(Number(e.target.value))}
                      className="w-full p-2 bg-gray-50 border border-gray-100 rounded-lg text-xs text-center font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 font-bold uppercase mb-1">Overall</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={5}
                      value={fbRating}
                      onChange={(e) => setFbRating(Number(e.target.value))}
                      className="w-full p-2 bg-gray-50 border border-gray-100 rounded-lg text-xs text-center font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Praise / Remarks</label>
                  <textarea
                    rows={2}
                    placeholder="Excellent service, paneer tikka was great..."
                    value={fbNotes}
                    onChange={(e) => setFbNotes(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Complaints details (Immediate Redressal)</label>
                  <input
                    type="text"
                    placeholder="e.g. Delayed service star-up by 20 mins..."
                    value={fbComplaints}
                    onChange={(e) => setFbComplaints(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowFeedbackForm(false)}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    Post Review Entry
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
