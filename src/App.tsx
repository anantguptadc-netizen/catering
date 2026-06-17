/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import {
  ChefHat,
  Monitor,
  Users2,
  Truck,
  FileSpreadsheet,
  Settings,
  Boxes,
  DollarSign,
  ChevronRight
} from 'lucide-react';

import {
  INITIAL_CUSTOMERS,
  INITIAL_ENQUIRIES,
  INITIAL_PACKAGES,
  INITIAL_FOOD_ITEMS,
  INITIAL_RECIPES,
  INITIAL_BOOKINGS,
  INITIAL_RAW_MATERIALS,
  INITIAL_STOCK_ENTRIES,
  INITIAL_VENDORS,
  INITIAL_EQUIPMENT,
  INITIAL_EMPLOYEES,
  INITIAL_VEHICLES,
  INITIAL_QUOTATIONS,
  INITIAL_INVOICES,
  INITIAL_VOUCHERS,
  INITIAL_FEEDBACK,
  INITIAL_AUDIT_LOGS
} from './data';

import {
  Customer,
  Enquiry,
  EnquiryStatus,
  FollowUpLog,
  Package,
  FoodItem,
  Recipe,
  Booking,
  BookingStatus,
  EventType,
  RawMaterial,
  StockEntry,
  Vendor,
  PurchaseOrder,
  Equipment,
  EquipmentAllocation,
  Employee,
  Vehicle,
  Quotation,
  EventInvoice,
  GeneralVoucher,
  FeedbackLog,
  AuditTrailLog,
  KitchenWorkOrder
} from './types';

// Importing high-fidelity sectional views
import DashboardView from './components/DashboardView';
import SalesCRMView from './components/SalesCRMView';
import OperationsKitchenView from './components/OperationsKitchenView';
import InventoryLogisticsView from './components/InventoryLogisticsView';
import FinanceAdminView from './components/FinanceAdminView';

type AppTab = 'dashboard' | 'sales_crm' | 'kitchen_ops' | 'logistics_hr' | 'finance_audit';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');

  // Controlled Sub-tab states for navigation links
  const [salesSubTab, setSalesSubTab] = useState<'registration' | 'history' | 'enquiries' | 'followup' | 'quotations' | 'comparison' | undefined>(undefined);
  const [kitchenSubTab, setKitchenSubTab] = useState<'bookings' | 'packages' | 'recipes' | 'production' | undefined>(undefined);
  const [logisticsSubTab, setLogisticsSubTab] = useState<'stocks' | 'purchases' | 'equipment' | 'staff' | 'vehicles' | undefined>(undefined);
  const [financeSubTab, setFinanceSubTab] = useState<'billing' | 'accounts' | 'reports' | 'feedback' | 'admin' | undefined>(undefined);
  const [kitchenOpenBookingForm, setKitchenOpenBookingForm] = useState<boolean>(false);

  const handleNavigate = (tab: string, submenu?: string) => {
    if (tab === 'operations' || tab === 'kitchen_ops') {
      setActiveTab('kitchen_ops');
      if (submenu) {
        if (submenu === 'calendar' || submenu === 'bookings') {
          setKitchenSubTab('bookings');
        } else if (submenu === 'packages') {
          setKitchenSubTab('packages');
        } else if (submenu === 'recipes') {
          setKitchenSubTab('recipes');
        } else if (submenu === 'production') {
          setKitchenSubTab('production');
        }
      } else {
        setKitchenSubTab('bookings');
      }
    } else if (tab === 'sales' || tab === 'sales_crm') {
      setActiveTab('sales_crm');
      if (submenu) {
        if (submenu === 'customers' || submenu === 'registration') {
          setSalesSubTab('registration');
        } else if (submenu === 'history') {
          setSalesSubTab('history');
        } else if (submenu === 'enquiries') {
          setSalesSubTab('enquiries');
        } else if (submenu === 'quotations') {
          setSalesSubTab('quotations');
        }
      } else {
        setSalesSubTab('registration');
      }
    } else if (tab === 'finance' || tab === 'finance_audit') {
      setActiveTab('finance_audit');
      if (submenu) {
        if (submenu === 'accounts') {
          setFinanceSubTab('accounts');
        } else if (submenu === 'invoices' || submenu === 'billing') {
          setFinanceSubTab('billing');
        } else if (submenu === 'reports') {
          setFinanceSubTab('reports');
        } else if (submenu === 'feedback') {
          setFinanceSubTab('feedback');
        } else if (submenu === 'admin') {
          setFinanceSubTab('admin');
        }
      } else {
        setFinanceSubTab('billing');
      }
    } else if (tab === 'logistics' || tab === 'logistics_hr') {
      setActiveTab('logistics_hr');
      if (submenu) {
        if (submenu === 'vehicles') {
          setLogisticsSubTab('vehicles');
        } else if (submenu === 'stocks' || submenu === 'inventory') {
          setLogisticsSubTab('stocks');
        } else if (submenu === 'purchases') {
          setLogisticsSubTab('purchases');
        } else if (submenu === 'equipment') {
          setLogisticsSubTab('equipment');
        } else if (submenu === 'staff') {
          setLogisticsSubTab('staff');
        }
      } else {
        setLogisticsSubTab('vehicles');
      }
    } else if (tab === 'inventory') {
      setActiveTab('logistics_hr');
      setLogisticsSubTab('stocks');
    } else {
      setActiveTab(tab as any);
    }
  };

  // Unified application state variables
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [enquiries, setEnquiries] = useState<Enquiry[]>(INITIAL_ENQUIRIES);
  const [packages, setPackages] = useState<Package[]>(INITIAL_PACKAGES);
  const [foodItems, setFoodItems] = useState<FoodItem[]>(INITIAL_FOOD_ITEMS);
  const [recipes, setRecipes] = useState<Recipe[]>(INITIAL_RECIPES);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>(INITIAL_RAW_MATERIALS);
  const [stockEntries, setStockEntries] = useState<StockEntry[]>(INITIAL_STOCK_ENTRIES);
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>(INITIAL_EQUIPMENT);
  const [equipmentAllocations, setEquipmentAllocations] = useState<EquipmentAllocation[]>([]);
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [quotations, setQuotations] = useState<Quotation[]>(INITIAL_QUOTATIONS);
  const [invoices, setInvoices] = useState<EventInvoice[]>(INITIAL_INVOICES);
  const [vouchers, setVouchers] = useState<GeneralVoucher[]>(INITIAL_VOUCHERS);
  const [feedbacks, setFeedbacks] = useState<FeedbackLog[]>(INITIAL_FEEDBACK);
  const [auditLogs, setAuditLogs] = useState<AuditTrailLog[]>(INITIAL_AUDIT_LOGS);
  const [workOrders, setWorkOrders] = useState<KitchenWorkOrder[]>([]);

  // Helper to log user audits in the trail registry (Submenu 20f)
  const appendAuditLog = (action: string, details: string) => {
    const freshLog: AuditTrailLog = {
      id: `ADT-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleTimeString(),
      user: 'SuperAdmin_99',
      action,
      details
    };
    setAuditLogs(current => [freshLog, ...current]);
  };

  // 1. ADD CUSTOMER
  const handleAddCustomer = (cust: Customer) => {
    setCustomers(curr => [cust, ...curr]);
    appendAuditLog('REGISTER_CUSTOMER', `New customer profile saved: ${cust.name} (Code: ${cust.id})`);
  };

  // 2. ADD ENQUIRY
  const handleAddEnquiry = (enq: Enquiry) => {
    setEnquiries(curr => [enq, ...curr]);
    appendAuditLog('NEW_ENQUIRY', `Logged new catering inquiry for event count ${enq.guestCount} pax.`);
  };

  const handleUpdateEnquiryStatus = (no: string, status: EnquiryStatus, followUp: FollowUpLog) => {
    setEnquiries(curr => curr.map(e => e.no === no ? { ...e, status, followUps: [followUp, ...e.followUps] } : e));
    appendAuditLog('UPDATE_ENQUIRY', `Enquiry ${no} status configured to [${status}] on follow up.`);
  };

  // 3. GENERATE QUOTATION
  const handleAddQuotation = (q: Quotation) => {
    setQuotations(curr => [q, ...curr]);
    appendAuditLog('GENERATE_QUOTATION', `Created professional quotation ${q.no} for sum ₹${q.totalAmount}`);
  };

  // 4. APPROVE/REJECT QUOTATION
  const handleApproveQuotation = (quoteNo: string, status: 'Approved' | 'Rejected') => {
    setQuotations(curr => curr.map(item => item.no === quoteNo ? { ...item, status } : item));
    
    // Find quotation details to generate equivalent Event Booking card
    const targetQuote = quotations.find(q => q.no === quoteNo);
    if (targetQuote && status === 'Approved') {
      const freshBooking: Booking = {
        no: `EVNT-2026-${Date.now().toString().slice(-3)}`,
        date: new Date().toISOString().split('T')[0],
        name: targetQuote.customerName,
        eventType: EventType.Wedding,
        customerId: targetQuote.customerId || 'CUST-GEN',
        customerName: targetQuote.customerName,
        venue: targetQuote.venue || 'Imperial Lawn Banquet, Pune',
        eventDate: new Date().toISOString().split('T')[0],
        startTime: '10:00 AM',
        endTime: '04:00 PM',
        guestCount: targetQuote.guestCount,
        packageId: targetQuote.packageCode || 'PKG-001',
        theme: 'Marigold Delight',
        status: BookingStatus.Confirmed,
        checklist: {
          foodPrepared: false,
          packingDone: false,
          equipmentLoaded: false,
          staffAssigned: false,
          vehicleAssigned: false,
          venueReached: false,
          serviceStarted: false,
          serviceCompleted: false
        }
      };
      setBookings(curr => [freshBooking, ...curr]);
      appendAuditLog('APPROVE_QUOTATION', `Quotation ${quoteNo} approved. Corresponding Event ${freshBooking.no} generated successfully.`);
    } else {
      appendAuditLog('REJECT_QUOTATION', `Quotation ${quoteNo} was set to ${status} state.`);
    }
  };

  // 5. EVENT BOOKINGS HANDLERS (KITCHEN & LOGISTICS CHECKLISTS)
  const handleAddBooking = (b: Booking) => {
    setBookings(curr => [b, ...curr]);
    appendAuditLog('ADD_BOOKING', `Direct booking recorded for client ${b.customerName} on event date ${b.eventDate}`);
  };

  const handleUpdateBookingChecklist = (no: string, field: keyof Booking['checklist'], value: boolean) => {
    setBookings(curr => curr.map(b => b.no === no ? { ...b, checklist: { ...b.checklist, [field]: value } } : b));
    appendAuditLog('UPDATE_CHECKLIST', `Event ${no} checklist item [${field}] configured to ${value}`);
  };

  const handleUpdateBookingStatus = (bookingNo: string, status: BookingStatus) => {
    setBookings(curr => curr.map(b => b.no === bookingNo ? { ...b, status } : b));
    appendAuditLog('UPDATE_BOOKING_STATUS', `Catering order ${bookingNo} moved to core status [${status}]`);
  };

  // 6. CATERING PACKAGE MASTER
  const handleAddPackage = (pkg: Package) => {
    setPackages(curr => [pkg, ...curr]);
    appendAuditLog('ADD_PACKAGE', `New catering package master formulated: ${pkg.name}`);
  };

  // 7. CULINARY FOOD ITEMS MASTER
  const handleAddFoodItem = (item: FoodItem) => {
    setFoodItems(curr => [item, ...curr]);
    appendAuditLog('ADD_FOOD_ITEM', `Added ${item.name} into culinary recipe items directory.`);
  };

  // 8. ADD RECIPE TO COOKBOOK
  const handleAddRecipe = (rep: Recipe) => {
    setRecipes(curr => [rep, ...curr]);
    appendAuditLog('CREATE_RECIPE', `Formulated recipe instructions for: ${rep.name}`);
  };

  // 9. KITCHEN WORK ORDERS
  const handleAddWorkOrder = (order: KitchenWorkOrder) => {
    setWorkOrders(curr => [order, ...curr]);
    appendAuditLog('DELEGATE_WORK_ORDER', `Kitchen work order ${order.no} delegated to Chef: ${order.assignedChef}`);
  };

  const handleUpdateWorkOrderStatus = (no: string, status: KitchenWorkOrder['status']) => {
    setWorkOrders(curr => curr.map(w => w.no === no ? { ...w, status } : w));
    appendAuditLog('WORK_ORDER_STATUS', `Work order ${no} progressed to [${status}]`);
  };

  // 10. RECORD STOCK ENTRY / OUTWARD / ADJUSTMENT
  const handleAddStockEntry = (entry: StockEntry) => {
    setStockEntries(curr => [entry, ...curr]);
    
    // Dynamically adjust raw material master balances
    setRawMaterials(curr => curr.map(rm => {
      if (rm.code === entry.itemCode) {
        let isAddition = entry.type.includes('Inward') || entry.type === 'Physical Verification';
        let offset = isAddition ? entry.qty : -entry.qty;
        return {
          ...rm,
          stockQty: Math.max(0, rm.stockQty + offset)
        };
      }
      return rm;
    }));

    appendAuditLog('STOCK_ADJUSTMENT', `Ledger: Posted ${entry.type} on ${entry.itemName} for qty ${entry.qty}`);
  };

  // 11. GENERATE PURCHASE ORDER
  const handleAddPurchaseOrder = (po: PurchaseOrder) => {
    setPurchaseOrders(curr => [po, ...curr]);
    appendAuditLog('ISSUE_PO', `Purchase order ${po.id} generated to wholesale vendor. Total: ₹${po.totalAmount}`);
  };

  // 12. EVENT ASSET ALLOCATION
  const handleAddEquipmentAllocation = (alloc: EquipmentAllocation) => {
    setEquipmentAllocations(curr => [alloc, ...curr]);
    
    // Safety allocation decrease from stock
    setEquipment(curr => curr.map(old => {
      if (old.code === alloc.equipCode) {
        return {
          ...old,
          allocatedQty: Math.min(old.quantity, old.allocatedQty + alloc.qtyAllocated)
        };
      }
      return old;
    }));

    appendAuditLog('ALLOCATE_ASSETS', `Silverware ${alloc.equipName} dispatched to booking hall ${alloc.eventNo}`);
  };

  const handleUpdateEquipmentCondition = (code: string, condition: Equipment['condition']) => {
    setEquipment(curr => curr.map(e => e.code === code ? { ...e, condition } : e));
    appendAuditLog('EQUIPMENT_MAINTAIN', `Safety checks: Asset ${code} updated to ${condition} condition flag.`);
  };

  // 13. STAFF DIRECTORY MANAGEMENT
  const handleAddEmployee = (emp: Employee) => {
    setEmployees(curr => [emp, ...curr]);
    appendAuditLog('ADD_EMPLOYEE', `Manpower database updated. Added ${emp.name} (${emp.designation})`);
  };

  const handleUpdateEmployeeStatus = (id: string, status: Employee['status']) => {
    setEmployees(curr => curr.map(e => e.id === id ? { ...e, status } : e));
    appendAuditLog('EMPLOYEE_STATE', `Employee ${id} active status configured to type ${status}`);
  };

  // 14. VEHICLE DISPATCH
  const handleUpdateVehicleStatus = (number: string, status: Vehicle['status'], fuel: number) => {
    setVehicles(curr => curr.map(v => v.vehicleNumber === number ? { ...v, status, fuelLevel: Math.max(0, Math.min(100, fuel)) } : v));
    appendAuditLog('VEHICLE_DISPATCH', `Logistics utility vehicle ${number} set to ${status} with fuel level gauge ${fuel}%`);
  };

  // 15. CREATE TAX INVOICE
  const handleAddInvoice = (inv: EventInvoice) => {
    setInvoices(curr => [inv, ...curr]);
    appendAuditLog('TAX_INVOICE', `Event invoice total ₹${inv.totalBill} issued for booking ${inv.bookingNo}.`);
  };

  // 16. ACCOUNTING VOUCHERS
  const handleAddVoucher = (vch: GeneralVoucher) => {
    setVouchers(curr => [vch, ...curr]);
    appendAuditLog('POST_VOUCHER', `Double-entry book: ${vch.type} accounting record filed for ₹${vch.debitAmount}`);
  };

  // 17. CRM REVIEW METRIC
  const handleAddFeedback = (fb: FeedbackLog) => {
    setFeedbacks(curr => [fb, ...curr]);
    appendAuditLog('CRM_FEEDBACK', `Guest satisfaction scorecard registered for event order ${fb.eventNo}`);
  };

  // 17b. EDIT & DELETE HANDLERS
  const handleEditCustomer = (id: string, updated: Customer) => {
    setCustomers(curr => curr.map(c => c.id === id ? updated : c));
    appendAuditLog('EDIT_CUSTOMER', `Customer profile ${id} was modified successfully.`);
  };

  const handleDeleteCustomer = (id: string) => {
    setCustomers(curr => curr.filter(c => c.id !== id));
    appendAuditLog('DELETE_CUSTOMER', `Customer profile ${id} was deleted.`);
  };

  const handleEditEnquiry = (no: string, updated: Enquiry) => {
    setEnquiries(curr => curr.map(e => e.no === no ? updated : e));
    appendAuditLog('EDIT_ENQUIRY', `Catering lead ticket ${no} was updated.`);
  };

  const handleDeleteEnquiry = (no: string) => {
    setEnquiries(curr => curr.filter(e => e.no !== no));
    appendAuditLog('DELETE_ENQUIRY', `Catering lead ticket ${no} was deleted.`);
  };

  const handleEditQuotation = (no: string, updated: Quotation) => {
    setQuotations(curr => curr.map(q => q.no === no ? updated : q));
    appendAuditLog('EDIT_QUOTATION', `Quotation ${no} costing contract was modified.`);
  };

  const handleDeleteQuotation = (no: string) => {
    setQuotations(curr => curr.filter(q => q.no !== no));
    appendAuditLog('DELETE_QUOTATION', `Quotation ${no} was deleted.`);
  };

  const handleEditRecipe = (name: string, updated: Recipe) => {
    setRecipes(curr => curr.map(r => r.name === name ? updated : r));
    appendAuditLog('EDIT_RECIPE', `Culinary Recipe instructions for ${updated.name} updated.`);
  };

  const handleDeleteRecipe = (name: string) => {
    setRecipes(curr => curr.filter(r => r.name !== name));
    appendAuditLog('DELETE_RECIPE', `Recipe for ${name} deleted from active catalog.`);
  };

  const handleEditPackage = (code: string, updated: Package) => {
    setPackages(curr => curr.map(p => p.code === code ? updated : p));
    appendAuditLog('EDIT_PACKAGE', `Catering Package ${code} details updated.`);
  };

  const handleDeletePackage = (code: string) => {
    setPackages(curr => curr.filter(p => p.code !== code));
    appendAuditLog('DELETE_PACKAGE', `Catering Package ${code} was removed.`);
  };

  const handleDeleteBooking = (no: string) => {
    setBookings(curr => curr.filter(b => b.no !== no));
    appendAuditLog('DELETE_BOOKING', ` Canceled event & venue booking: ${no}`);
  };

  // Logistics & HR Edit/Delete Handlers
  const handleEditEmployee = (id: string, updated: Employee) => {
    setEmployees(curr => curr.map(e => e.id === id ? updated : e));
    appendAuditLog('EDIT_EMPLOYEE', `Personnel entry updated for ${id} (${updated.name})`);
  };

  const handleDeleteEmployee = (id: string) => {
    setEmployees(curr => curr.filter(e => e.id !== id));
    appendAuditLog('DELETE_EMPLOYEE', `Personnel entry removed from system: ID ${id}`);
  };

  const handleEditVehicle = (number: string, updated: Vehicle) => {
    setVehicles(curr => curr.map(v => v.vehicleNumber === number ? updated : v));
    appendAuditLog('EDIT_VEHICLE', `Logistics vehicle details changed for ${number}`);
  };

  const handleDeleteVehicle = (number: string) => {
    setVehicles(curr => curr.filter(v => v.vehicleNumber !== number));
    appendAuditLog('DELETE_VEHICLE', `Fleet Truck ${number} deleted from inventory.`);
  };

  const handleEditVendor = (id: string, updated: Vendor) => {
    setVendors(curr => curr.map(v => v.id === id ? updated : v));
    appendAuditLog('EDIT_VENDOR', `Wholesale partner vendor records updated for ${updated.name}`);
  };

  const handleDeleteVendor = (id: string) => {
    setVendors(curr => curr.filter(v => v.id !== id));
    appendAuditLog('DELETE_VENDOR', `Vendor profile deleted: ID ${id}`);
  };

  const handleEditEquipment = (code: string, updated: Equipment) => {
    setEquipment(curr => curr.map(e => e.code === code ? updated : e));
    appendAuditLog('EDIT_EQUIPMENT', `Inventory Asset updated: ${updated.name}`);
  };

  const handleDeleteEquipment = (code: string) => {
    setEquipment(curr => curr.filter(e => e.code !== code));
    appendAuditLog('DELETE_EQUIPMENT', `Inventory Asset removed: Code ${code}`);
  };

  const handleEditRawMaterial = (code: string, updated: RawMaterial) => {
    setRawMaterials(curr => curr.map(r => r.code === code ? updated : r));
    appendAuditLog('EDIT_RAW_MATERIAL', `Stock item updated: ${updated.name}`);
  };

  const handleDeleteRawMaterial = (code: string) => {
    setRawMaterials(curr => curr.filter(r => r.code !== code));
    appendAuditLog('DELETE_RAW_MATERIAL', `Stock item deleted from raw ledger: Code ${code}`);
  };

  // 18. BACKUP & RESTORE
  const handleBackupRestore = (action: 'Backup' | 'Restore') => {
    appendAuditLog('SUPERADMIN_ACTION', `System database snapshot requested: ${action}`);
  };

  // DYNAMIC FINANCE CALCULATORS
  const calculatedEarnings = useMemo(() => {
    const invoiceSum = invoices.reduce((s, i) => s + i.totalBill, 0);
    const advanceSum = bookings.reduce((s, b) => s + b.advancePaid, 0);
    return invoiceSum + advanceSum;
  }, [invoices, bookings]);

  const calculatedExpenses = useMemo(() => {
    const paymentVouchers = vouchers
      .filter(v => v.type === 'Payment')
      .reduce((s, v) => s + v.debitAmount, 0);
    const poSum = purchaseOrders.reduce((s, p) => s + p.totalAmount, 0);
    return paymentVouchers + poSum + 25000; // adding baseline lease expenses
  }, [vouchers, purchaseOrders]);

  return (
    <div className="min-h-screen bg-[#F0F4F8] flex flex-col font-sans" id="caterease-root-container">
      
      {/* Top Header matching Vibrant Palette */}
      <header className="bg-white border-b border-slate-200/80 px-6 md:px-8 py-4 flex items-center justify-between shadow-xs sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <h1 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">Catering Command Center</h1>
          <span className="hidden md:inline-block text-[11px] font-mono px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-md font-bold uppercase border border-indigo-100">
            v3.5 Offline PRO
          </span>
        </div>

        {/* Global summary details */}
        <div className="flex items-center gap-4 md:gap-6 text-xs text-slate-600 font-sans">
          <div className="hidden sm:block">
            <span className="text-slate-400 block text-[9px] uppercase font-bold tracking-wider">Today's catering</span>
            <span className="font-extrabold text-slate-800">{bookings.length} Orders</span>
          </div>
          <div className="w-px h-6 bg-slate-200 hidden sm:block"></div>
          <div>
            <span className="text-slate-400 block text-[9px] uppercase font-bold tracking-wider">Net Cash Asset</span>
            <span className="font-extrabold text-emerald-600 font-mono">₹{calculatedEarnings.toLocaleString('en-IN')}</span>
          </div>
          <div className="w-px h-6 bg-slate-200"></div>
          
          <button 
            onClick={() => {
              setActiveTab('kitchen_ops');
              setKitchenSubTab('bookings');
              setKitchenOpenBookingForm(true);
            }}
            className="bg-orange-500 hover:bg-orange-600 active:scale-95 text-white px-4 md:px-5 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1"
          >
            + Create Event
          </button>
        </div>
      </header>

      {/* Main workspace (Left Sidebar + Content block) */}
      <div className="flex-1 flex flex-col md:flex-row font-sans">
        
        {/* Left collapsable Navigation sidebar - Indigo-900 Vibrant style */}
        <aside className="w-full md:w-64 bg-indigo-900 text-white border-b md:border-b-0 md:border-r border-indigo-950 p-4 pt-6 shrink-0 flex flex-col justify-between font-sans shadow-2xl">
          
          <div className="space-y-6">
            {/* Custom Brand Logo matching Vibrant Palette */}
            <div className="p-2 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center font-bold text-xl text-white shadow-md shadow-orange-500/20">
                C
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white block leading-none">
                  CaterFlow<span className="text-orange-400">ERP</span>
                </span>
                <span className="text-[10px] text-indigo-300 mt-1 block font-mono">PUNE WAREHOUSE DEPOT</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest block px-3">Catering Control Hub</span>
              
              <nav className="space-y-1 pt-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full px-3 py-3 rounded-xl text-xs font-semibold flex items-center justify-between transition sidebar-item ${
                    activeTab === 'dashboard' ? 'bg-indigo-800 text-white shadow-sm' : 'text-indigo-200 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Monitor className="w-4 h-4 text-orange-400" />
                    Dashboard Overview
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60 text-indigo-300" />
                </button>

                <button
                  onClick={() => setActiveTab('sales_crm')}
                  className={`w-full px-3 py-3 rounded-xl text-xs font-semibold flex items-center justify-between transition sidebar-item ${
                    activeTab === 'sales_crm' ? 'bg-indigo-800 text-white shadow-sm' : 'text-indigo-200 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Users2 className="w-4 h-4 text-orange-400" />
                    Sales & CRM Registers
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60 text-indigo-300" />
                </button>

                <button
                  onClick={() => setActiveTab('kitchen_ops')}
                  className={`w-full px-3 py-3 rounded-xl text-xs font-semibold flex items-center justify-between transition sidebar-item ${
                    activeTab === 'kitchen_ops' ? 'bg-indigo-800 text-white shadow-sm' : 'text-indigo-200 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Settings className="w-4 h-4 text-orange-400" />
                    Kitchen Production
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60 text-indigo-300" />
                </button>

                <button
                  onClick={() => setActiveTab('logistics_hr')}
                  className={`w-full px-3 py-3 rounded-xl text-xs font-semibold flex items-center justify-between transition sidebar-item ${
                    activeTab === 'logistics_hr' ? 'bg-indigo-800 text-white shadow-sm' : 'text-indigo-200 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Boxes className="w-4 h-4 text-orange-400" />
                    Inventory & Personnel
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60 text-indigo-300" />
                </button>

                <button
                  onClick={() => setActiveTab('finance_audit')}
                  className={`w-full px-3 py-3 rounded-xl text-xs font-semibold flex items-center justify-between transition sidebar-item ${
                    activeTab === 'finance_audit' ? 'bg-indigo-800 text-white shadow-sm' : 'text-indigo-200 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <DollarSign className="w-4 h-4 text-orange-400" />
                    Finance & Admin Audit
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60 text-indigo-300" />
                </button>
              </nav>
            </div>

            <div className="border-t border-indigo-950/60 pt-4 space-y-2.5">
              <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest block px-3">Direct Quick Statistics</span>
              
              <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-semibold">
                <div className="bg-indigo-950/40 p-2.5 rounded-xl border border-indigo-950/20">
                  <span className="text-indigo-400 block text-[8px] uppercase">Enquiries count</span>
                  <span className="font-mono text-white text-xs">{enquiries.length} Logs</span>
                </div>
                <div className="bg-indigo-950/40 p-2.5 rounded-xl border border-indigo-950/20">
                  <span className="text-indigo-400 block text-[8px] uppercase">Quotations drafted</span>
                  <span className="font-mono text-orange-400 text-xs">{quotations.length} items</span>
                </div>
                <div className="bg-indigo-950/40 p-2.5 rounded-xl border border-indigo-950/20">
                  <span className="text-indigo-400 block text-[8px] uppercase">Active Fleet truck</span>
                  <span className="font-mono text-white text-xs">{vehicles.filter(v => v.status === 'Dispatched').length} Active</span>
                </div>
                <div className="bg-indigo-950/40 p-2.5 rounded-xl border border-indigo-950/20">
                  <span className="text-indigo-400 block text-[8px] uppercase">Unresolved Complaint</span>
                  <span className="font-mono text-rose-400 text-xs">
                    {feedbacks.filter(fb => fb.complaints && fb.complaints.length > 0).length} open
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sync status widget custom from design template */}
          <div className="p-4 bg-indigo-950/50 rounded-2xl border border-indigo-950 mt-6 font-sans">
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider mb-2">Offline Sync</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-white">Local Storage Only</span>
            </div>
          </div>

        </aside>

        {/* Content View Routing block */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full overflow-y-auto" id="main-content-canvas">
          {activeTab === 'dashboard' && (
            <DashboardView
              bookings={bookings}
              rawMaterials={rawMaterials}
              employees={employees}
              vehicles={vehicles}
              outstandingPayments={145000}
              advanceReceived={220000}
              totalEarnings={calculatedEarnings}
              totalExpenses={calculatedExpenses}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'sales_crm' && (
            <SalesCRMView
              customers={customers}
              enquiries={enquiries}
              packages={packages}
              quotations={quotations}
              onAddCustomer={handleAddCustomer}
              onAddEnquiry={handleAddEnquiry}
              onAddQuotation={handleAddQuotation}
              onUpdateEnquiryStatus={handleUpdateEnquiryStatus}
              onApproveQuotation={handleApproveQuotation}
              onEditCustomer={handleEditCustomer}
              onDeleteCustomer={handleDeleteCustomer}
              onEditEnquiry={handleEditEnquiry}
              onDeleteEnquiry={handleDeleteEnquiry}
              onEditQuotation={handleEditQuotation}
              onDeleteQuotation={handleDeleteQuotation}
              initialSubTab={salesSubTab}
            />
          )}

          {activeTab === 'kitchen_ops' && (
            <OperationsKitchenView
              bookings={bookings}
              packages={packages}
              foodItems={foodItems}
              recipes={recipes}
              rawMaterials={rawMaterials}
              workOrders={workOrders}
              onAddBooking={handleAddBooking}
              onUpdateBookingChecklist={handleUpdateBookingChecklist}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              onAddPackage={handleAddPackage}
              onAddFoodItem={handleAddFoodItem}
              onAddRecipe={handleAddRecipe}
              onAddWorkOrder={handleAddWorkOrder}
              onUpdateWorkOrderStatus={handleUpdateWorkOrderStatus}
              onEditPackage={handleEditPackage}
              onDeletePackage={handleDeletePackage}
              onEditRecipe={handleEditRecipe}
              onDeleteRecipe={handleDeleteRecipe}
              onDeleteBooking={handleDeleteBooking}
              initialSubTab={kitchenSubTab}
              initialOpenBookingForm={kitchenOpenBookingForm}
              onCloseBookingForm={() => setKitchenOpenBookingForm(false)}
            />
          )}

          {activeTab === 'logistics_hr' && (
            <InventoryLogisticsView
              rawMaterials={rawMaterials}
              stockEntries={stockEntries}
              vendors={vendors}
              purchaseOrders={purchaseOrders}
              equipment={equipment}
              equipmentAllocations={equipmentAllocations}
              employees={employees}
              vehicles={vehicles}
              onAddStockEntry={handleAddStockEntry}
              onAddPurchaseOrder={handleAddPurchaseOrder}
              onAddEquipmentAllocation={handleAddEquipmentAllocation}
              onUpdateEquipmentCondition={handleUpdateEquipmentCondition}
              onAddEmployee={handleAddEmployee}
              onUpdateEmployeeStatus={handleUpdateEmployeeStatus}
              onUpdateVehicleStatus={handleUpdateVehicleStatus}
              onEditEmployee={handleEditEmployee}
              onDeleteEmployee={handleDeleteEmployee}
              onEditVehicle={handleEditVehicle}
              onDeleteVehicle={handleDeleteVehicle}
              onEditVendor={handleEditVendor}
              onDeleteVendor={handleDeleteVendor}
              onEditEquipment={handleEditEquipment}
              onDeleteEquipment={handleDeleteEquipment}
              onEditRawMaterial={handleEditRawMaterial}
              onDeleteRawMaterial={handleDeleteRawMaterial}
              initialSubTab={logisticsSubTab}
            />
          )}

          {activeTab === 'finance_audit' && (
            <FinanceAdminView
              bookings={bookings}
              invoices={invoices}
              vouchers={vouchers}
              feedbacks={feedbacks}
              auditLogs={auditLogs}
              totalEarnings={calculatedEarnings}
              totalExpenses={calculatedExpenses}
              onAddVoucher={handleAddVoucher}
              onAddInvoice={handleAddInvoice}
              onAddFeedback={handleAddFeedback}
              onBackupRestore={handleBackupRestore}
              initialSubTab={financeSubTab}
            />
          )}
        </main>

      </div>
    </div>
  );
}
