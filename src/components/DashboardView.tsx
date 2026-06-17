/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Flame,
  Truck,
  Users2,
  ChefHat,
  FileSpreadsheet,
  Clock,
  MapPin,
  CheckCircle2,
  ChevronRight,
  TrendingDown,
  UserCheck
} from 'lucide-react';
import { Booking, Employee, Vehicle, BookingStatus, RawMaterial } from '../types';

interface DashboardViewProps {
  bookings: Booking[];
  rawMaterials: RawMaterial[];
  employees: Employee[];
  vehicles: Vehicle[];
  outstandingPayments: number;
  advanceReceived: number;
  totalEarnings: number;
  totalExpenses: number;
  onNavigate: (tab: string, submenu?: string) => void;
}

export default function DashboardView({
  bookings,
  rawMaterials,
  employees,
  vehicles,
  outstandingPayments,
  advanceReceived,
  totalEarnings,
  totalExpenses,
  onNavigate
}: DashboardViewProps) {
  const [selectedDate, setSelectedDate] = useState<string>('2026-06-18');

  // Compute stats
  const activeBookings = bookings.filter(b => b.status === BookingStatus.Confirmed);
  const completedBookings = bookings.filter(b => b.status === BookingStatus.Completed);
  
  const todayDateStr = '2026-06-18'; // Current mock date of system standard
  const todayEvents = bookings.filter(b => b.eventDate === todayDateStr);
  const upcomingEvents = bookings.filter(b => b.eventDate > todayDateStr && b.status === BookingStatus.Confirmed);
  
  const inventoryAlerts = rawMaterials.filter(rm => rm.stockQty <= rm.reorderLevel);
  const deployedStaffCount = employees.filter(e => e.status === 'Active').length; // Active roster
  const busyVehiclesCount = vehicles.filter(v => v.status === 'Dispatched').length;

  const profitLossAmount = totalEarnings - totalExpenses;
  const profitPercentage = totalEarnings > 0 ? ((profitLossAmount / totalEarnings) * 100).toFixed(1) : '0';

  // Calendar dates setup (June 2026)
  const juneDays = Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    const dayStr = `2026-06-${day.toString().padStart(2, '0')}`;
    const dayBookings = bookings.filter(b => b.eventDate === dayStr);
    return {
      day,
      dateString: dayStr,
      hasEvent: dayBookings.length > 0,
      bookings: dayBookings
    };
  });

  return (
    <div className="space-y-6" id="dashboard-view-root">
      {/* Upper Title and Date Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Enterprise Dashboard</h1>
          <p className="text-sm text-gray-500">Real-time Outdoor Catering ERP Command Center</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-xs border border-gray-100 text-xs text-gray-600 font-mono">
          <Clock className="w-4 text-emerald-500" />
          <span>System Date: 17 June 2026 (Wednesday)</span>
        </div>
      </div>

      {/* Primary KPI Grid (Widgets 1-5) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Today's Events */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="vibrant-card bg-blue-500 text-white p-5 shadow-lg border-0 flex flex-col justify-between cursor-pointer"
          onClick={() => onNavigate('operations', 'calendar')}
          id="kpi-today-events"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/85">Today's Events</span>
            <span className="p-1.5 bg-white/20 rounded-lg text-white"><Calendar className="w-4 h-4" /></span>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <h3 className="text-4xl font-black font-sans text-white">{String(todayEvents.length).padStart(2, '0')}</h3>
              <p className="text-xs text-white/80 mt-1">Live outdoor setups</p>
            </div>
            <span className="bg-white/25 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">Live Now</span>
          </div>
        </motion.div>

        {/* Upcoming Orders */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="vibrant-card bg-indigo-600 text-white p-5 shadow-lg border-0 flex flex-col justify-between cursor-pointer"
          onClick={() => onNavigate('operations', 'bookings')}
          id="kpi-upcoming-orders"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/85">Upcoming Orders</span>
            <span className="p-1.5 bg-white/20 rounded-lg text-white"><FileSpreadsheet className="w-4 h-4" /></span>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <h3 className="text-4xl font-black font-sans text-white">{String(upcomingEvents.length).padStart(2, '0')}</h3>
              <p className="text-xs text-white/80 mt-1">Next 14 days slot</p>
            </div>
            <span className="bg-white/25 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">Active</span>
          </div>
        </motion.div>

        {/* Advances Received */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="vibrant-card bg-emerald-500 text-white p-5 shadow-lg border-0 flex flex-col justify-between cursor-pointer"
          onClick={() => onNavigate('finance', 'accounts')}
          id="kpi-advances"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/85">Advance Collected</span>
            <span className="p-1.5 bg-white/20 rounded-lg text-white"><DollarSign className="w-4 h-4" /></span>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <h3 className="text-3xl font-black font-mono text-white">₹{advanceReceived.toLocaleString('en-IN')}/-</h3>
              <p className="text-xs text-white/80 mt-1">Secured reserves</p>
            </div>
            <span className="bg-white/25 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">+12%</span>
          </div>
        </motion.div>

        {/* Outstanding Payments */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="vibrant-card bg-rose-500 text-white p-5 shadow-lg border-0 flex flex-col justify-between cursor-pointer"
          onClick={() => onNavigate('finance', 'invoices')}
          id="kpi-outstanding"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/85">Outstanding Dues</span>
            <span className="p-1.5 bg-white/20 rounded-lg text-white"><Flame className="w-4 h-4" /></span>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <h3 className="text-3xl font-black font-mono text-white">₹{outstandingPayments.toLocaleString('en-IN')}</h3>
              <p className="text-xs text-white/80 mt-1">Awaiting orders</p>
            </div>
            <span className="bg-white/25 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">Urgent</span>
          </div>
        </motion.div>

        {/* Budget Profit / Loss */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="vibrant-card bg-purple-600 text-white p-5 shadow-lg border-0 flex flex-col justify-between cursor-pointer"
          onClick={() => onNavigate('finance', 'accounts')}
          id="kpi-profit-loss"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/85">Active P&L yield</span>
            <span className="p-1.5 bg-white/20 rounded-lg text-white"><TrendingUp className="w-4 h-4" /></span>
          </div>
          <div className="mt-4 flex justify-between items-end">
            <div>
              <h3 className="text-3xl font-black font-mono text-white">₹{profitLossAmount.toLocaleString('en-IN')}</h3>
              <p className="text-xs text-white/80 mt-1">{profitPercentage}% Net Yield</p>
            </div>
            <span className="bg-white/25 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">EBITDA</span>
          </div>
        </motion.div>
      </div>

      {/* Second Row: Operations Gauges, Inventory Alerts & Live status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Operations & Dispatch Status (Widgets 6, 8, 9) */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-base font-semibold text-gray-900 font-sans">Live Production & Operations Registry</h3>
            <p className="text-xs text-gray-500 mt-0.5">Kitchen output and dispatch metrics for today</p>
          </div>

          <div className="space-y-4">
            {/* Kitchen production status */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-600 font-medium flex items-center gap-1.5">
                  <ChefHat className="w-3.5 h-3.5 text-orange-500" /> Kitchen Preparation Load
                </span>
                <span className="font-mono text-gray-900 font-bold">78% Capacity</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-orange-400 to-amber-500 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
              <p className="text-[10px] text-gray-400">Cooking active for 500 guests catering order</p>
            </div>

            {/* Staff deployment */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-600 font-medium flex items-center gap-1.5">
                  <Users2 className="w-3.5 h-3.5 text-blue-500" /> Active Staff Deployment
                </span>
                <span className="font-mono text-gray-900 font-bold">{deployedStaffCount} Active</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-[10px] text-gray-400">18 waiters/stewards allocated to current venues</p>
            </div>

            {/* Vehicle dispatch */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-600 font-medium flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-indigo-500" /> Logistics vehicle transit
                </span>
                <span className="font-mono text-gray-900 font-semibold">{busyVehiclesCount} on Route</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                <div className="bg-indigo-500 h-2" style={{ width: '66%' }}></div>
              </div>
              <p className="text-[10px] text-gray-400">Mahindra Pickup dispatched; 1 Tata Ace standby</p>
            </div>
          </div>

          <button 
            onClick={() => onNavigate('logistics')}
            className="w-full py-2.5 text-xs text-center border border-gray-100 rounded-xl hover:bg-gray-50 text-indigo-600 font-medium transition flex items-center justify-center gap-1"
          >
            Manage Fleet Logistic dispatches <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Inventory alerts & Vendor items (Widget 7) */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-gray-900 font-sans">Raw Material Alerts</h3>
              {inventoryAlerts.length > 0 && (
                <span className="px-2 py-0.5 bg-rose-50 text-rose-600 text-[10px] font-bold rounded-full flex items-center gap-1 animate-pulse">
                  <AlertTriangle className="w-3 h-3" /> {inventoryAlerts.length} REORDER
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-0.5">Critical stock items below safety thresholds</p>
          </div>

          <div className="divide-y divide-gray-50 overflow-y-auto max-h-[175px] pr-1 space-y-1">
            {inventoryAlerts.length === 0 ? (
              <div className="py-8 text-center text-xs text-gray-400">
                All raw materials stock is at optimal safety levels
              </div>
            ) : (
              inventoryAlerts.map(item => (
                <div key={item.code} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-[10px] text-gray-400">Category: {item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-semibold text-rose-600">{item.stockQty} {item.unit}</p>
                    <p className="text-[9px] text-gray-400">Min. {item.minStock} {item.unit}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          <button 
            onClick={() => onNavigate('inventory')}
            className="w-full py-2.5 text-xs text-center bg-gray-50 hover:bg-gray-100 rounded-xl text-gray-700 font-semibold transition flex items-center justify-center gap-1"
          >
            Launch Stock replenishment wizard <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* P&L Visualizer Chart (Widget 10) */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-semibold text-gray-900">ERP Financial Cost Breakdown</h3>
            <p className="text-xs text-gray-500 mt-0.5">Catering margins & overhead projections</p>
          </div>

          {/* Simple custom SVG Chart representing accounting */}
          <div className="flex h-36 items-end justify-around gap-2 px-2 border-b border-gray-100 pb-2">
            <div className="flex flex-col items-center gap-1.5 w-full">
              <span className="text-[10px] text-gray-400 font-mono">₹{totalEarnings.toLocaleString()}</span>
              <div className="bg-emerald-400 rounded-t-lg w-full" style={{ height: '110px' }}></div>
              <span className="text-[10px] font-medium text-gray-600">Revenues</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 w-full">
              <span className="text-[10px] text-gray-400 font-mono">₹{totalExpenses.toLocaleString()}</span>
              <div className="bg-amber-400 rounded-t-lg w-full" style={{ height: `${(totalExpenses / totalEarnings) * 110}px` }}></div>
              <span className="text-[10px] font-medium text-gray-600">Expenses</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 w-full">
              <span className="text-[10px] text-emerald-600 font-mono font-bold">₹{profitLossAmount.toLocaleString()}</span>
              <div className="bg-indigo-500 rounded-t-lg w-full" style={{ height: `${(profitLossAmount / totalEarnings) * 110}px` }}></div>
              <span className="text-[10px] font-medium text-gray-600">Net Margin</span>
            </div>
          </div>

          <div className="grid grid-cols-2 text-[10px] gap-2 pt-1 font-sans">
            <div className="bg-gray-55/4 px-2 py-1.5 rounded bg-gray-50">
              <span className="text-gray-400">Total Tax Managed:</span>
              <p className="font-semibold text-gray-800">18% GST Compliance</p>
            </div>
            <div className="bg-gray-55/4 px-2 py-1.5 rounded bg-gray-50">
              <span className="text-gray-400">Expense Ratio:</span>
              <p className="font-semibold text-gray-800">{((totalExpenses/totalEarnings)*100).toFixed(0)}% of earnings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Third Row: Event Calendar & Today's Schedule Registry */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Interactive Event Calendar Panel (Widget 12) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-semibold text-gray-900 font-sans">Catering Event Calendar</h3>
              <p className="text-xs text-gray-500">Scheduled catering events (June 2026)</p>
            </div>
            {/* Filter tags legend */}
            <div className="flex items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1 text-gray-500">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> Today
              </span>
              <span className="flex items-center gap-1 text-gray-500">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block"></span> Booking Registered
              </span>
            </div>
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs mb-2 text-gray-400 font-semibold border-b border-gray-50 pb-2">
            <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
          </div>
          
          <div className="grid grid-cols-7 gap-2.5">
            {/* June starts on Monday 1st */}
            {juneDays.map(({ day, dateString, hasEvent, bookings: dayEventsList }) => {
              const isToday = dateString === '2026-06-18';
              const isSelected = selectedDate === dateString;
              
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(dateString)}
                  className={`relative p-2.5 rounded-xl text-xs font-semibold font-mono flex flex-col justify-between h-14 transition ${
                    isToday 
                      ? 'bg-emerald-50 border border-emerald-300 text-emerald-800' 
                      : isSelected 
                        ? 'bg-gray-900 text-white' 
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span>{day}</span>
                  {hasEvent && (
                    <span className={`w-1.5 h-1.5 rounded-full absolute bottom-1.5 left-1/2 -translate-x-1/2 ${
                      isToday ? 'bg-emerald-600 animate-ping' : isSelected ? 'bg-emerald-400' : 'bg-indigo-500'
                    }`} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Details for selected date */}
          <div className="mt-5 p-4 rounded-xl bg-gray-50 border border-gray-100">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Agenda details: {selectedDate.replace('2026-06-', '')} June 2026
            </h4>
            {bookings.filter(b => b.eventDate === selectedDate).length === 0 ? (
              <p className="text-xs text-gray-400 italic">No catering events scheduled on this day.</p>
            ) : (
              bookings.filter(b => b.eventDate === selectedDate).map(b => (
                <div key={b.no} className="flex justify-between items-center bg-white p-3 rounded-xl border border-gray-100 shadow-3xs mb-2 last:mb-0">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold font-sans text-gray-900">{b.name}</span>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-[9px] font-semibold">{b.eventType}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-gray-400" /> {b.venue}
                    </p>
                    <p className="text-[10px] text-gray-400">Timings: {b.startTime} - {b.endTime} | Count: <b>{b.guestCount} guests</b></p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-[9px] font-bold ${
                      b.status === BookingStatus.Completed ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'
                    }`}>
                      {b.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top Customers (Widget 11) */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold text-gray-900 font-sans">Loyal High-Volume Partners</h3>
            <p className="text-xs text-gray-500 mt-0.5">Account lifetime values and references</p>
          </div>

          <div className="space-y-3.5 my-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center text-xs font-bold">1</div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-800">Reliance Retail Ltd</p>
                <p className="text-[10px] text-gray-400">Corporate | Regular AGM Catering</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-gray-900">₹6,00,000+</span>
                <p className="text-[9px] text-emerald-600">Active account</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-xs font-bold">2</div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-800">Dr. Ramesh Nair</p>
                <p className="text-[10px] text-gray-400">Individual | Dr. Nair Housewarming</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-gray-900">₹12,00,000</span>
                <p className="text-[9px] text-gray-400">Zero Outstanding</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold">3</div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-800">Vibrant Events Group</p>
                <p className="text-[10px] text-gray-400">Planner | Wedding and Receptions</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-gray-900">₹6,00,000</span>
                <p className="text-[9px] text-amber-600">3 Bookings</p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onNavigate('sales', 'customers')}
            className="w-full py-2.5 text-xs text-center border border-gray-100 hover:bg-gray-50 text-gray-700 rounded-xl font-semibold transition"
          >
            Review all customer files
          </button>
        </div>
      </div>
    </div>
  );
}
