/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Package,
  ShoppingCart,
  HardHat,
  Users,
  Truck,
  Plus,
  ArrowRightLeft,
  X,
  ShieldCheck,
  AlertTriangle,
  UserCheck,
  Fuel,
  Wrench,
  Search,
  CheckCircle,
  FileSpreadsheet
} from 'lucide-react';
import {
  RawMaterial,
  StockEntry,
  Vendor,
  PurchaseOrder,
  Equipment,
  EquipmentAllocation,
  Employee,
  Vehicle,
  StaffDesignation
} from '../types';

interface InventoryLogisticsViewProps {
  rawMaterials: RawMaterial[];
  stockEntries: StockEntry[];
  vendors: Vendor[];
  purchaseOrders: PurchaseOrder[];
  equipment: Equipment[];
  equipmentAllocations: EquipmentAllocation[];
  employees: Employee[];
  vehicles: Vehicle[];
  onAddStockEntry: (entry: StockEntry) => void;
  onAddPurchaseOrder: (po: PurchaseOrder) => void;
  onAddEquipmentAllocation: (alloc: EquipmentAllocation) => void;
  onUpdateEquipmentCondition: (code: string, condition: Equipment['condition']) => void;
  onAddEmployee: (emp: Employee) => void;
  onUpdateEmployeeStatus: (id: string, status: Employee['status']) => void;
  onUpdateVehicleStatus: (number: string, status: Vehicle['status'], fuel: number) => void;
  onEditEmployee: (id: string, updated: Employee) => void;
  onDeleteEmployee: (id: string) => void;
  onEditVehicle: (number: string, updated: Vehicle) => void;
  onDeleteVehicle: (number: string) => void;
  onEditVendor: (code: string, updated: Vendor) => void;
  onDeleteVendor: (code: string) => void;
  onEditEquipment: (code: string, updated: Equipment) => void;
  onDeleteEquipment: (code: string) => void;
  onEditRawMaterial: (code: string, updated: RawMaterial) => void;
  onDeleteRawMaterial: (code: string) => void;
  initialSubTab?: 'stocks' | 'purchases' | 'equipment' | 'staff' | 'vehicles';
}

export default function InventoryLogisticsView({
  rawMaterials,
  stockEntries,
  vendors,
  purchaseOrders,
  equipment,
  equipmentAllocations,
  employees,
  vehicles,
  onAddStockEntry,
  onAddPurchaseOrder,
  onAddEquipmentAllocation,
  onUpdateEquipmentCondition,
  onAddEmployee,
  onUpdateEmployeeStatus,
  onUpdateVehicleStatus,
  onEditEmployee,
  onDeleteEmployee,
  onEditVehicle,
  onDeleteVehicle,
  onEditVendor,
  onDeleteVendor,
  onEditEquipment,
  onDeleteEquipment,
  onEditRawMaterial,
  onDeleteRawMaterial,
  initialSubTab
}: InventoryLogisticsViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'stocks' | 'purchases' | 'equipment' | 'staff' | 'vehicles'>('stocks');

  React.useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);
  
  // Search metrics
  const [stockSearch, setStockSearch] = useState('');
  const [equipSearch, setEquipSearch] = useState('');
  
  // Forms & Modal toggles
  const [showStockAdjustForm, setShowStockAdjustForm] = useState(false);
  const [editingEmp, setEditingEmp] = useState<Employee | null>(null);
  const [showPOForm, setShowPOForm] = useState(false);
  const [showEquipAllocForm, setShowEquipAllocForm] = useState(false);
  const [showEmpForm, setShowEmpForm] = useState(false);

  // New Stock Adjustment states (Submenu 9)
  const [selAdjustItemCode, setSelAdjustItemCode] = useState(rawMaterials[0]?.code || '');
  const [adjustType, setAdjustType] = useState<StockEntry['type']>('Inward (Stock Entry)');
  const [adjustQty, setAdjustQty] = useState(10);
  const [adjustRemarks, setAdjustRemarks] = useState('');

  // New Purchase Order states (Submenu 10b)
  const [selVendorId, setSelVendorId] = useState(vendors[0]?.id || '');
  const [poItemName, setPoItemName] = useState('');
  const [poItemQty, setPoItemQty] = useState(10);
  const [poItemRate, setPoItemRate] = useState(150);

  // New Equipment allocation (Submenu 11b)
  const [allocEventNo, setAllocEventNo] = useState('EVNT-2026-001');
  const [allocEquipCode, setAllocEquipCode] = useState(equipment[0]?.code || '');
  const [allocQty, setAllocQty] = useState(10);
  const [allocNotes, setAllocNotes] = useState('');

  // New Employee (Submenu 12a)
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpDesig, setNewEmpDesig] = useState<StaffDesignation>(StaffDesignation.Waiter);
  const [newEmpMob, setNewEmpMob] = useState('');
  const [newEmpSalary, setNewEmpSalary] = useState(20000);
  const [newEmpWage, setNewEmpWage] = useState(1000);

  // Handle Form Actions
  const handleStockAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item = rawMaterials.find(r => r.code === selAdjustItemCode);
    if (!item) return;

    const entry: StockEntry = {
      id: `STK-${Date.now().toString().slice(-3)}`,
      date: new Date().toISOString().split('T')[0],
      itemCode: selAdjustItemCode,
      itemName: item.name,
      type: adjustType,
      qty: Number(adjustQty),
      unit: item.unit,
      refNo: 'ADJ-GEN',
      remarks: adjustRemarks
    };
    onAddStockEntry(entry);
    setShowStockAdjustForm(false);
    setAdjustRemarks('');
  };

  const handlePOSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!poItemName) return;
    const vend = vendors.find(v => v.id === selVendorId);
    if (!vend) return;

    const rateVal = Number(poItemRate) || 120;
    const qtyVal = Number(poItemQty) || 10;
    const totalAmountVal = rateVal * qtyVal;

    const po: PurchaseOrder = {
      id: `PO-2026-${Date.now().toString().slice(-3)}`,
      date: new Date().toISOString().split('T')[0],
      vendorId: selVendorId,
      vendorName: vend.name,
      items: [
        { code: 'GEN-PUR', name: poItemName, qty: qtyVal, unit: 'units', rate: rateVal, total: totalAmountVal }
      ],
      totalAmount: totalAmountVal,
      status: 'Issued'
    };
    onAddPurchaseOrder(po);
    setShowPOForm(false);
    setPoItemName('');
  };

  const handleEquipAllocSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eq = equipment.find(q => q.code === allocEquipCode);
    if (!eq) return;

    const alloc: EquipmentAllocation = {
      id: `EQAL-${Date.now().toString().slice(-3)}`,
      eventNo: allocEventNo,
      equipCode: allocEquipCode,
      equipName: eq.name,
      qtyAllocated: Number(allocQty),
      returnedQty: 0,
      damageNotes: allocNotes,
      status: 'Allocated'
    };
    onAddEquipmentAllocation(alloc);
    setShowEquipAllocForm(false);
    setAllocNotes('');
  };

  const handleCloseEmpForm = () => {
    setShowEmpForm(false);
    setEditingEmp(null);
    setNewEmpName('');
    setNewEmpMob('');
    setNewEmpSalary(18000);
    setNewEmpWage(450);
  };

  const handleEmployeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmpName || !newEmpMob) return;

    if (editingEmp) {
      const updated: Employee = {
        ...editingEmp,
        name: newEmpName,
        designation: newEmpDesig,
        mobile: newEmpMob,
        salary: Number(newEmpSalary),
        perEventPayment: Number(newEmpWage)
      };
      onEditEmployee(editingEmp.id, updated);
      setEditingEmp(null);
    } else {
      const emp: Employee = {
        id: `EMP-${Date.now().toString().slice(-3)}`,
        name: newEmpName,
        designation: newEmpDesig,
        mobile: newEmpMob,
        address: 'Pune HQ',
        joiningDate: new Date().toISOString().split('T')[0],
        salary: Number(newEmpSalary),
        perEventPayment: Number(newEmpWage),
        status: 'Active'
      };
      onAddEmployee(emp);
    }
    setShowEmpForm(false);
    setNewEmpName('');
    setNewEmpMob('');
  };

  return (
    <div className="space-y-6" id="inventory-logistics-root">
      
      {/* Module introduction heading info */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Inventory Supply Chain & Human Resources</h1>
        <p className="text-xs text-gray-500">Log dry raw stock, issue purchase orders, coordinate silverware assets, assign helpers and dispatch logistics vehicles</p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-gray-150 overflow-x-auto text-xs bg-white p-1 rounded-xl shadow-3xs gap-1">
        <button
          onClick={() => setActiveSubTab('stocks')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'stocks' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Package className="w-3.5 h-3.5" /> Stocks & Wastage Ledger
        </button>
        <button
          onClick={() => setActiveSubTab('purchases')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'purchases' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <ShoppingCart className="w-3.5 h-3.5" /> Purchase & Vendor Master
        </button>
        <button
          onClick={() => setActiveSubTab('equipment')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'equipment' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <HardHat className="w-3.5 h-3.5" /> Chafing Silverware & Equipment
        </button>
        <button
          onClick={() => setActiveSubTab('staff')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'staff' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Users className="w-3.5 h-3.5" /> Staff Attendance & Payroll
        </button>
        <button
          onClick={() => setActiveSubTab('vehicles')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'vehicles' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Truck className="w-3.5 h-3.5" /> Dispatch Logistics & Route
        </button>
      </div>

      {/* SUB TAB 1: Stocks and dry ledger */}
      {activeSubTab === 'stocks' && (
        <div className="space-y-4" id="subtab-stocks">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative max-w-sm w-full font-sans">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search raw material catalog..."
                value={stockSearch}
                onChange={(e) => setStockSearch(e.target.value)}
                className="w-full text-xs pl-9 pr-4 py-2 border border-gray-100 bg-white rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-3xs"
              />
            </div>
            
            <button
              onClick={() => setShowStockAdjustForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl flex items-center gap-1 shadow-3xs"
            >
              <ArrowRightLeft className="w-3.5 h-3.5" /> Record Stock Adjustment
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Raw material master table (Submenu 9) */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs">
              <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-xs font-bold text-gray-500">Live Inventory stock ledger</h3>
              </div>
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4">Item Code</th>
                    <th className="p-4">Raw Material</th>
                    <th className="p-4">Category</th>
                    <th className="p-4 text-center">Safety Reorder</th>
                    <th className="p-4 text-right">In-Stock Quantity</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {rawMaterials.filter(rm => rm.name.toLowerCase().includes(stockSearch.toLowerCase())).map(rm => {
                    const isLow = rm.stockQty <= rm.reorderLevel;
                    return (
                      <tr key={rm.code} className="hover:bg-gray-50/50">
                        <td className="p-4 font-mono font-bold text-gray-500">{rm.code}</td>
                        <td className="p-4">
                          <p className="font-semibold text-gray-900">{rm.name}</p>
                          <p className="text-[10px] text-gray-400 font-sans mt-0.5">Average Cost: ₹{rm.avgCost}/{rm.unit}</p>
                        </td>
                        <td className="p-4 text-gray-600">{rm.category}</td>
                        <td className="p-4 text-center">
                          <span className="text-gray-500 font-medium">Lvl: {rm.reorderLevel} {rm.unit}</span>
                        </td>
                        <td className="p-4 text-right font-mono font-extrabold text-xs">
                          <span className={isLow ? 'text-rose-600 flex items-center gap-1 justify-end font-black animate-pulse' : 'text-gray-900'}>
                            {isLow && <AlertTriangle className="w-3 w-3" />}
                            {rm.stockQty} {rm.unit}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex gap-1.5 justify-center">
                            <button
                              type="button"
                              onClick={() => {
                                const nName = prompt("Edit Raw Material Name:", rm.name);
                                const nReorder = Number(prompt("Edit Reorder Threshold:", String(rm.reorderLevel)));
                                if (nName && !isNaN(nReorder)) {
                                  onEditRawMaterial(rm.code, { ...rm, name: nName, reorderLevel: nReorder });
                                }
                              }}
                              className="px-2 py-0.5 text-[9px] bg-amber-50 text-amber-700 font-bold rounded cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm(`Are you sure you want to permanently delete raw material ${rm.name} (${rm.code})?`)) {
                                  onDeleteRawMaterial(rm.code);
                                }
                              }}
                              className="px-2 py-0.5 text-[9px] bg-red-50 text-red-700 font-bold rounded cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Quick stock entries timeline (Submenus 9b-c) */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-3xs flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Recent Stock Journal Entries</h3>
                <p className="text-xs text-gray-400 mt-1 mb-4">Inward and adjustment ledger trails</p>
                
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                  {stockEntries.map(st => (
                    <div key={st.id} className="p-3 bg-gray-50 rounded-xl border border-gray-150/5 flex items-start gap-2.5 text-xs">
                      <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 font-bold mt-0.5">
                        {st.type.includes('Inward') ? 'IN' : 'ADJ'}
                      </div>
                      <div className="flex-1 space-y-0.5">
                        <div className="flex justify-between font-semibold text-gray-900">
                          <span>{st.itemName}</span>
                          <span className={st.qty >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                            {st.qty >= 0 ? '+' : ''}{st.qty} {st.unit}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-mono font-medium">{st.type} | Date: {st.date}</p>
                        <p className="text-[11px] text-gray-500 italic mt-1 font-sans">↳ {st.remarks || 'No remarks recorded'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 text-[11px] text-amber-800 mt-4 leading-relaxed">
                💡 <b>Cost Auditing</b>: Stock journal adjustments dynamically affect the Kitchen Recipe costing sheet multipliers. Keep raw stocks correctly scaled!
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SUB TAB 2: Purchase & Vendor master (Submenu 10) */}
      {activeSubTab === 'purchases' && (
        <div className="space-y-6" id="subtab-purchases">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-gray-100 gap-3">
            <div>
              <p className="text-xs text-gray-400 font-mono">Manage supplies procurement life-cycle</p>
              <h2 className="text-base font-bold text-gray-900">Vendor Directories & Procurement Ledger</h2>
            </div>
            
            <button
              onClick={() => setShowPOForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 hover:bg-black text-white rounded-xl flex items-center gap-1 shadow-3xs"
            >
              <Plus className="w-4 h-4" /> Issue Purchase Order
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
            
            {/* Vendor Master directory (Submenu 10a) */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-5 space-y-4 shadow-3xs">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Approved Wholesaler Directories</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vendors.map(v => (
                  <div key={v.id} className="p-4 bg-gray-50 rounded-xl border border-gray-55/4 flex flex-col justify-between text-xs space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between font-mono text-[10px] text-gray-400">
                        <span>Vendor ID: {v.id}</span>
                        <span>{v.gstNumber || 'Unregistered'}</span>
                      </div>
                      <h4 className="font-extrabold text-[#111] text-sm">{v.name}</h4>
                      <p className="text-[11px] text-gray-500">Contact: <b>{v.contactPerson}</b> ({v.mobile})</p>
                      <p className="text-[11px] text-gray-400 line-clamp-1">{v.address}</p>
                    </div>

                    <div className="border-t border-gray-150/10 pt-2.5 flex justify-between items-center mt-3 text-[11px] font-mono">
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase">Outstanding:</span>
                        <span className="font-bold text-rose-600">₹{v.outstanding.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-gray-400 block text-[9px] uppercase">Credit Limit:</span>
                        <span className="font-bold text-gray-700">₹{v.creditLimit.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 text-[10px] border-t border-gray-100 pt-2 font-mono">
                      <button
                        type="button"
                        onClick={() => {
                          const nName = prompt("Edit Vendor Company Name:", v.name);
                          const nContact = prompt("Edit Contact Representative Person:", v.contactPerson);
                          const nMobile = prompt("Edit Alternate Mobile Number:", v.mobile);
                          if (nName && nContact && nMobile) {
                            onEditVendor(v.id, { ...v, name: nName, contactPerson: nContact, mobile: nMobile });
                          }
                        }}
                        className="px-2 py-0.5 font-bold uppercase text-amber-700 bg-amber-50 hover:bg-amber-100 rounded cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Are you sure you want to completely de-list and delete vendor ${v.name}?`)) {
                            onDeleteVendor(v.id);
                          }
                        }}
                        className="px-2 py-0.5 font-bold uppercase text-red-700 bg-red-50 hover:bg-red-100 rounded cursor-pointer ml-auto"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Issued Purchase Orders ledger (Submenus 10b-d) */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-3xs space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Purchase Order Register</h3>
              
              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {purchaseOrders.map(po => (
                  <div key={po.id} className="p-3.5 bg-gray-50 rounded-xl border border-gray-150/50 text-xs text-gray-600 space-y-2">
                    <div className="flex justify-between items-center font-mono text-[10px]">
                      <span className="font-bold text-gray-800">{po.id}</span>
                      <span className="text-gray-400">{po.date}</span>
                    </div>
                    
                    <div>
                      <p className="text-[10px] text-gray-400">To: <b>{po.vendorName}</b></p>
                      {po.items.map((item, id) => (
                        <p key={id} className="font-semibold text-gray-900 mt-1">
                          ↳ {item.name}: {item.qty} {item.unit} @ ₹{item.rate}
                        </p>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-gray-150/20 mt-1">
                      <span className="font-bold text-indigo-600">Total: ₹{po.totalAmount.toLocaleString('en-IN')}</span>
                      <span className="px-1.5 py-0.2 bg-emerald-50 text-emerald-600 rounded text-[9px] font-bold">
                        {po.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SUB TAB 3: Chafing silverware and equipment allocation (Submenu 11) */}
      {activeSubTab === 'equipment' && (
        <div className="space-y-4" id="subtab-equipment">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative max-w-sm w-full font-sans">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search inventory assets, tables, burners..."
                value={equipSearch}
                onChange={(e) => setEquipSearch(e.target.value)}
                className="w-full text-xs pl-9 pr-4 py-2 border border-gray-100 bg-white rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-3xs"
              />
            </div>

            <button
              onClick={() => setShowEquipAllocForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl flex items-center gap-1 shadow-3xs"
            >
              <Plus className="w-4 h-4" /> Allocate Assets to Venue
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Equipment Master list */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs">
              <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-xs font-bold text-gray-400">German Silverware / Chafing / Gas cylinder asset roster</h3>
              </div>
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {equipment.filter(eq => eq.name.toLowerCase().includes(equipSearch.toLowerCase())).map(eq => (
                  <div key={eq.code} className="p-4 bg-gray-50 rounded-xl border border-gray-150/5 text-xs space-y-3">
                    <div className="flex justify-between items-start font-mono text-[9px] text-gray-450">
                      <span>Ref: {eq.code}</span>
                      <span>Cat: {eq.category}</span>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-gray-950 text-sm">{eq.name}</h4>
                      <p className="text-[10px] text-gray-400 mt-1">Location Shelf: {eq.location} | Pur. Date: {eq.purchaseDate}</p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-mono border-t border-gray-150/10 pt-2 font-medium">
                      <span>Total Depot Qty: <b>{eq.quantity}</b></span>
                      <span>Allocated: <b>{eq.allocatedQty}</b></span>
                      <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold ${
                        eq.condition === 'Good' ? 'bg-emerald-50 text-emerald-600' :
                        eq.condition === 'Fair' ? 'bg-amber-50 text-amber-600' :
                        'bg-red-50 text-red-600'
                      }`}>
                        {eq.condition}
                      </span>
                    </div>

                    <div className="flex gap-2 text-[10px] border-t border-gray-100 pt-2 font-mono items-center">
                      <button
                        type="button"
                        onClick={() => {
                          const nName = prompt("Edit Asset Name:", eq.name);
                          const nShelf = prompt("Edit Depot Shelf Location:", eq.location);
                          if (nName && nShelf) {
                            onEditEquipment(eq.code, { ...eq, name: nName, location: nShelf });
                          }
                        }}
                        className="px-2 py-0.5 font-bold uppercase text-amber-700 bg-amber-50 hover:bg-amber-100 rounded cursor-pointer"
                      >
                        Edit
                      </button>

                      <select
                        value={eq.condition}
                        onChange={(e) => onUpdateEquipmentCondition(eq.code, e.target.value as Equipment['condition'])}
                        className="p-1 border border-gray-100 rounded text-[9px] bg-white cursor-pointer font-bold text-gray-700"
                      >
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                        <option value="Damaged">Damaged</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Are you sure you want to permanently delete equipment asset design ${eq.name}?`)) {
                            onDeleteEquipment(eq.code);
                          }
                        }}
                        className="px-2 py-0.5 font-bold uppercase text-red-700 bg-red-50 hover:bg-red-100 rounded cursor-pointer ml-auto"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Allocation records ledger & damage register (Submenus 11b-d) */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-3xs space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Venue Asset Allocations</h3>
              
              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {equipmentAllocations.length === 0 ? (
                  <p className="text-xs text-gray-400 italic py-6 text-center">No active allocations generated today.</p>
                ) : (
                  equipmentAllocations.map(al => (
                    <div key={al.id} className="p-3 bg-gray-50 rounded-xl border border-gray-150/6 text-xs text-gray-600 space-y-1.5 relative">
                      <div className="flex justify-between items-center font-mono text-[9px] text-gray-400">
                        <span>Event: {al.eventNo}</span>
                        <span>{al.status}</span>
                      </div>
                      <h4 className="font-bold text-[#111]">{al.equipName}</h4>
                      <p className="text-[10px]">Depot Item Code: {al.equipCode} | Quantity: {al.qtyAllocated}</p>
                      {al.damageNotes && (
                        <p className="text-[10px] text-rose-500 italic font-mono">⚠️ Notes: {al.damageNotes}</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SUB TAB 4: Staff roster & attendances (Submenu 12) */}
      {activeSubTab === 'staff' && (
        <div className="space-y-6" id="subtab-staff">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-gray-100 gap-3">
            <div>
              <p className="text-xs text-gray-400 font-mono">Track active staff rosters & daily bookings wages</p>
              <h2 className="text-base font-bold text-gray-900">Manpower Directories & Event Attendance</h2>
            </div>
            
            <button
              onClick={() => setShowEmpForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 hover:bg-black text-white rounded-xl flex items-center gap-1 shadow-3xs"
            >
              <Plus className="w-4 h-4" /> Register New Employee
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
            
            {/* Employee Directory roster (Submenu 12a) */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs">
              <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-xs font-bold text-gray-505">Staff base Directory</h3>
              </div>
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {employees.map(emp => (
                  <div key={emp.id} className="p-4 bg-gray-50 rounded-xl border border-gray-150/5 text-xs flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-center font-mono text-[9px] text-gray-400">
                        <span>EEID: {emp.id}</span>
                        <span className="font-bold text-indigo-600 uppercase">{emp.designation}</span>
                      </div>
                      <h4 className="font-extrabold text-[#111] text-sm mt-1.5">{emp.name}</h4>
                      <p className="text-[11px] text-gray-500">Contact Handsets: {emp.mobile}</p>
                      <p className="text-[10px] text-gray-400">Joined: {emp.joiningDate}</p>
                    </div>

                    <div className="border-t border-gray-150/10 pt-2 flex justify-between items-center text-[10px] font-mono mt-2 font-medium">
                      <span>Monthly Base: <b>₹{emp.salary.toLocaleString('en-IN')}</b></span>
                      <span>Event Wage: <b>₹{emp.perEventPayment}</b></span>
                      
                      <select
                        value={emp.status}
                        onChange={(e) => onUpdateEmployeeStatus(emp.id, e.target.value as Employee['status'])}
                        className="p-1 bg-white border border-gray-100 rounded text-[9px]"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>

                    <div className="flex justify-end gap-2 text-[10px] border-t border-gray-100 pt-2 font-mono">
                      <button
                        onClick={() => {
                          setEditingEmp(emp);
                          setNewEmpName(emp.name);
                          setNewEmpDesig(emp.designation);
                          setNewEmpMob(emp.mobile);
                          setNewEmpSalary(emp.salary);
                          setNewEmpWage(emp.perEventPayment);
                          setShowEmpForm(true);
                        }}
                        className="px-2 py-0.5 font-bold uppercase text-amber-700 bg-amber-50 hover:bg-amber-100 rounded cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to Pouge & delete employee account for ${emp.name}?`)) {
                            onDeleteEmployee(emp.id);
                          }
                        }}
                        className="px-2 py-0.5 font-bold uppercase text-red-700 bg-red-50 hover:bg-red-100 rounded cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick payroll sheet and event allocation (Submenus 12b-c) */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-3xs space-y-4 text-xs">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Attendance & Quick Payroll Sheet</h3>
              
              <div className="divide-y divide-gray-50">
                {employees.map(emp => (
                  <div key={emp.id} className="py-2.5 flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-800">{emp.name}</p>
                      <p className="text-[10px] text-gray-400">{emp.designation}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs font-bold text-gray-900">₹{emp.perEventPayment}/day</span>
                      <p className="text-[9px] text-emerald-600 font-semibold flex items-center gap-1 justify-end mt-0.5">
                        <UserCheck className="w-3 h-3" /> Auto Present
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-indigo-50/50 p-4 border border-indigo-100 rounded-xl space-y-1">
                <span className="text-indigo-800 font-bold block">Consolidated Out-of-Pocket Wage:</span>
                <p className="text-gray-600">Total payable helper payouts for active rosters counts ₹{employees.reduce((s, e) => s + e.perEventPayment, 0)} per event dispatch.</p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SUB TAB 5: Vehicles and routes (Submenu 13) */}
      {activeSubTab === 'vehicles' && (
        <div className="space-y-6" id="subtab-vehicles">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans text-xs">
            
            {/* Vehicles fleet master lists */}
            <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs space-y-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Logistic Vehicles Fleet Directory</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vehicles.map(v => (
                  <div key={v.vehicleNumber} className="p-4 bg-gray-50 rounded-xl border border-gray-55/4 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start font-mono text-[9px]">
                        <span className="font-bold bg-indigo-50 text-indigo-700 p-0.5 px-2 rounded">{v.vehicleNumber}</span>
                        <span className={`px-2 py-0.5 rounded uppercase font-bold text-[8px] ${
                          v.status === 'Available' ? 'bg-emerald-50 text-emerald-600' :
                          v.status === 'Dispatched' ? 'bg-indigo-50 text-indigo-600' :
                          'bg-amber-50 text-amber-600'
                        }`}>
                          {v.status}
                        </span>
                      </div>

                      <h4 className="font-extrabold text-gray-950 text-sm mt-2">{v.vehicleType}</h4>
                      <p className="text-gray-500 mt-1">Assigned Fleet Driver: <b>{v.driverName}</b></p>
                      <p className="text-gray-400 text-[11px]">Insurance: {v.insuranceDetails}</p>
                    </div>

                    {/* Fuel gauge indicators */}
                    <div className="space-y-1.5 border-t border-gray-150/10 pt-2.5">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-gray-500 flex items-center gap-1"><Fuel className="w-3.5 h-3.5 text-gray-400" /> Fuel Level Gauge:</span>
                        <span className="font-bold text-[#111]">{v.fuelLevel}%</span>
                      </div>
                      <div className="w-full bg-gray-205 h-1.5 rounded-full bg-gray-200 overflow-hidden">
                        <div className={`h-1.5 rounded-full ${v.fuelLevel < 20 ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{ width: `${v.fuelLevel}%` }}></div>
                      </div>
                    </div>

                    {/* Quick diagnostic update action */}
                    <div className="flex gap-2 text-[10px] pt-1 items-center">
                      <button
                        type="button"
                        onClick={() => onUpdateVehicleStatus(v.vehicleNumber, 'Available', 100)}
                        className="px-2 py-1 text-[9px] bg-white border border-gray-150 rounded hover:bg-gray-100 font-semibold"
                      >
                        Refuel 100%
                      </button>
                      <button
                        type="button"
                        onClick={() => onUpdateVehicleStatus(v.vehicleNumber, 'Dispatched', v.fuelLevel - 15)}
                        className="px-2 py-1 text-[9px] bg-white border border-gray-150 rounded hover:bg-gray-100 font-semibold text-indigo-600"
                      >
                        Simulate Dispatch
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const nType = prompt("Verify or Update Vehicle Type:", v.vehicleType);
                          const nDriver = prompt("Assign Fleet Driver Name:", v.driverName);
                          if (nType && nDriver) {
                            onEditVehicle(v.vehicleNumber, { ...v, vehicleType: nType, driverName: nDriver });
                          }
                        }}
                        className="px-2 py-1 text-[9px] bg-amber-50 text-amber-700 font-bold rounded hover:bg-amber-100 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Are you sure you want to decommission and delete vehicle ${v.vehicleNumber}?`)) {
                            onDeleteVehicle(v.vehicleNumber);
                          }
                        }}
                        className="px-2 py-1 text-[9px] bg-red-50 text-red-700 font-bold rounded hover:bg-red-100 cursor-pointer ml-auto"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick routes logs and fuel planning details (Submenus 13b-d) */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-3xs flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Fuel and dispatch planning</h3>
                <p className="text-xs text-gray-500 mt-1 mb-4">Tracking active dispatches on route</p>

                <div className="space-y-3.5 divide-y divide-gray-50">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-indigo-600">Transit #1: Empress Lawns route</span>
                    <p className="text-[#111]">Mahindra Bolero dispatched with Triple gas burners, banquet chairs collection, heavy utensils.</p>
                    <p className="text-[10px] text-gray-400 font-mono">Assigned Driver: Shyam Shinde | Status: On Way</p>
                  </div>
                  <div className="space-y-1 pt-3">
                    <span className="text-[10px] uppercase font-bold text-emerald-600">Transit #2: Viman Nagar route</span>
                    <p className="text-[#111]">High Tea Delights boxes and fine glass serveware successfully reached corporate HQ lounge.</p>
                    <p className="text-[10px] text-gray-400 font-mono">Assigned Driver: Sanj Gavhale | Status: Complete</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-150/50 p-4 rounded-xl text-gray-500 mt-4 leading-relaxed">
                <span className="text-gray-800 font-bold flex items-center gap-1 mb-1"><Wrench className="w-4 h-4 text-gray-500" /> Fleet Diagnostics</span>
                <p>Tempo Traveller Traveller remains parked in the back warehouse depot row for scheduled air cleaner block checks and general oil maintenance. Standby for corporate calls.</p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 1: RECORD STOCK ADJUSTMENT */}
      <AnimatePresence>
        {showStockAdjustForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">Stock adjustment form</h3>
                <button onClick={() => setShowStockAdjustForm(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleStockAdjustSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Target Raw Material</label>
                  <select
                    value={selAdjustItemCode}
                    onChange={(e) => setSelAdjustItemCode(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  >
                    {rawMaterials.map(rm => (
                      <option key={rm.code} value={rm.code}>{rm.name} (Current: {rm.stockQty} {rm.unit})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Adjustment Action</label>
                    <select
                      value={adjustType}
                      onChange={(e) => setAdjustType(e.target.value as StockEntry['type'])}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      <option value="Inward (Stock Entry)">📥 Stock Inward Entry</option>
                      <option value="Outward (Stock Issue)">📤 Stock Issue (Kitchen)</option>
                      <option value="Adjustment">🔧 stock Correction Adjustment</option>
                      <option value="Physical Verification">⚖️ Physical Verification Entry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Quantity Offset</label>
                    <input
                      type="number"
                      required
                      value={adjustQty}
                      onChange={(e) => setAdjustQty(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Reason / Remarks Note</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Received from dairy direct, found shrinkage spill..."
                    value={adjustRemarks}
                    onChange={(e) => setAdjustRemarks(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowStockAdjustForm(false)}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    Post stock record
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: ISSUE PURCHASE ORDER */}
      <AnimatePresence>
        {showPOForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">Issue Purchase Order</h3>
                <button onClick={() => setShowPOForm(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handlePOSubmit} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Target Vendor Supplier</label>
                  <select
                    value={selVendorId}
                    onChange={(e) => setSelVendorId(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-semibold"
                  >
                    {vendors.map(v => (
                      <option key={v.id} value={v.id}>{v.name} (Credit Limit: ₹{v.creditLimit})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Raw Material Item Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dry spices mix pack, heavy potatoes..."
                    value={poItemName}
                    onChange={(e) => setPoItemName(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Quantity Requested</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={poItemQty}
                      onChange={(e) => setPoItemQty(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Proposed Purchase Rate (₹)</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={poItemRate}
                      onChange={(e) => setPoItemRate(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowPOForm(false)}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    Generate PO Contract
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: ALLOCATE EQUIPMENTS */}
      <AnimatePresence>
        {showEquipAllocForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">Allocate Assets to Venue</h3>
                <button onClick={() => setShowEquipAllocForm(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleEquipAllocSubmit} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Target active Event</label>
                    <select
                      value={allocEventNo}
                      onChange={(e) => setAllocEventNo(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-semibold"
                    >
                      <option value="EVNT-2026-001">Grover Wedding (EVNT-2026-001)</option>
                      <option value="EVNT-2026-002">Reliance AGM (EVNT-2026-002)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Assoc silverware asset</label>
                    <select
                      value={allocEquipCode}
                      onChange={(e) => setAllocEquipCode(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      {equipment.map(eq => (
                        <option key={eq.code} value={eq.code}>{eq.name} ({eq.quantity - eq.allocatedQty} remains)</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Allocated Quantity</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={allocQty}
                      onChange={(e) => setAllocQty(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Dispatch Remarks</label>
                    <input
                      type="text"
                      placeholder="e.g. For food display block counter"
                      value={allocNotes}
                      onChange={(e) => setAllocNotes(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowEquipAllocForm(false)}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    Post Asset Allocation Entry
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 4: REGISTER EMPLOYEE */}
      <AnimatePresence>
        {showEmpForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">{editingEmp ? 'Modify Employee Profile' : 'Register New Employee'}</h3>
                <button onClick={handleCloseEmpForm} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleEmployeeSubmit} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Employee Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Pujari"
                      value={newEmpName}
                      onChange={(e) => setNewEmpName(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Designation Role</label>
                    <select
                      value={newEmpDesig}
                      onChange={(e) => setNewEmpDesig(e.target.value as StaffDesignation)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      <option value={StaffDesignation.Chef}>Professional Chef</option>
                      <option value={StaffDesignation.AssistantChef}>Assistant Chef</option>
                      <option value={StaffDesignation.Waiter}>Steward / Waiter</option>
                      <option value={StaffDesignation.Supervisor}>Supervisor Manager</option>
                      <option value={StaffDesignation.Driver}>Logistic Driver</option>
                      <option value={StaffDesignation.Cleaner}>Cleaner</option>
                      <option value={StaffDesignation.Helper}>Helper</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Mobile Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="10 digit cellphone"
                    value={newEmpMob}
                    onChange={(e) => setNewEmpMob(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Monthly Salary Base (₹)</label>
                    <input
                      type="number"
                      value={newEmpSalary}
                      onChange={(e) => setNewEmpSalary(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Single Day Event Wage (₹)</label>
                    <input
                      type="number"
                      value={newEmpWage}
                      onChange={(e) => setNewEmpWage(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseEmpForm}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    {editingEmp ? 'Save Profile Changes' : 'Add Employee File'}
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
