/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Calendar,
  Layers,
  ChefHat,
  Plus,
  Flame,
  CheckSquare,
  Sparkles,
  ClipboardList,
  UtensilsCrossed,
  Layers3,
  Trash2,
  X,
  Gauge,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import {
  Booking,
  BookingStatus,
  EventType,
  Package,
  PackageCategory,
  FoodItem,
  FoodCategory,
  Recipe,
  KitchenWorkOrder,
  RawMaterial
} from '../types';

interface OperationsKitchenViewProps {
  bookings: Booking[];
  packages: Package[];
  foodItems: FoodItem[];
  recipes: Recipe[];
  rawMaterials: RawMaterial[];
  workOrders: KitchenWorkOrder[];
  onAddBooking: (booking: Booking) => void;
  onUpdateBookingChecklist: (no: string, field: keyof Booking['checklist'], value: boolean) => void;
  onUpdateBookingStatus: (no: string, status: BookingStatus) => void;
  onAddPackage: (pkg: Package) => void;
  onAddFoodItem: (item: FoodItem) => void;
  onAddRecipe: (recipe: Recipe) => void;
  onAddWorkOrder: (order: KitchenWorkOrder) => void;
  onUpdateWorkOrderStatus: (no: string, status: KitchenWorkOrder['status']) => void;
  onEditPackage: (code: string, updated: Package) => void;
  onDeletePackage: (code: string) => void;
  onEditRecipe: (code: string, updated: Recipe) => void;
  onDeleteRecipe: (code: string) => void;
  onDeleteBooking: (no: string) => void;
  initialSubTab?: 'bookings' | 'packages' | 'recipes' | 'production';
  initialOpenBookingForm?: boolean;
  onCloseBookingForm?: () => void;
}

export default function OperationsKitchenView({
  bookings,
  packages,
  foodItems,
  recipes,
  rawMaterials,
  workOrders,
  onAddBooking,
  onUpdateBookingChecklist,
  onUpdateBookingStatus,
  onAddPackage,
  onAddFoodItem,
  onAddRecipe,
  onAddWorkOrder,
  onUpdateWorkOrderStatus,
  onEditPackage,
  onDeletePackage,
  onEditRecipe,
  onDeleteRecipe,
  onDeleteBooking,
  initialSubTab,
  initialOpenBookingForm,
  onCloseBookingForm
}: OperationsKitchenViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'bookings' | 'packages' | 'recipes' | 'production'>('bookings');

  React.useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  React.useEffect(() => {
    if (initialOpenBookingForm) {
      setShowBookingForm(true);
    }
  }, [initialOpenBookingForm]);

  const closeBookingForm = () => {
    setShowBookingForm(false);
    if (onCloseBookingForm) {
      onCloseBookingForm();
    }
  };
  
  // Modals & form selectors
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showPkgForm, setShowPkgForm] = useState(false);
  const [showFoodForm, setShowFoodForm] = useState(false);
  const [showRecipeForm, setShowRecipeForm] = useState(false);
  const [showWorkOrderForm, setShowWorkOrderForm] = useState(false);
  const [selectedRecipeCode, setSelectedRecipeCode] = useState<string | null>(recipes[1]?.code || null);

  const [editingPkg, setEditingPkg] = useState<Package | null>(null);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);

  // Active event selector for the Production planning auto consumption tool
  const [activeProductionEventNo, setActiveProductionEventNo] = useState<string>(bookings[0]?.no || '');
  const [safetyWastageMultiplier, setSafetyWastageMultiplier] = useState<number>(1.1); // Default 10% safety margin

  // New Booking form state
  const [newBName, setNewBName] = useState('');
  const [newBType, setNewBType] = useState<EventType>(EventType.Wedding);
  const [newBCustId, setNewBCustId] = useState('CUST-101');
  const [newBVenue, setNewBVenue] = useState('');
  const [newBDate, setNewBDate] = useState('2026-06-25');
  const [newBStart, setNewBStart] = useState('18:00');
  const [newBEnd, setNewBEnd] = useState('23:00');
  const [newBGuests, setNewBGuests] = useState(250);
  const [newBPkgId, setNewBPkgId] = useState(packages[0]?.code || '');
  const [newBTheme, setNewBTheme] = useState('Royal Marigold & Velvet drapery');
  const [newBInst, setNewBInst] = useState('');

  // New Package form state
  const [newPkgName, setNewPkgName] = useState('');
  const [newPkgCat, setNewPkgCat] = useState<PackageCategory>(PackageCategory.Vegetarian);
  const [newPkgPrice, setNewPkgPrice] = useState(850);
  const [newPkgMinGuest, setNewPkgMinGuest] = useState(100);
  const [newPkgDesc, setNewPkgDesc] = useState('');
  const [newPkgItems, setNewPkgItems] = useState<string[]>([]);

  // New Food Item state
  const [newFCode, setNewFCode] = useState('');
  const [newFName, setNewFName] = useState('');
  const [newFCat, setNewFCat] = useState<FoodCategory>(FoodCategory.Starters);
  const [newFUnit, setNewFUnit] = useState('Plate');
  const [newFCost, setNewFCost] = useState(40);
  const [newFSelling, setNewFSelling] = useState(120);
  const [newFTime, setNewFTime] = useState(15);
  const [newFShelf, setNewFShelf] = useState('8 hours');

  // New Recipe state
  const [newRCode, setNewRCode] = useState('');
  const [newRName, setNewRName] = useState('');
  const [newRFId, setNewRFId] = useState(foodItems[0]?.code || '');
  const [newRYield, setNewRYield] = useState(100);
  const [newRMethod, setNewRMethod] = useState('');
  const [newRInstruct, setNewRInstruct] = useState('');
  const [newRIngs, setNewRIngs] = useState<Array<{ name: string; qty: number; unit: string; cost: number }>>([
    { name: 'Onions', qty: 5, unit: 'kg', cost: 150 }
  ]);

  // Temporary single ingredient builder
  const [tmpIngName, setTmpIngName] = useState('');
  const [tmpIngQty, setTmpIngQty] = useState(1);
  const [tmpIngUnit, setTmpIngUnit] = useState('kg');
  const [tmpIngCost, setTmpIngCost] = useState(100);

  // New Work order state
  const [newWEvent, setNewWEvent] = useState(bookings[0]?.no || '');
  const [newWChef, setNewWChef] = useState('Chef Suresh Mahapatra');
  const [newWStart, setNewWStart] = useState('08:00');
  const [newWEnd, setNewWEnd] = useState('16:00');
  const [newWItems, setNewWItems] = useState<string[]>(['WD01', 'ST01']);

  // Handle Form Actions
  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBName || !newBVenue) return;
    const selectedPkg = packages.find(p => p.code === newBPkgId);
    const bookingToAdd: Booking = {
      no: `EVNT-2026-${Date.now().toString().slice(-3)}`,
      date: new Date().toISOString().split('T')[0],
      name: newBName,
      eventType: newBType,
      customerId: newBCustId,
      customerName: newBCustId === 'CUST-101' ? 'Reliance Digital' : newBCustId === 'CUST-102' ? 'Dr. Ramesh Nair' : 'Vibrant Events Group',
      venue: newBVenue,
      eventDate: newBDate,
      startTime: newBStart,
      endTime: newBEnd,
      guestCount: newBGuests,
      packageId: newBPkgId,
      theme: newBTheme,
      specialInstructions: newBInst,
      status: BookingStatus.Draft,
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
    onAddBooking(bookingToAdd);
    closeBookingForm();
    // Clear fields
    setNewBName('');
    setNewBVenue('');
  };

  const handleCreatePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPkgName) return;
    if (editingPkg) {
      const updated: Package = {
        ...editingPkg,
        name: newPkgName,
        category: newPkgCat,
        pricePerPlate: newPkgPrice,
        minGuests: newPkgMinGuest,
        description: newPkgDesc,
        items: newPkgItems.length > 0 ? newPkgItems : editingPkg.items
      };
      onEditPackage(editingPkg.code, updated);
      setEditingPkg(null);
    } else {
      const pkg: Package = {
        code: `PKG-${Date.now().toString().slice(-3)}`,
        name: newPkgName,
        category: newPkgCat,
        pricePerPlate: newPkgPrice,
        minGuests: newPkgMinGuest,
        description: newPkgDesc,
        items: newPkgItems.length > 0 ? newPkgItems : ['WD01', 'ST01', 'MC01', 'DS01']
      };
      onAddPackage(pkg);
    }
    setShowPkgForm(false);
    setNewPkgName('');
  };

  const handleCreateFoodItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFName || !newFCode) return;
    const item: FoodItem = {
      code: newFCode,
      name: newFName,
      category: newFCat,
      unit: newFUnit,
      costPerUnit: newFCost,
      sellingRate: newFSelling,
      preparationTime: newFTime,
      remarks: '',
      shelfLife: newFShelf
    };
    onAddFoodItem(item);
    setShowFoodForm(false);
    setNewFName('');
    setNewFCode('');
  };

  const handleAddTempIngredient = () => {
    if (!tmpIngName) return;
    setNewRIngs([...newRIngs, { name: tmpIngName, qty: tmpIngQty, unit: tmpIngUnit, cost: tmpIngCost }]);
    setTmpIngName('');
  };

  const handleCreateRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRName || !newRCode) return;
    if (editingRecipe) {
      const updated: Recipe = {
        ...editingRecipe,
        code: newRCode,
        name: newRName,
        foodItemId: newRFId,
        yieldQuantity: newRYield,
        preparationMethod: newRMethod,
        cookingInstructions: newRInstruct,
        ingredients: newRIngs
      };
      onEditRecipe(editingRecipe.code, updated);
      setEditingRecipe(null);
    } else {
      const recipe: Recipe = {
        code: newRCode,
        name: newRName,
        foodItemId: newRFId,
        yieldQuantity: newRYield,
        preparationMethod: newRMethod,
        cookingInstructions: newRInstruct,
        ingredients: newRIngs
      };
      onAddRecipe(recipe);
    }
    setShowRecipeForm(false);
    setNewRName('');
    setNewRCode('');
    setNewRIngs([]);
  };

  const handleCreateWorkOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const order: KitchenWorkOrder = {
      no: `KWO-${Date.now().toString().slice(-3)}`,
      eventNo: newWEvent,
      assignedChef: newWChef,
      prepStartTime: newWStart,
      completionTime: newWEnd,
      status: 'Assigned',
      itemsSelected: newWItems
    };
    onAddWorkOrder(order);
    setShowWorkOrderForm(false);
  };

  // Perform AUTO RAW CONSUMPTION CALCULATIONS for Selected Active Event
  const selectedProdEvent = bookings.find(b => b.no === activeProductionEventNo);
  const selectedProdPackage = packages.find(p => p.code === selectedProdEvent?.packageId);
  
  // Calculate dynamic ingredient raw materials needed based on Guest Count
  const getProductionCalculations = () => {
    if (!selectedProdEvent) return [];
    const guests = selectedProdEvent.guestCount;
    const items = selectedProdPackage ? selectedProdPackage.items : ['WD01', 'ST01', 'MC03', 'RI02'];
    
    const rawSumMap: Record<string, { qty: number; unit: string; totalCost: number }> = {};
    
    items.forEach(itemCode => {
      // Find recipe matching the food item
      const recipe = recipes.find(r => r.foodItemId === itemCode);
      if (recipe) {
        // Recipe yield is e.g. 100 pax.
        const scaleFactor = (guests / recipe.yieldQuantity) * safetyWastageMultiplier;
        recipe.ingredients.forEach(ing => {
          if (rawSumMap[ing.name]) {
            rawSumMap[ing.name].qty += ing.qty * scaleFactor;
            rawSumMap[ing.name].totalCost += ing.cost * scaleFactor;
          } else {
            rawSumMap[ing.name] = {
              qty: ing.qty * scaleFactor,
              unit: ing.unit,
              totalCost: ing.cost * scaleFactor
            };
          }
        });
      }
    });

    return Object.entries(rawSumMap).map(([name, data]) => ({
      name,
      qtyNeeded: Number(data.qty.toFixed(2)),
      unit: data.unit,
      costEstimate: Math.round(data.totalCost)
    }));
  };

  const dynamicIngredientsNeeded = getProductionCalculations();
  const totalRawMaterialCost = dynamicIngredientsNeeded.reduce((s, i) => s + i.costEstimate, 0);

  return (
    <div className="space-y-6" id="operations-kitchen-root">
      {/* Module introduction headings */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Event Operations & Production Management</h1>
        <p className="text-xs text-gray-500">Plan high-volume event catering, design menus, manage ingredient scaling, and issue kitchen work sheets</p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-gray-100 overflow-x-auto text-xs w-full bg-white p-1 rounded-xl shadow-3xs gap-1">
        <button
          onClick={() => setActiveSubTab('bookings')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'bookings' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" /> Bookings & Logistics Checklist
        </button>
        <button
          onClick={() => setActiveSubTab('packages')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'packages' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> Catering Package & Food Library
        </button>
        <button
          onClick={() => setActiveSubTab('recipes')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'recipes' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <ChefHat className="w-3.5 h-3.5" /> Recipe Formulation Cards
        </button>
        <button
          onClick={() => setActiveSubTab('production')}
          className={`px-4 py-2 rounded-lg font-medium transition whitespace-nowrap flex items-center gap-1.5 ${
            activeSubTab === 'production' ? 'bg-gray-950 text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Flame className="w-3.5 h-3.5" /> Auto-Consumption Production Planning
        </button>
      </div>

      {/* SUB TAB 1: Bookings & checklists */}
      {activeSubTab === 'bookings' && (
        <div className="space-y-6" id="subtab-bookings">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100">
            <div>
              <p className="text-xs text-gray-400 font-mono">Create and coordinate event schedules</p>
              <h2 className="text-base font-bold text-gray-900">Event Bookings Registers</h2>
            </div>
            <button
              onClick={() => setShowBookingForm(true)}
              className="px-4 py-2 text-xs font-semibold bg-gray-900 hover:bg-black text-white rounded-xl flex items-center gap-1 shadow-3xs transition"
            >
              <Plus className="w-4 h-4" /> Book New Event
            </button>
          </div>

          <div className="space-y-4">
            {bookings.map(b => {
              const bookingPackage = packages.find(p => p.code === b.packageId);
              
              return (
                <div key={b.no} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs hover:shadow-xs transition space-y-4">
                  {/* Top line info */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-gray-50 pb-4 gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 p-1 px-2 rounded">{b.no}</span>
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-[9px] font-bold">{b.eventType}</span>
                      </div>
                      <h3 className="text-base font-bold text-gray-900 mt-1">{b.name}</h3>
                      <p className="text-xs text-gray-500 font-sans mt-0.5">📅 {b.eventDate} | Time: {b.startTime} - {b.endTime}</p>
                    </div>

                    <div className="text-left sm:text-right text-xs">
                      <p className="text-gray-400">Selected Catering Package:</p>
                      <span className="font-semibold text-gray-800">{bookingPackage?.name || 'Custom Package'}</span>
                      <div className="mt-1">
                        <select
                          value={b.status}
                          onChange={(e) => onUpdateBookingStatus(b.no, e.target.value as BookingStatus)}
                          className="p-1 px-2 border border-gray-100 bg-white rounded-lg text-[10px] font-bold"
                        >
                          <option value={BookingStatus.Draft}>Draft Mode</option>
                          <option value={BookingStatus.Confirmed}>✅ Confirmed</option>
                          <option value={BookingStatus.Completed}>🏆 Completed</option>
                          <option value={BookingStatus.Cancelled}>❌ Cancelled</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Are you sure you want to cancel and delete the event booking ${b.name} (${b.no})?`)) {
                              onDeleteBooking(b.no);
                            }
                          }}
                          className="mt-2 text-[10px] text-red-600 font-bold tracking-tight hover:underline flex items-center justify-end w-full cursor-pointer gap-0.5"
                        >
                          Cancel & Purge Event
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Quick particulars */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-55/4">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Venue Location</span>
                      <span className="font-semibold text-gray-800 block mt-1">{b.venue}</span>
                    </div>
                    <div className="bg-gray-55/4 bg-gray-50 p-3 rounded-lg border border-gray-55/4">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Headcount & Theme</span>
                      <span className="font-semibold text-indigo-600 block mt-1">{b.guestCount} Guests Registered</span>
                      <span className="text-[11px] text-gray-500 italic mt-0.5 inline-block">Design: {b.theme}</span>
                    </div>
                    <div className="bg-gray-55/4 bg-gray-50 p-3 rounded-lg border border-gray-55/4">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Client & Instructions</span>
                      <span className="font-semibold text-gray-800 block mt-1">Client: {b.customerName}</span>
                      <span className="text-[10px] text-gray-400 italic block mt-0.5 line-clamp-1">{b.specialInstructions || 'No custom remarks'}</span>
                    </div>
                  </div>

                  {/* Interactive Execution Checklist (Widget 17 & Operations specifications) */}
                  <div className="pt-2">
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                      <ClipboardList className="w-4 h-4 text-emerald-500" /> Ground Operations Execution Checklist (Live Tracking)
                    </h4>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
                      {(Object.keys(b.checklist) as Array<keyof Booking['checklist']>).map((field) => {
                        const isDone = b.checklist[field];
                        const label = field
                          .replace(/([A-Z])/g, ' $1')
                          .replace(/^./, (str) => str.toUpperCase());
                        
                        return (
                          <button
                            key={field}
                            onClick={() => onUpdateBookingChecklist(b.no, field, !isDone)}
                            className={`p-2.5 rounded-xl text-[10px] font-bold text-center border transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                              isDone 
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                                : 'bg-gray-50 border-gray-55/4 text-gray-500 hover:bg-gray-100'
                            }`}
                          >
                            <CheckSquare className={`w-3.5 h-3.5 ${isDone ? 'text-emerald-600' : 'text-gray-300'}`} />
                            <span className="line-clamp-2 leading-tight">{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB TAB 2: Catering Package & Food Library */}
      {activeSubTab === 'packages' && (
        <div className="space-y-6" id="subtab-packages">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Packages master (Submenu 5) */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Catering Packages Master List</h3>
                <button
                  onClick={() => setShowPkgForm(true)}
                  className="px-3 py-1.5 text-[11px] font-semibold bg-gray-900 hover:bg-black text-white rounded-lg flex items-center gap-1 shadow-3xs"
                >
                  <Plus className="w-3.5 h-3.5" /> Create Package
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {packages.map(pkg => (
                  <div key={pkg.code} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-3xs flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-[9px] font-bold tracking-wider uppercase">
                          {pkg.category}
                        </span>
                        <span className="text-xs font-mono font-bold text-gray-400">{pkg.code}</span>
                      </div>
                      <h4 className="text-sm font-bold text-gray-900 mt-2">{pkg.name}</h4>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{pkg.description}</p>
                      
                      {/* Items preview taglines */}
                      <div className="flex flex-wrap gap-1.5 my-3.5">
                        {pkg.items.map(itCode => {
                          const item = foodItems.find(f => f.code === itCode);
                          return (
                            <span key={itCode} className="px-2 py-0.5 bg-gray-50 text-gray-600 rounded border border-gray-100 text-[9px]">
                              ● {item?.name || itCode}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex justify-between items-center border-t border-gray-50 pt-3 text-xs mt-3">
                      <span className="text-[10px] text-gray-400">Min Guests: <b>{pkg.minGuests}</b></span>
                      <span className="text-sm font-extrabold text-indigo-600 font-mono">₹{pkg.pricePerPlate}/plate</span>
                    </div>

                    <div className="flex items-center gap-2 justify-end mt-2 pt-2 border-t border-gray-50 text-[10px]">
                      <button
                        onClick={() => {
                          setEditingPkg(pkg);
                          setNewPkgName(pkg.name);
                          setNewPkgCat(pkg.category);
                          setNewPkgPrice(pkg.pricePerPlate);
                          setNewPkgMinGuest(pkg.minGuests);
                          setNewPkgDesc(pkg.description);
                          setNewPkgItems(pkg.items);
                          setShowPkgForm(true);
                        }}
                        className="px-2 py-0.5 font-bold uppercase text-amber-700 bg-amber-50 hover:bg-amber-100 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete catering package ${pkg.name}?`)) {
                            onDeletePackage(pkg.code);
                          }
                        }}
                        className="px-2 py-0.5 font-bold uppercase text-red-700 bg-red-50 hover:bg-red-100 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Menu Item Master (Submenu 6b) */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Food Items Master</h3>
                <button
                  onClick={() => setShowFoodForm(true)}
                  className="p-1.5 bg-gray-900 text-white rounded-lg hover:bg-black transition"
                  title="Add Food Item"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-2 max-h-[500px] overflow-y-auto">
                {foodItems.map(item => (
                  <div key={item.code} className="p-3 bg-gray-50 rounded-xl border border-gray-150/5 text-xs flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-mono font-bold bg-gray-200 text-gray-600 rounded px-1">{item.code}</span>
                        <p className="font-bold text-gray-900">{item.name}</p>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-0.5">Cat: {item.category} | Prep: {item.preparationTime} mins</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-800">₹{item.sellingRate}/ plate</p>
                      <p className="text-[9px] text-gray-400 font-mono">Cost: ₹{item.costPerUnit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SUB TAB 3: Recipe Formulation cards */}
      {activeSubTab === 'recipes' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="subtab-recipes">
          
          {/* Left panel select list of recipes (Submenu 7) */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 space-y-3 max-h-[520px] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-gray-50 pb-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Recipes Directory</h3>
              <button
                onClick={() => setShowRecipeForm(true)}
                className="p-1 px-2.5 bg-gray-900 hover:bg-black text-white rounded-lg text-[10px] font-bold flex items-center gap-0.5 transition"
              >
                <Plus className="w-3 h-3" /> Add Recipe
              </button>
            </div>

            {recipes.map(rec => {
              const matchedFood = foodItems.find(f => f.code === rec.foodItemId);
              
              return (
                <button
                  key={rec.code}
                  onClick={() => setSelectedRecipeCode(rec.code)}
                  className={`w-full p-4 text-left rounded-xl border text-xs font-sans transition ${
                    selectedRecipeCode === rec.code 
                      ? 'border-gray-900 bg-gray-50 shadow-3xs' 
                      : 'border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-[9px] text-gray-400">{rec.code}</span>
                    <span className="text-[9px] bg-indigo-50 text-indigo-700 rounded px-1 uppercase">{matchedFood?.category}</span>
                  </div>
                  <p className="font-bold text-gray-900 mt-1">{rec.name}</p>
                  <p className="text-[10px] text-gray-400">Assoc. Food: {matchedFood?.name}</p>
                  
                  <div className="flex justify-between items-center text-[10px] mt-4 border-t border-gray-55/8 pt-2">
                    <span className="text-gray-400">Yield capacity:</span>
                    <span className="font-bold text-gray-700">{rec.yieldQuantity} Serving plates</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Recipe specifications and ingredient list */}
          <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 min-h-[520px]">
            {selectedRecipeCode ? (() => {
              const rectObj = recipes.find(r => r.code === selectedRecipeCode);
              const matchedfoodObj = foodItems.find(f => f.code === rectObj?.foodItemId);
              if (!rectObj) return null;

              const totalRecipeCost = rectObj.ingredients.reduce((sum, ing) => sum + ing.cost, 0);

              return (
                <div className="space-y-6">
                  {/* Recipe Header */}
                  <div className="flex justify-between items-start border-b border-gray-100 pb-4">
                    <div>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded font-mono font-bold text-[9px]">
                        RECIPE FORMULA {rectObj.code}
                      </span>
                      <h3 className="text-lg font-extrabold text-gray-900 mt-1.5">{rectObj.name}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">Assigned Culinary Target Item: <b>{matchedfoodObj?.name}</b></p>
                      
                      <div className="flex items-center gap-2 mt-2 font-sans">
                        <button
                          onClick={() => {
                            setEditingRecipe(rectObj);
                            setNewRName(rectObj.name);
                            setNewRCode(rectObj.code);
                            setNewRFId(rectObj.foodItemId);
                            setNewRYield(rectObj.yieldQuantity);
                            setNewRMethod(rectObj.preparationMethod);
                            setNewRInstruct(rectObj.cookingInstructions);
                            setNewRIngs(rectObj.ingredients);
                            setShowRecipeForm(true);
                          }}
                          className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded hover:bg-amber-100 font-bold uppercase text-[9px] cursor-pointer"
                        >
                          Edit Recipe
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete formulation script for ${rectObj.name}?`)) {
                              onDeleteRecipe(rectObj.code);
                              setSelectedRecipeCode(null);
                            }
                          }}
                          className="px-2 py-0.5 bg-red-50 text-red-700 rounded hover:bg-red-100 font-bold uppercase text-[9px] cursor-pointer"
                        >
                          Delete Recipe
                        </button>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400">Yield serving standard</p>
                      <p className="text-2xl font-black text-indigo-600 font-mono">{rectObj.yieldQuantity} Pax</p>
                    </div>
                  </div>

                  {/* Cooking Preparation sheets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed">
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-55/4">
                      <span className="text-[10px] text-gray-450 uppercase block font-bold mb-1 tracking-wider">Preparation/Mise-En-Place Method</span>
                      <p className="text-gray-700 italic">{rectObj.preparationMethod}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-55/4">
                      <span className="text-[10px] text-gray-450 uppercase block font-bold mb-1 tracking-wider">Culinary Cooking Instructions</span>
                      <p className="text-gray-700 italic">{rectObj.cookingInstructions}</p>
                    </div>
                  </div>

                  {/* Ingredient ledger requirements */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Recipe Ingredients & Base Raw Costs</h4>
                    
                    <div className="border border-gray-50 rounded-xl overflow-hidden divide-y divide-gray-50">
                      {rectObj.ingredients.map((ing, idx) => (
                        <div key={idx} className="p-3.5 flex items-center justify-between text-xs hover:bg-gray-50/50">
                          <span className="font-semibold text-gray-800">{ing.name}</span>
                          <div className="flex gap-4 font-mono font-medium text-gray-600">
                            <span>Qty: {ing.qty} {ing.unit}</span>
                            <span className="font-bold text-gray-900">₹{ing.cost}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 text-xs">
                      <div>
                        <span className="text-indigo-800 font-semibold block">Total Ingredient Cost Sum:</span>
                        <span className="text-[10px] text-gray-500 font-sans">Sum of raw components for {rectObj.yieldQuantity} yields</span>
                      </div>
                      <span className="text-lg font-black text-indigo-600 font-mono">₹{totalRecipeCost.toLocaleString('en-IN')}</span>
                    </div>

                    <p className="text-[10px] text-center text-gray-400 italic">
                      💡 Per Plate Food cost on this recipe calculates to <b>₹{(totalRecipeCost / rectObj.yieldQuantity).toFixed(1)} / Serving Plate</b>.
                    </p>
                  </div>

                </div>
              );
            })() : (
              <div className="h-full flex flex-col items-center justify-center text-center text-xs text-gray-400 py-12">
                <ChefHat className="w-12 h-12 text-gray-250 mb-3" />
                <p className="font-semibold">No recipe formulation card selected</p>
                <p>Pick any recipe from the directory tree on the side rail to inspect cooking methods and ingredients.</p>
              </div>
            )}
          </div>

        </div>
      )}

      {/* SUB TAB 4: Production Planning auto consumption tool */}
      {activeSubTab === 'production' && (
        <div className="space-y-6" id="subtab-production">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Control card and selector */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs space-y-5">
              <div>
                <h3 className="text-base font-bold text-gray-900">Event Production Calculator</h3>
                <p className="text-xs text-gray-500 mt-0.5">Scale recipe-based ingredients based on guest headcounts</p>
              </div>

              <div className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Target Booking Order</label>
                  <select
                    value={activeProductionEventNo}
                    onChange={(e) => setActiveProductionEventNo(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-semibold"
                  >
                    {bookings.map(b => (
                      <option key={b.no} value={b.no}>{b.name} ({b.guestCount} guests)</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-gray-500 mb-1 flex justify-between">
                    <span>Kitchen Safety Margin Adjustment</span>
                    <span className="font-mono text-indigo-600 font-bold">{(safetyWastageMultiplier * 100 - 100).toFixed(0)}% safety waste</span>
                  </label>
                  <input
                    type="range"
                    min="1.0"
                    max="1.5"
                    step="0.05"
                    value={safetyWastageMultiplier}
                    onChange={(e) => setSafetyWastageMultiplier(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                  <span className="text-[10px] text-gray-400 block mt-1">Multiplies output portions to cushion raw waste or guest variations at the live venue.</span>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-xs text-emerald-800 space-y-1">
                <span className="font-bold flex items-center gap-1"><Gauge className="w-4 h-4 text-emerald-600" /> Active Event Stats</span>
                <span className="block text-gray-600">Guests Portions: <b>{selectedProdEvent?.guestCount} plates</b></span>
                <span className="block text-gray-600">Event Date: <b>{selectedProdEvent?.eventDate}</b></span>
                <span className="block text-gray-600">Yield target safety margin: <b>{(selectedProdEvent ? selectedProdEvent.guestCount * safetyWastageMultiplier : 0).toFixed(0)} portions</b></span>
              </div>
            </div>

            {/* Scale calculations list */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-4">
                  <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-1.5">
                    <UtensilsCrossed className="w-4 h-4 text-indigo-500" /> Scaled Raw Material Deduction Sheets
                  </h3>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded font-bold font-mono">
                    Auto-generated
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
                  {dynamicIngredientsNeeded.length === 0 ? (
                    <div className="col-span-2 py-12 text-center text-xs text-gray-400 italic">
                      Configure package items or recipes to calculate dynamic material outputs.
                    </div>
                  ) : (
                    dynamicIngredientsNeeded.map((ing, idx) => {
                      const matchedInStore = rawMaterials.find(r => r.name === ing.name);
                      const isAlert = matchedInStore ? matchedInStore.stockQty < ing.qtyNeeded : true;
                      
                      return (
                        <div key={idx} className="p-3 rounded-xl border border-gray-100 bg-gray-50/50 flex justify-between items-center text-xs">
                          <div>
                            <span className="font-bold text-gray-800 block line-clamp-1">{ing.name}</span>
                            <div className="flex items-center gap-1.5 text-[10px] mt-0.5">
                              <span className="text-gray-400">Inventory Stock: {matchedInStore ? `${matchedInStore.stockQty} ${matchedInStore.unit}` : '0 kg'}</span>
                              {isAlert && (
                                <span className="px-1.5 py-0.2 bg-rose-50 text-rose-600 font-bold rounded text-[8px] animate-pulse">Low stock alert</span>
                              )}
                            </div>
                          </div>
                          
                          <div className="text-right font-mono font-bold">
                            <span className="text-indigo-600 text-sm block">{ing.qtyNeeded} {ing.unit}</span>
                            <span className="text-[10px] text-gray-400 block font-normal">Est: ₹{ing.costEstimate}</span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="border-t border-gray-50 pt-4 mt-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div className="text-xs text-gray-500">
                  <span>Cumulative production ingredient raw materials value:</span>
                  <span className="text-base font-black font-mono text-indigo-600 block sm:inline sm:ml-2">₹{totalRawMaterialCost.toLocaleString('en-IN')}</span>
                </div>

                <button
                  onClick={() => setShowWorkOrderForm(true)}
                  className="px-5 py-2.5 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition"
                >
                  <ChefHat className="w-4 h-4 text-emerald-400" /> Delegate Kitchen Work Order
                </button>
              </div>
            </div>

          </div>

          {/* Active Work sheets delegated to Chefs (Submenu 8b) */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-3xs space-y-4">
            <div>
              <h3 className="text-base font-bold text-gray-900 font-sans">Culinary Work Sheets & Assignments</h3>
              <p className="text-xs text-gray-500 mt-0.5">Assigned Chef sheets and preparations timelines</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {workOrders.map(wo => {
                const bobj = bookings.find(b => b.no === wo.eventNo);
                return (
                  <div key={wo.no} className="p-4 rounded-xl border border-gray-150/50 bg-gray-50/50 space-y-3.5 text-xs flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] bg-indigo-50 text-indigo-700 p-0.5 px-2 rounded-md font-bold">{wo.no}</span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          wo.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                          wo.status === 'In Progress' ? 'bg-amber-100 text-amber-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {wo.status}
                        </span>
                      </div>
                      
                      <h4 className="font-bold text-gray-900 font-sans mt-2">Chef: {wo.assignedChef}</h4>
                      <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">📅 Assembly: {bobj?.name || wo.eventNo}</p>
                      
                      {/* Check items */}
                      <div className="flex flex-wrap gap-1 mt-2.5">
                        {wo.itemsSelected.map(code => (
                          <span key={code} className="p-1 px-1.5 bg-white text-gray-600 rounded text-[9px] border border-gray-100">
                            ✓ {foodItems.find(f => f.code === code)?.name || code}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-gray-150/10 pt-3 flex justify-between items-center text-[10px] mt-2 font-mono">
                      <span className="text-gray-400">Slots: {wo.prepStartTime} - {wo.completionTime}</span>
                      
                      <select
                        value={wo.status}
                        onChange={(e) => onUpdateWorkOrderStatus(wo.no, e.target.value as KitchenWorkOrder['status'])}
                        className="p-1 bg-white border border-gray-100 rounded font-sans text-[9px] font-bold"
                      >
                        <option value="Assigned">Assigned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: CREATE BOOKING */}
      <AnimatePresence>
        {showBookingForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">Create Event Booking</h3>
                <button onClick={closeBookingForm} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateBooking} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Event Banner Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kapoor Sangeet & Reception"
                      value={newBName}
                      onChange={(e) => setNewBName(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Event Nature Class</label>
                    <select
                      value={newBType}
                      onChange={(e) => setNewBType(e.target.value as EventType)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      <option value={EventType.Wedding}>Wedding Feast</option>
                      <option value={EventType.Reception}>Marriage Reception</option>
                      <option value={EventType.CorporateEvent}>Corporate Seminar/AGM</option>
                      <option value={EventType.Anniversary}>Gold Anniversary</option>
                      <option value={EventType.Birthday}>Kids/Adults Birthday</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Customer / Client Account</label>
                    <select
                      value={newBCustId}
                      onChange={(e) => setNewBCustId(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-semibold"
                    >
                      <option value="CUST-101">Reliance Retail Ltd (Corporate)</option>
                      <option value="CUST-102">Dr. Ramesh Nair (Individual)</option>
                      <option value="CUST-103">Vibrant Events Group (Organizer)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Catering Package Selected</label>
                    <select
                      value={newBPkgId}
                      onChange={(e) => setNewBPkgId(e.target.value)}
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
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Guests Portion target</label>
                    <input
                      type="number"
                      required
                      min={10}
                      value={newBGuests}
                      onChange={(e) => setNewBGuests(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Final Event Date</label>
                    <input
                      type="date"
                      required
                      value={newBDate}
                      onChange={(e) => setNewBDate(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Theme decoration tag</label>
                    <input
                      type="text"
                      placeholder="e.g. Royal Marigold theme"
                      value={newBTheme}
                      onChange={(e) => setNewBTheme(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Start Time</label>
                    <input
                      type="time"
                      value={newBStart}
                      onChange={(e) => setNewBStart(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Ending Time</label>
                    <input
                      type="time"
                      value={newBEnd}
                      onChange={(e) => setNewBEnd(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Venue Address</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter specific event address"
                      value={newBVenue}
                      onChange={(e) => setNewBVenue(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Custom special Instructions</label>
                  <textarea
                    rows={2}
                    placeholder="Dry ice presentation for starters, specific placement for mineral water, etc."
                    value={newBInst}
                    onChange={(e) => setNewBInst(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={closeBookingForm}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold text-xs"
                  >
                    Establish Booking Entry
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: DELEGATE WORK ORDER */}
      <AnimatePresence>
        {showWorkOrderForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">Kitchen Work Assignment</h3>
                <button onClick={() => setShowWorkOrderForm(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateWorkOrder} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Target Event Segment</label>
                  <select
                    value={newWEvent}
                    onChange={(e) => setNewWEvent(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  >
                    {bookings.map(b => (
                      <option key={b.no} value={b.no}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Culinary Lead assigned</label>
                  <input
                    type="text"
                    value={newWChef}
                    onChange={(e) => setNewWChef(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Cooking start hour</label>
                    <input
                      type="time"
                      value={newWStart}
                      onChange={(e) => setNewWStart(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Completion/Ship target</label>
                    <input
                      type="time"
                      value={newWEnd}
                      onChange={(e) => setNewWEnd(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowWorkOrderForm(false)}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    Delegate Culinary Work Sheet
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: CREATE / EDIT PACKAGE */}
      <AnimatePresence>
        {showPkgForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">{editingPkg ? 'Modify Catering Package' : 'Create Catering Package'}</h3>
                <button onClick={() => { setShowPkgForm(false); setEditingPkg(null); setNewPkgName(''); }} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreatePackage} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Package Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Premium Maharaja Feast"
                      value={newPkgName}
                      onChange={(e) => setNewPkgName(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Category Class *</label>
                    <select
                      value={newPkgCat}
                      onChange={(e) => setNewPkgCat(e.target.value as PackageCategory)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      <option value={PackageCategory.Vegetarian}>Vegetarian Pure</option>
                      <option value={PackageCategory.NonVegetarian}>Non-Vegetarian Standard</option>
                      <option value={PackageCategory.Premium}>Premium Silver Feast</option>
                      <option value={PackageCategory.Corporate}>Royal Gold Banquet</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Price Per Plate *</label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={newPkgPrice}
                      onChange={(e) => setNewPkgPrice(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Minimum Guests Count *</label>
                    <input
                      type="number"
                      required
                      min={10}
                      value={newPkgMinGuest}
                      onChange={(e) => setNewPkgMinGuest(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Package description</label>
                  <textarea
                    rows={2}
                    placeholder="Brief description of the menu items, mocktails, sweets, and presentation standard."
                    value={newPkgDesc}
                    onChange={(e) => setNewPkgDesc(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Select Menu Food Items</label>
                  <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto p-2 border border-gray-100 rounded-lg bg-gray-50">
                    {foodItems.map(f => {
                      const isChecked = newPkgItems.includes(f.code);
                      return (
                        <label key={f.code} className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-gray-100 text-xs text-gray-700">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              if (isChecked) {
                                setNewPkgItems(newPkgItems.filter(code => code !== f.code));
                              } else {
                                setNewPkgItems([...newPkgItems, f.code]);
                              }
                            }}
                            className="rounded accent-indigo-600"
                          />
                          <span>{f.name} ({f.code})</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => { setShowPkgForm(false); setEditingPkg(null); setNewPkgName(''); }}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-semibold opacity-100"
                  >
                    {editingPkg ? 'Save Changes' : 'Establish Catering Package'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 4: CREATE FOOD ITEM */}
      <AnimatePresence>
        {showFoodForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans font-bold">Register New Food Item</h3>
                <button onClick={() => setShowFoodForm(false)} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateFoodItem} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Food Item Code *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. WD05 / MC10"
                      value={newFCode}
                      onChange={(e) => setNewFCode(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text:[11px] font-bold text-gray-400 uppercase mb-1">Item Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Paneer Pasanda"
                      value={newFName}
                      onChange={(e) => setNewFName(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text:[11px] font-bold text-gray-400 uppercase mb-1">Food Category Group</label>
                    <select
                      value={newFCat}
                      onChange={(e) => setNewFCat(e.target.value as FoodCategory)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    >
                      <option value={FoodCategory.WelcomeDrinks}>Welcome Drinks</option>
                      <option value={FoodCategory.Starters}>Starters</option>
                      <option value={FoodCategory.MainCourse}>Main Course</option>
                      <option value={FoodCategory.Desserts}>Desserts</option>
                      <option value={FoodCategory.Salads}>Salads & Accompaniments</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text:[11px] font-bold text-gray-400 uppercase mb-1">Serving Unit Type</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Plate, Serving, Litre"
                      value={newFUnit}
                      onChange={(e) => setNewFUnit(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Base Raw Cost (₹) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={newFCost}
                      onChange={(e) => setNewFCost(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Catering Selling rate (₹) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={newFSelling}
                      onChange={(e) => setNewFSelling(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Prep Time (Mins)</label>
                    <input
                      type="number"
                      min={1}
                      value={newFTime}
                      onChange={(e) => setNewFTime(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Shelf Life duration</label>
                    <input
                      type="text"
                      placeholder="e.g. 6 hours at room temp"
                      value={newFShelf}
                      onChange={(e) => setNewFShelf(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowFoodForm(false)}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    Register Base Item
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 5: CREATE / EDIT RECIPE */}
      <AnimatePresence>
        {showRecipeForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                <h3 className="text-lg font-bold text-gray-900 font-sans">{editingRecipe ? 'Modify Recipe Formulation' : 'Create Recipe Formulation'}</h3>
                <button onClick={() => { setShowRecipeForm(false); setEditingRecipe(null); setNewRName(''); }} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleCreateRecipe} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Unique Code *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. REC-WD05"
                      value={newRCode}
                      onChange={(e) => setNewRCode(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold text-indigo-700"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Recipe Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Master Banarasi Shahi Paneer Recipe"
                      value={newRName}
                      onChange={(e) => setNewRName(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans">Target Menu Item</label>
                    <select
                      value={newRFId}
                      onChange={(e) => setNewRFId(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-semibold"
                    >
                      {foodItems.map(f => (
                        <option key={f.code} value={f.code}>{f.name} ({f.code})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Yield serving plates count *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={newRYield}
                      onChange={(e) => setNewRYield(Number(e.target.value))}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Mise-En-Place / Prep requirements</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Soak cashews, grate khoya, chop cottage cheese cube size."
                      value={newRMethod}
                      onChange={(e) => setNewRMethod(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1 font-sans font-bold">Cooking instructions</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Saute onion paste until golden brown, add spices cover with lid."
                      value={newRInstruct}
                      onChange={(e) => setNewRInstruct(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-xs"
                    />
                  </div>
                </div>

                {/* Sub ingredient builder */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-3">
                  <h4 className="text-[11px] font-bold text-indigo-800 uppercase">Ingredients breakdown requirements</h4>
                  
                  {/* Current builders list */}
                  <div className="flex flex-wrap gap-2 mb-2 max-h-[80px] overflow-y-auto">
                    {newRIngs.map((ing, k) => (
                      <span key={k} className="p-1 px-2.5 bg-white text-gray-750 border border-gray-150 rounded text-[10px] flex items-center gap-1">
                        <b>{ing.name}</b> ({ing.qty} {ing.unit} | ₹{ing.cost})
                        <button
                          type="button"
                          onClick={() => setNewRIngs(newRIngs.filter((_, i) => i !== k))}
                          className="text-[9px] text-red-500 font-bold hover:bg-gray-100 px-1 rounded"
                        >
                          x
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Adder panel */}
                  <div className="grid grid-cols-4 gap-2 items-end">
                    <div className="col-span-2">
                      <label className="block text-[9px] text-gray-500">Component ingredient name</label>
                      <input
                        type="text"
                        placeholder="e.g. Cottage Cheese / Ghee"
                        value={tmpIngName}
                        onChange={(e) => setTmpIngName(e.target.value)}
                        className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] text-gray-500">Portion Qty</label>
                      <input
                        type="number"
                        min={0.1}
                        step={0.1}
                        value={tmpIngQty}
                        onChange={(e) => setTmpIngQty(Number(e.target.value))}
                        className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] text-gray-500">Unit Type</label>
                      <select
                        value={tmpIngUnit}
                        onChange={(e) => setTmpIngUnit(e.target.value)}
                        className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs"
                      >
                        <option value="kg">kg</option>
                        <option value="g">gram</option>
                        <option value="litre">litre</option>
                        <option value="pcs">pieces</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="w-1/2">
                      <label className="block text-[9px] text-gray-500">Raw component price cost (₹)</label>
                      <input
                        type="number"
                        min={1}
                        value={tmpIngCost}
                        onChange={(e) => setTmpIngCost(Number(e.target.value))}
                        className="w-full p-1.5 bg-white border border-gray-200 rounded text-xs font-mono"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddTempIngredient}
                      className="px-3 py-1.5 bg-indigo-650 hover:bg-indigo-700 text-white font-bold rounded text-[10px] mt-2 inline-block shadow-3xs cursor-pointer"
                    >
                      + Add Item
                    </button>
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <button
                    type="button"
                    onClick={() => { setShowRecipeForm(false); setEditingRecipe(null); setNewRName(''); }}
                    className="px-4 py-2 border border-gray-100 text-gray-500 rounded-xl hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gray-900 border border-gray-950 hover:bg-black text-white rounded-xl font-bold"
                  >
                    {editingRecipe ? 'Save Recipe Changes' : 'Establish Recipe Formula'}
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
