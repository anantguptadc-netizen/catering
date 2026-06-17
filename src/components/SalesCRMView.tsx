/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  UserPlus,
  History,
  PhoneCall,
  FileText,
  CheckCircle,
  Plus,
  Search,
  MessageCircle,
  TrendingUp,
  AlertCircle,
  Building,
  Briefcase,
  Printer,
  X,
  CreditCard,
  DollarSign
} from 'lucide-react';
import {
  Customer,
  CustomerType,
  Enquiry,
  EnquiryStatus,
  FollowUpLog,
  Quotation,
  Package
} from '../types';

interface SalesCRMViewProps {
  customers: Customer[];
  enquiries: Enquiry[];
  packages: Package[];
  quotations: Quotation[];
  onAddCustomer: (customer: Customer) => void;
  onAddEnquiry: (enquiry: Enquiry) => void;
  onAddQuotation: (quotation: Quotation) => void;
  onUpdateEnquiryStatus: (no: string, status: EnquiryStatus, followUp: FollowUpLog) => void;
  onApproveQuotation: (no: string, status: 'Approved' | 'Rejected') => void;
  onEditCustomer: (id: string, updated: Customer) => void;
  onDeleteCustomer: (id: string) => void;
  onEditEnquiry: (no: string, updated: Enquiry) => void;
  onDeleteEnquiry: (no: string) => void;
  onEditQuotation: (no: string, updated: Quotation) => void;
  onDeleteQuotation: (no: string) => void;
  initialSubTab?: 'registration' | 'history' | 'enquiries' | 'followup' | 'quotations' | 'comparison';
}

export default function SalesCRMView({
  customers,
  enquiries,
  packages,
  quotations,
  onAddCustomer,
  onAddEnquiry,
  onAddQuotation,
  onUpdateEnquiryStatus,
  onApproveQuotation,
  onEditCustomer,
  onDeleteCustomer,
  onEditEnquiry,
  onDeleteEnquiry,
  onEditQuotation,
  onDeleteQuotation,
  initialSubTab
}: SalesCRMViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'registration' | 'history' | 'enquiries' | 'followup' | 'quotations' | 'comparison'>('registration');

  React.useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  const [customerSearch, setCustomerSearch] = useState('');
  const [enquirySearch, setEnquirySearch] = useState('');
  
  // Modals / Forms
  const [showCustForm, setShowCustForm] = useState(false);
  const [showEnqForm, setShowEnqForm] = useState(false);
  const [showQuoForm, setShowQuoForm] = useState(false);
  const [selectedCustHistory, setSelectedCustHistory] = useState<Customer | null>(null);
  const [selectedEnqFollow, setSelectedEnqFollow] = useState<Enquiry | null>(null);

  // States to track which entity is being updated
  const [editingCust, setEditingCust] = useState<Customer | null>(null);
  const [editingEnq, setEditingEnq] = useState<Enquiry | null>(null);
  const [editingQuo, setEditingQuo] = useState<Quotation | null>(null);

  // States for New Customer Form
  const [newCust, setNewCust] = useState<Partial<Customer>>({
    type: CustomerType.Individual,
    name: '',
    companyName: '',
    contactPerson: '',
    mobile: '',
    alternateMobile: '',
    email: '',
    address: '',
    city: 'Pune',
    state: 'Maharashtra',
    gstNumber: '',
    panNumber: '',
    category: 'Standard Individual',
    referenceSource: 'Direct Store',
    notes: ''
  });

  // States for New Enquiry
  const [newEnq, setNewEnq] = useState<Partial<Enquiry>>({
    customerName: '',
    mobileNumber: '',
    eventType: 'Wedding',
    guestCount: 100,
    eventDate: '2026-07-15',
    eventTime: '19:00',
    venue: '',
    occasion: '',
    budgetRange: 'Rs. 700 - 900',
    leadSource: 'Google Ad',
    specialRequirements: ''
  });

  // States for Follow Up Form
  const [newFollowUpNote, setNewFollowUpNote] = useState('');
  const [newFollowUpStatus, setNewFollowUpStatus] = useState<EnquiryStatus>(EnquiryStatus.Hot);

  // States for Quotation Draft
  const [quoCustName, setQuoCustName] = useState('');
  const [quoEvent, setQuoEvent] = useState('Wedding');
  const [quoGuests, setQuoGuests] = useState(100);
  const [quoVenue, setQuoVenue] = useState('');
  const [quoPkgCode, setQuoPkgCode] = useState(packages[0]?.code || '');
  const [quoExtraDesc, setQuoExtraDesc] = useState('');
  const [quoExtraCost, setQuoExtraCost] = useState(0);

  // Filter lists
  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) || 
    (c.companyName && c.companyName.toLowerCase().includes(customerSearch.toLowerCase())) ||
    c.mobile.includes(customerSearch)
  );

  const filteredEnquiries = enquiries.filter(e =>
    e.customerName.toLowerCase().includes(enquirySearch.toLowerCase()) ||
    e.mobileNumber.includes(enquirySearch) ||
    e.eventType.toLowerCase().includes(enquirySearch.toLowerCase())
  );

  // Handle Form Submits
  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCust.name || !newCust.mobile) return;
    if (editingCust) {
      const updatedCust: Customer = {
        ...editingCust,
        type: newCust.type || CustomerType.Individual,
        name: newCust.name,
        companyName: newCust.companyName,
        contactPerson: newCust.contactPerson,
        mobile: newCust.mobile,
        alternateMobile: newCust.alternateMobile,
        email: newCust.email || '',
        address: newCust.address || '',
        city: newCust.city || 'Pune',
        state: newCust.state || 'Maharashtra',
        gstNumber: newCust.gstNumber,
        panNumber: newCust.panNumber,
        category: newCust.category || 'Standard',
        referenceSource: newCust.referenceSource || 'Direct Store',
        notes: newCust.notes
      };
      onEditCustomer(editingCust.id, updatedCust);
      setEditingCust(null);
    } else {
      const customerToAdd: Customer = {
        id: `CUST-${Date.now().toString().slice(-3)}`,
        type: newCust.type || CustomerType.Individual,
        name: newCust.name,
        companyName: newCust.companyName,
        contactPerson: newCust.contactPerson,
        mobile: newCust.mobile,
        alternateMobile: newCust.alternateMobile,
        email: newCust.email || '',
        address: newCust.address || '',
        city: newCust.city || 'Pune',
        state: newCust.state || 'Maharashtra',
        gstNumber: newCust.gstNumber,
        panNumber: newCust.panNumber,
        category: newCust.category || 'Standard',
        referenceSource: newCust.referenceSource || 'Direct Store',
        notes: newCust.notes,
        outstandingDues: 0,
        history: []
      };
      onAddCustomer(customerToAdd);
    }
    setShowCustForm(false);
    // Reset Partial
    setNewCust({
      type: CustomerType.Individual, name: '', companyName: '', contactPerson: '', mobile: '', email: '', address: '', city: 'Pune', state: 'Maharashtra', category: 'Standard Individual', referenceSource: 'Direct Store'
    });
  };

  const handleCreateEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEnq.customerName || !newEnq.mobileNumber) return;
    if (editingEnq) {
      const updatedEnq: Enquiry = {
        ...editingEnq,
        customerName: newEnq.customerName,
        mobileNumber: newEnq.mobileNumber,
        eventType: newEnq.eventType || 'Wedding',
        guestCount: Number(newEnq.guestCount) || 100,
        eventDate: newEnq.eventDate || '2026-07-15',
        eventTime: newEnq.eventTime || '19:00',
        venue: newEnq.venue || '',
        occasion: newEnq.occasion || '',
        budgetRange: newEnq.budgetRange || 'Standard',
        leadSource: newEnq.leadSource || 'Walk-in',
        specialRequirements: newEnq.specialRequirements || ''
      };
      onEditEnquiry(editingEnq.no, updatedEnq);
      setEditingEnq(null);
      if (selectedEnqFollow && selectedEnqFollow.no === editingEnq.no) {
        setSelectedEnqFollow(updatedEnq);
      }
    } else {
      const enquiryToAdd: Enquiry = {
        no: `ENQ-2026-${Date.now().toString().slice(-3)}`,
        date: new Date().toISOString().split('T')[0],
        customerName: newEnq.customerName,
        mobileNumber: newEnq.mobileNumber,
        eventType: newEnq.eventType || 'Wedding',
        guestCount: Number(newEnq.guestCount) || 100,
        eventDate: newEnq.eventDate || '2026-07-15',
        eventTime: newEnq.eventTime || '19:00',
        venue: newEnq.venue || '',
        occasion: newEnq.occasion || '',
        budgetRange: newEnq.budgetRange || 'Standard',
        leadSource: newEnq.leadSource || 'Walk-in',
        specialRequirements: newEnq.specialRequirements || '',
        status: EnquiryStatus.Hot,
        followUps: []
      };
      onAddEnquiry(enquiryToAdd);
    }
    setShowEnqForm(false);
  };

  const handleAddFollowup = (no: string) => {
    if (!newFollowUpNote) return;
    const follow: FollowUpLog = {
      id: `FL-${Date.now().toString().slice(-3)}`,
      date: new Date().toISOString().split('T')[0],
      notes: newFollowUpNote,
      status: newFollowUpStatus
    };
    onUpdateEnquiryStatus(no, newFollowUpStatus, follow);
    setNewFollowUpNote('');
    // Update active view
    const updated = enquiries.find(e => e.no === no);
    if (updated) {
      setSelectedEnqFollow({
        ...updated,
        status: newFollowUpStatus,
        followUps: [...updated.followUps, follow]
      });
    }
  };

  const handleGenerateQuotation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoCustName) return;
    const selectedPkg = packages.find(p => p.code === quoPkgCode);
    const baseP = selectedPkg ? selectedPkg.pricePerPlate * quoGuests : 500 * quoGuests;
    const extraServicesList = quoExtraDesc ? [{ desc: quoExtraDesc, cost: Number(quoExtraCost) || 0 }] : [];
    const subtotal = baseP + (Number(quoExtraCost) || 0);
    const taxes = Math.round(subtotal * 0.18);
    const total = subtotal + taxes;

    if (editingQuo) {
      const updatedQuo: Quotation = {
        ...editingQuo,
        customerName: quoCustName,
        eventType: quoEvent,
        venue: quoVenue,
        guestCount: quoGuests,
        packageCode: quoPkgCode,
        packageName: selectedPkg ? selectedPkg.name : 'Custom Selection',
        basePrice: baseP,
        additionalServices: extraServicesList,
        taxAmount: taxes,
        totalAmount: total
      };
      onEditQuotation(editingQuo.no, updatedQuo);
      setEditingQuo(null);
    } else {
      const quotationToAdd: Quotation = {
        no: `QUO-2026-${Date.now().toString().slice(-3)}`,
        date: new Date().toISOString().split('T')[0],
        customerId: 'CUST-TEMP',
        customerName: quoCustName,
        eventType: quoEvent,
        venue: quoVenue,
        guestCount: quoGuests,
        packageCode: quoPkgCode,
        packageName: selectedPkg ? selectedPkg.name : 'Custom Selection',
        basePrice: baseP,
        additionalServices: extraServicesList,
        taxesPercent: 18,
        taxAmount: taxes,
        totalAmount: total,
        status: 'Sent'
      };
      onAddQuotation(quotationToAdd);
    }
    setShowQuoForm(false);
  };

  return (
    <div className="space-y-6" id="sales-crm-root">
      {/* Module Title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">Customer Relationship & Quotes Hub</h1>
        <p className="text-xs text-gray-500">Track and nurture clients from warm raw leads to approved contract event agreements</p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-gray-100 overflow-x-auto text-xs w-full bg-white p-1 rounded-xl shadow-3xs gap-1">
        <button
          onClick={() => { setActiveSubTab('registration'); setSelectedCustHistory(null); }}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'registration' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Users className="w-3.5 h-3.5" /> Customer Registration
        </button>
        <button
          onClick={() => { setActiveSubTab('history'); setSelectedCustHistory(null); }}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'history' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <History className="w-3.5 h-3.5" /> Customer Lifecycle History
        </button>
        <button
          onClick={() => { setActiveSubTab('enquiries'); setSelectedEnqFollow(null); }}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'enquiries' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <PhoneCall className="w-3.5 h-3.5" /> Catering Enquiries Pool
        </button>
        <button
          onClick={() => { setActiveSubTab('quotations'); }}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'quotations' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <FileText className="w-3.5 h-3.5" /> Quotation costing Engine
        </button>
      </div>

      {/* SUB TAB 1: Customer Registration */}
      {activeSubTab === 'registration' && (
        <div className="space-y-4" id="subtab-cust-registration">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search registered accounts..."
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs border border-gray-100 bg-white rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-3xs"
              />
            </div>
            
            <button
              onClick={() => setShowCustForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl flex items-center gap-1 shadow-3xs transition"
            >
              <UserPlus className="w-3.5 h-3.5" /> Register Client Account
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-4">Client ID</th>
                  <th className="p-4">Type / Name</th>
                  <th className="p-4">Contact Handsets</th>
                  <th className="p-4">GST/PAN Numbers</th>
                  <th className="p-4">Category / Source</th>
                  <th className="p-4 text-right">Dues Ledger</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredCustomers.map(cust => (
                  <tr key={cust.id} className="hover:bg-gray-50/50">
                    <td className="p-4 font-mono font-bold text-gray-500">{cust.id}</td>
                    <td className="p-4">
                      <div>
                        <div className="flex items-center gap-1.5">
                          {cust.type === CustomerType.Corporate ? (
                            <Building className="w-3.5 h-3.5 text-indigo-500" />
                          ) : cust.type === CustomerType.Government ? (
                            <Briefcase className="w-3.5 h-3.5 text-rose-500" />
                          ) : (
                            <Users className="w-3.5 h-3.5 text-amber-500" />
                          )}
                          <p className="font-semibold text-gray-900">{cust.name}</p>
                        </div>
                        {cust.companyName && <p className="text-[10px] text-gray-400 font-sans mt-0.5">{cust.companyName}</p>}
                      </div>
                    </td>
                    <td className="p-4 text-gray-700">
                      <p>{cust.mobile}</p>
                      <p className="text-[10px] text-gray-400">{cust.email}</p>
                    </td>
                    <td className="p-4 font-mono text-gray-600">
                      <p>{cust.gstNumber || 'No GST Registered'}</p>
                      <p className="text-[10px] text-gray-400">PAN: {cust.panNumber || 'N/A'}</p>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 bg-gray-100 font-medium text-gray-600 rounded text-[10px] font-sans">{cust.category}</span>
                      <p className="text-[10px] text-gray-400 mt-1">Ref: {cust.referenceSource}</p>
                    </td>
                    <td className="p-4 text-right">
                      <p className={`font-mono font-bold ${cust.outstandingDues > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                        ₹{cust.outstandingDues.toLocaleString('en-IN')}
                      </p>
                      <button 
                        onClick={() => { setSelectedCustHistory(cust); setActiveSubTab('history'); }}
                        className="text-[10px] text-indigo-600 hover:underline mt-0.5"
                      >
                        View lifecycle file &rarr;
                      </button>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingCust(cust);
                            setNewCust({
                              type: cust.type,
                              name: cust.name,
                              companyName: cust.companyName || '',
                              contactPerson: cust.contactPerson || '',
                              mobile: cust.mobile,
                              alternateMobile: cust.alternateMobile || '',
                              email: cust.email || '',
                              address: cust.address || '',
                              city: cust.city,
                              state: cust.state,
                              gstNumber: cust.gstNumber || '',
                              panNumber: cust.panNumber || '',
                              category: cust.category,
                              referenceSource: cust.referenceSource,
                              notes: cust.notes || ''
                            });
                            setShowCustForm(true);
                          }}
                          className="px-2 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded font-bold uppercase text-[9px]"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete client account ${cust.name}? This will remove ledger details.`)) {
                              onDeleteCustomer(cust.id);
                            }
                          }}
                          className="px-2 py-1 bg-red-55/2 bg-red-50 text-red-700 hover:bg-red-100 rounded font-bold uppercase text-[9px]"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB TAB 2: Customer History */}
      {activeSubTab === 'history' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="subtab-cust-history">
          {/* List of select-cards */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-3 h-[450px] overflow-y-auto">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select Account Directory</h3>
            {customers.map(cust => (
              <button
                key={cust.id}
                onClick={() => setSelectedCustHistory(cust)}
                className={`w-full p-4 text-left rounded-xl border text-xs font-sans transition ${
                  selectedCustHistory?.id === cust.id 
                    ? 'border-gray-900 bg-gray-50 shadow-3xs' 
                    : 'border-gray-100 hover:bg-gray-50'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono font-bold text-[10px] text-gray-400">{cust.id}</span>
                  <span className="text-[10px] text-gray-500">{cust.type}</span>
                </div>
                <p className="font-bold text-gray-900 mt-1">{cust.name}</p>
                <p className="text-[10px] text-gray-400">{cust.mobile} | {cust.city}</p>
                
                <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-gray-50 text-[10px] font-medium font-sans">
                  <span className="text-gray-400">Ledger dues:</span>
                  <span className={cust.outstandingDues > 0 ? 'text-rose-500 font-bold' : 'text-emerald-500 font-bold'}>
                    ₹{cust.outstandingDues.toLocaleString('en-IN')}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Customer History Log File */}
          <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 min-h-[450px]">
            {selectedCustHistory ? (
              <div className="space-y-6">
                <div className="flex justify-between items-start border-b border-gray-100 pb-5">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase p-1 px-2.5 bg-gray-100 text-gray-600 rounded">
                      Account Card {selectedCustHistory.id}
                    </span>
                    <h2 className="text-lg font-bold text-gray-900 mt-2">{selectedCustHistory.name}</h2>
                    <p className="text-xs text-gray-500">{selectedCustHistory.address}, {selectedCustHistory.city}, {selectedCustHistory.state}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400">Total Ledger Outstanding dues</p>
                    <p className="text-2xl font-black font-mono text-rose-600 mt-1">
                      ₹{selectedCustHistory.outstandingDues.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-55/4">
                    <span className="text-[9px] text-gray-400 uppercase tracking-wider font-bold">Email registered</span>
                    <p className="text-xs text-gray-800 font-medium truncate mt-1">{selectedCustHistory.email || 'None'}</p>
                  </div>
                  <div className="bg-gray-55/4 bg-gray-50 p-4 rounded-xl border border-gray-55/4">
                    <span className="text-[9px] text-gray-400 uppercase tracking-wider font-bold">GST registration</span>
                    <p className="text-xs text-mono text-gray-800 font-mono font-bold mt-1 uppercase">{selectedCustHistory.gstNumber || 'N/A'}</p>
                  </div>
                  <div className="bg-gray-55/4 bg-gray-50 p-4 rounded-xl border border-gray-55/4">
                    <span className="text-[9px] text-gray-400 uppercase tracking-wider font-bold">Category class</span>
                    <p className="text-xs text-gray-800 font-medium mt-1">{selectedCustHistory.category}</p>
                  </div>
                  <div className="bg-gray-55/4 bg-gray-50 p-4 rounded-xl border border-gray-55/4">
                    <span className="text-[9px] text-gray-400 uppercase tracking-wider font-bold">Assoc. Contacts</span>
                    <p className="text-xs text-gray-800 font-medium mt-1">{selectedCustHistory.contactPerson || 'Direct Line'}</p>
                  </div>
                </div>

                {/* History list */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    <Users className="w-4 text-emerald-500" /> Catering Event Portfolio History
                  </h3>
                  {selectedCustHistory.history.length === 0 ? (
                    <div className="py-8 text-center text-xs text-gray-400 italic">No historical events recorded for this account profile yet.</div>
                  ) : (
                    <div className="border border-gray-50 rounded-xl overflow-hidden divide-y divide-gray-50">
                      {selectedCustHistory.history.map(hist => (
                        <div key={hist.eventNo} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between text-xs hover:bg-gray-50/50 gap-2">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-gray-900">{hist.eventNo}</span>
                              <span className="text-[10px] text-gray-400">{hist.date}</span>
                            </div>
                            <p className="text-gray-500">Party of <b>{hist.guestCount} guests</b> with silver plate services</p>
                          </div>
                          <div className="text-left sm:text-right">
                            <p className="font-mono font-semibold text-gray-900">₹{hist.totalAmount.toLocaleString('en-IN')}</p>
                            <span className={`inline-block py-0.5 px-2 rounded-full text-[9px] font-bold mt-1 ${
                              hist.paymentStatus === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                            }`}>
                              {hist.paymentStatus}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-xs text-gray-400 py-12">
                <Users className="w-12 h-12 text-gray-200 mb-3" />
                <p className="font-semibold">No profile chosen</p>
                <p>Pick a registered client on the left pane to analyze their past event orders, payment transactions ledger, and reviews.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB TAB 3: Catering Enquiries Pool & Fast Follow-up */}
      {activeSubTab === 'enquiries' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="subtab-enquiries">
          
          {/* List of active incoming enquiries */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-4 h-[550px] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-gray-50 pb-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Guest Inquiries</h3>
              <button
                onClick={() => setShowEnqForm(true)}
                className="p-1.5 bg-gray-900 hover:bg-black text-white rounded-lg transition"
                title="Create New Enquiry"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            
            <div className="relative py-1">
              <input
                type="text"
                placeholder="Search enquiries by lead name..."
                value={enquirySearch}
                onChange={(e) => setEnquirySearch(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-1.5 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>

            {filteredEnquiries.map(enq => (
              <button
                key={enq.no}
                onClick={() => setSelectedEnqFollow(enq)}
                className={`w-full p-4 text-left rounded-xl border text-xs font-sans transition flex flex-col justify-between gap-2 ${
                  selectedEnqFollow?.no === enq.no 
                    ? 'border-gray-900 bg-gray-50 shadow-3xs' 
                    : 'border-gray-100 hover:bg-gray-50'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="font-mono font-bold text-[10px] text-gray-400">{enq.no}</span>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                    enq.status === EnquiryStatus.Hot ? 'bg-red-100 text-red-800' :
                    enq.status === EnquiryStatus.Warm ? 'bg-amber-100 text-amber-800' :
                    enq.status === EnquiryStatus.Cold ? 'bg-blue-100 text-blue-800' :
                    enq.status === EnquiryStatus.Confirmed ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {enq.status}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{enq.customerName}</p>
                  <p className="text-[10px] text-gray-400">{enq.mobileNumber}</p>
                  <p className="text-[10px] text-gray-500 mt-1">📅 Event Date: {enq.eventDate}</p>
                  <p className="text-[10px] text-gray-500">👥 Guests count: [<b>{enq.guestCount}</b>] | Type: {enq.eventType}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Enquiry details followed by conversation Logs */}
          <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 min-h-[550px] flex flex-col justify-between">
            {selectedEnqFollow ? (
              <div className="space-y-6 flex-1 flex flex-col justify-between">
                <div>
                   {/* Lead Header */}
                  <div className="flex justify-between items-start border-b border-gray-100 pb-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase bg-red-50 text-red-800 p-1 px-2 text-bold rounded">
                        CRM Lead Ticket - {selectedEnqFollow.no}
                      </span>
                      <h2 className="text-lg font-bold text-gray-900 mt-2">{selectedEnqFollow.customerName}</h2>
                      <p className="text-xs text-gray-500 font-mono">Enquired on: {selectedEnqFollow.date} via {selectedEnqFollow.leadSource}</p>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => {
                            setEditingEnq(selectedEnqFollow);
                            setNewEnq({
                              customerName: selectedEnqFollow.customerName,
                              mobileNumber: selectedEnqFollow.mobileNumber,
                              eventType: selectedEnqFollow.eventType,
                              guestCount: selectedEnqFollow.guestCount,
                              eventDate: selectedEnqFollow.eventDate,
                              eventTime: selectedEnqFollow.eventTime,
                              venue: selectedEnqFollow.venue,
                              occasion: selectedEnqFollow.occasion,
                              budgetRange: selectedEnqFollow.budgetRange,
                              leadSource: selectedEnqFollow.leadSource,
                              specialRequirements: selectedEnqFollow.specialRequirements
                            });
                            setShowEnqForm(true);
                          }}
                          className="px-2 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded text-[10px] font-bold uppercase transition"
                        >
                          Edit CRM Details
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete inquiry #${selectedEnqFollow.no}?`)) {
                              onDeleteEnquiry(selectedEnqFollow.no);
                              setSelectedEnqFollow(null);
                            }
                          }}
                          className="px-2 py-1 bg-red-55/2 bg-red-50 text-red-700 hover:bg-red-100 rounded text-[10px] font-bold uppercase transition"
                        >
                          Delete Lead
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400">Target Guests count</p>
                      <p className="text-2xl font-extrabold text-indigo-600 font-mono">{selectedEnqFollow.guestCount}</p>
                    </div>
                  </div>

                  {/* Fact sheet details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs">
                    <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-55/4">
                      <span className="text-[10px] text-gray-400 block font-medium">Event venue & occasion</span>
                      <p className="font-semibold text-gray-800 mt-0.5">{selectedEnqFollow.occasion || selectedEnqFollow.eventType}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">{selectedEnqFollow.venue}</p>
                    </div>
                    <div className="bg-gray-55/4 bg-gray-50 p-3.5 rounded-xl border border-gray-55/4">
                      <span className="text-[10px] text-gray-400 block font-medium">Phone Number</span>
                      <p className="font-mono text-gray-800 font-semibold mt-0.5">{selectedEnqFollow.mobileNumber}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">Time: {selectedEnqFollow.eventTime}</p>
                    </div>
                    <div className="bg-gray-55/4 bg-gray-50 p-3.5 rounded-xl border border-gray-55/4">
                      <span className="text-[10px] text-gray-400 block font-medium">Assigned Budget Target</span>
                      <p className="font-semibold text-gray-800 mt-0.5">{selectedEnqFollow.budgetRange}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">Status: <b>{selectedEnqFollow.status}</b></p>
                    </div>
                  </div>

                  <div className="mt-4 p-4 rounded-xl bg-orange-50/50 border border-amber-100 text-xs">
                    <span className="text-amber-800 font-bold block mb-1">Special Requirements:</span>
                    <p className="text-gray-700 italic">{selectedEnqFollow.specialRequirements || 'No special requirements listed.'}</p>
                  </div>

                  {/* Conversational follow-ups logged */}
                  <div className="mt-6 space-y-3.5">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                      <MessageCircle className="w-4 text-indigo-500" /> Sales Agent Call Logs & Discussion Notes
                    </h3>
                    
                    <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1">
                      {selectedEnqFollow.followUps.length === 0 ? (
                        <p className="text-xs text-gray-400 italic py-4">No follow-ups logged yet. Record your first interaction below.</p>
                      ) : (
                        selectedEnqFollow.followUps.map(fup => (
                          <div key={fup.id} className="p-3 bg-gray-50 rounded-xl border border-gray-55/4 text-xs">
                            <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                              <span>Log date: {fup.date}</span>
                              <span className="font-bold text-gray-700">Set Temperature: {fup.status}</span>
                            </div>
                            <p className="text-gray-700 mt-1 text-xs">{fup.notes}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* Form to log follow-up */}
                <div className="border-t border-gray-100 pt-4 mt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        placeholder="Log new call summary notes..."
                        value={newFollowUpNote}
                        onChange={(e) => setNewFollowUpNote(e.target.value)}
                        className="w-full text-xs p-2.5 border border-gray-100 bg-white rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="flex gap-2">
                      <select
                        value={newFollowUpStatus}
                        onChange={(e) => setNewFollowUpStatus(e.target.value as EnquiryStatus)}
                        className="text-xs p-2.5 border border-gray-100 rounded-xl flex-1 bg-white"
                      >
                        <option value={EnquiryStatus.Hot}>🔥 Hot</option>
                        <option value={EnquiryStatus.Warm}>☀️ Warm</option>
                        <option value={EnquiryStatus.Cold}>❄️ Cold</option>
                        <option value={EnquiryStatus.Confirmed}>✅ Confirmed</option>
                        <option value={EnquiryStatus.Cancelled}>❌ Cancelled</option>
                      </select>
                      <button
                        onClick={() => handleAddFollowup(selectedEnqFollow.no)}
                        className="px-4 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white text-xs font-semibold rounded-xl"
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-xs text-gray-400 py-12">
                <PhoneCall className="w-12 h-12 text-gray-200 mb-3" />
                <p className="font-semibold">No transaction enquiry chosen</p>
                <p>Pick an active catering lead inquiry on the side pane to view customer budget targets, log client calls, and negotiate prices.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB TAB 4: Quotation costing Engine */}
      {activeSubTab === 'quotations' && (
        <div className="space-y-6" id="subtab-quotations">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-gray-100">
            <div>
              <p className="text-xs text-gray-400 font-mono">Draft new estimation contract</p>
              <h2 className="text-base font-bold text-gray-900">Quotations costing & Approval Board</h2>
            </div>
            
            <button
              onClick={() => setShowQuoForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 text-white rounded-xl hover:bg-black transition flex items-center gap-1 shadow-3xs"
            >
              <Plus className="w-4 h-4" /> Generate New Quotation Contract
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {quotations.map(quo => {
              const baseCost = quo.basePrice;
              const extraCostSum = quo.additionalServices.reduce((sum, item) => sum + item.cost, 0);
              
              return (
                <div key={quo.no} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs hover:shadow-xs transition relative flex flex-col justify-between">
                  <div>
                    {/* Header quotes */}
                    <div className="flex justify-between items-start border-b border-gray-50 pb-4">
                      <div>
                        <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 p-1 px-2.5 rounded">
                          ESTIMATE {quo.no}
                        </span>
                        <h3 className="text-base font-bold text-gray-900 mt-2">{quo.customerName}</h3>
                        <p className="text-[11px] text-gray-400 font-mono">Issued {quo.date} | Class: {quo.eventType}</p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block py-0.5 px-2.5 rounded text-[10px] font-bold ${
                          quo.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                          quo.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {quo.status}
                        </span>
                      </div>
                    </div>

                    {/* Costing formulas */}
                    <div className="space-y-2 py-4 border-b border-gray-50 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Package Base: ({quo.packageName})</span>
                        <span className="font-mono font-medium text-gray-700">₹{baseCost.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-gray-400 pl-3">└ Guests count: {quo.guestCount} pax</span>
                      </div>

                      {quo.additionalServices.map((srv, idx) => (
                        <div key={idx} className="flex justify-between text-gray-500">
                          <span>🌐 {srv.desc}:</span>
                          <span className="font-mono text-gray-700">₹{srv.cost.toLocaleString('en-IN')}</span>
                        </div>
                      ))}

                      <div className="flex justify-between">
                        <span className="text-gray-500">GST Compliance ({quo.taxesPercent}%):</span>
                        <span className="font-mono text-gray-700">₹{quo.taxAmount.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    
                    {/* Grand totals costings */}
                    <div className="flex justify-between items-center pt-4 mb-5">
                      <span className="text-xs font-bold text-gray-500 uppercase">Per plate Cost contribution:</span>
                      <span className="text-sm font-mono font-bold text-indigo-600">
                        ₹{Math.round((quo.totalAmount / quo.guestCount)).toLocaleString('en-IN')} / Plate
                      </span>
                    </div>
                  </div>

                  {/* Actions approvals */}
                  <div className="flex items-center gap-3 justify-end pt-3 text-xs">
                    <button
                      onClick={() => window.print()}
                      className="px-3.5 py-1.5 border border-gray-150 text-gray-500 rounded-lg hover:bg-gray-50 font-medium transition flex items-center gap-1 text-[11px]"
                    >
                      <Printer className="w-3.5 h-3.5" /> PDF Reprint
                    </button>
                    <button
                      onClick={() => {
                        setEditingQuo(quo);
                        setQuoCustName(quo.customerName);
                        setQuoEvent(quo.eventType);
                        setQuoGuests(quo.guestCount);
                        setQuoVenue(quo.venue || '');
                        setQuoPkgCode(quo.packageCode || '');
                        setQuoExtraDesc(quo.additionalServices[0]?.desc || '');
                        setQuoExtraCost(quo.additionalServices[0]?.cost || 0);
                        setShowQuoForm(true);
                      }}
                      className="px-3 py-1.5 bg-amber-50 text-amber-705 text-amber-700 font-bold rounded-lg hover:bg-amber-100 transition text-[11px]"
                    >
                      Edit Cost
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete quotation contract estimate #${quo.no}?`)) {
                          onDeleteQuotation(quo.no);
                        }
                      }}
                      className="px-3 py-1.5 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 transition text-[11px]"
                    >
                      Delete
                    </button>
                    {quo.status === 'Sent' && (
                      <>
                        <button
                          onClick={() => onApproveQuotation(quo.no, 'Rejected')}
                          className="px-3 py-1.5 bg-rose-50 text-rose-600 font-bold rounded-lg hover:bg-rose-100 transition text-[11px]"
                        >
                          Reject Proposal
                        </button>
                        <button
                          onClick={() => onApproveQuotation(quo.no, 'Approved')}
                          className="px-3 py-1.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition text-[11px] flex items-center gap-1"
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> Approve Quote
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL 1: REGISTER CLIENT ACCOUNT */}
      <AnimatePresence>
        {showCustForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900">{editingCust ? 'Modify Client Account' : 'Account Registration Form'}</h3>
                <button onClick={() => { setShowCustForm(false); setEditingCust(null); }} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateCustomer} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Customer Type</label>
                    <select
                      value={newCust.type}
                      onChange={(e) => setNewCust({ ...newCust, type: e.target.value as CustomerType })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      <option value={CustomerType.Individual}>Individual Entity</option>
                      <option value={CustomerType.Corporate}>Corporate Entity</option>
                      <option value={CustomerType.Government}>Government Department</option>
                      <option value={CustomerType.EventPlanner}>Independent Event Planner</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Customer Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Deshmukh"
                      value={newCust.name}
                      onChange={(e) => setNewCust({ ...newCust, name: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Company/Brand Name</label>
                    <input
                      type="text"
                      placeholder="Optional company name"
                      value={newCust.companyName}
                      onChange={(e) => setNewCust({ ...newCust, companyName: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Mobile Handset *</label>
                    <input
                      type="tel"
                      required
                      placeholder="10 digit mobile"
                      value={newCust.mobile}
                      onChange={(e) => setNewCust({ ...newCust, mobile: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Alt Contact / Landline</label>
                    <input
                      type="tel"
                      placeholder="Alternate number"
                      value={newCust.alternateMobile}
                      onChange={(e) => setNewCust({ ...newCust, alternateMobile: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Email Id Address</label>
                    <input
                      type="email"
                      placeholder="name@domain.com"
                      value={newCust.email}
                      onChange={(e) => setNewCust({ ...newCust, email: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">GST Identification No.</label>
                    <input
                      type="text"
                      placeholder="e.g. 27AAACR120..."
                      value={newCust.gstNumber}
                      onChange={(e) => setNewCust({ ...newCust, gstNumber: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">PAN Card Number</label>
                    <input
                      type="text"
                      placeholder="5 letters, 4 digits, 1 letter"
                      value={newCust.panNumber}
                      onChange={(e) => setNewCust({ ...newCust, panNumber: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Street Address Details</label>
                  <textarea
                    rows={2}
                    placeholder="Enter permanent billing residence address"
                    value={newCust.address}
                    onChange={(e) => setNewCust({ ...newCust, address: e.target.value })}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => { setShowCustForm(false); setEditingCust(null); }}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 hover:bg-black text-white rounded-xl font-semibold"
                  >
                    {editingCust ? 'Save Changes' : 'Save client profile'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: REGISTER NEW ENQUIRY */}
      <AnimatePresence>
        {showEnqForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900">{editingEnq ? 'Modify Incident Enquiry Lead' : 'New Event Enquiry Form'}</h3>
                <button onClick={() => { setShowEnqForm(false); setEditingEnq(null); }} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateEnquiry} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Customer / Contact Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Devanshu Mehra"
                      value={newEnq.customerName}
                      onChange={(e) => setNewEnq({ ...newEnq, customerName: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Mobile Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="10 digit cellphone"
                      value={newEnq.mobileNumber}
                      onChange={(e) => setNewEnq({ ...newEnq, mobileNumber: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Event Type Selection</label>
                    <select
                      value={newEnq.eventType}
                      onChange={(e) => setNewEnq({ ...newEnq, eventType: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      <option value="Wedding">Wedding Catering</option>
                      <option value="Reception">Banquets Reception</option>
                      <option value="Corporate Event">Corporate AGM/Townhall</option>
                      <option value="Anniversary">Anniversary Feast</option>
                      <option value="Birthday">Birthday Party</option>
                      <option value="Other">Custom Social Event</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Target Guest Count</label>
                    <input
                      type="number"
                      required
                      min={10}
                      value={newEnq.guestCount}
                      onChange={(e) => setNewEnq({ ...newEnq, guestCount: Number(e.target.value) })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Tentative Event Date</label>
                    <input
                      type="date"
                      required
                      value={newEnq.eventDate}
                      onChange={(e) => setNewEnq({ ...newEnq, eventDate: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Target Venue Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Blue Lagoon Palace, Baner"
                      value={newEnq.venue}
                      onChange={(e) => setNewEnq({ ...newEnq, venue: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Desired Budget Tag</label>
                    <input
                      type="text"
                      placeholder="e.g. ₹800 - ₹950 per plate"
                      value={newEnq.budgetRange}
                      onChange={(e) => setNewEnq({ ...newEnq, budgetRange: e.target.value })}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Raw Special Requirements / Live Counters needed</label>
                  <textarea
                    rows={2}
                    placeholder="Provide menu preferences (e.g. Pure Veg, Mocktails stack, Tandoori starters, live waffles)..."
                    value={newEnq.specialRequirements}
                    onChange={(e) => setNewEnq({ ...newEnq, specialRequirements: e.target.value })}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => { setShowEnqForm(false); setEditingEnq(null); }}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 text-white rounded-xl hover:bg-black font-semibold shadow-xs"
                  >
                    {editingEnq ? 'Save Changes' : 'Add incoming enquiry lead'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: GENERATE NEW QUOTATION CONTRACT */}
      <AnimatePresence>
        {showQuoForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">{editingQuo ? 'Recalculate Catering Quotation' : 'Generate Catering Quotation'}</h3>
                <button onClick={() => { setShowQuoForm(false); setEditingQuo(null); }} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleGenerateQuotation} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Customer Profile Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Reliance Corporate Affairs"
                      value={quoCustName}
                      onChange={(e) => setQuoCustName(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Catering Package Selection</label>
                    <select
                      value={quoPkgCode}
                      onChange={(e) => setQuoPkgCode(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      {packages.map(p => (
                        <option key={p.code} value={p.code}>{p.name} (₹{p.pricePerPlate}/plate)</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Events Type Class</label>
                    <input
                      type="text"
                      placeholder="e.g. Wedding, High-Tea"
                      value={quoEvent}
                      onChange={(e) => setQuoEvent(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Assoc Guests headcount</label>
                    <input
                      type="number"
                      required
                      min={10}
                      value={quoGuests}
                      onChange={(e) => setQuoGuests(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Venue Address</label>
                    <input
                      type="text"
                      placeholder="Lawn/Saloon venue"
                      value={quoVenue}
                      onChange={(e) => setQuoVenue(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3">
                  <h4 className="text-xs font-bold text-gray-500 uppercase">Additional / Accessory services cost markup</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] text-gray-400 block mb-1">Service brief description</label>
                      <input
                        type="text"
                        placeholder="e.g. Live charcoal counter / decor lift"
                        value={quoExtraDesc}
                        onChange={(e) => setQuoExtraDesc(e.target.value)}
                        className="w-full p-2 bg-white border border-gray-100 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 block mb-1">Auxiliary Expense cost (₹)</label>
                      <input
                        type="number"
                        placeholder="Cost of supplementary service"
                        value={quoExtraCost}
                        onChange={(e) => setQuoExtraCost(Number(e.target.value))}
                        className="w-full p-2 bg-white border border-gray-100 rounded-lg text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => { setShowQuoForm(false); setEditingQuo(null); }}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-semibold text-xs py-2 px-5"
                  >
                    {editingQuo ? 'Update Costings \u2192' : 'Export quotation proposal \u2192'}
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
