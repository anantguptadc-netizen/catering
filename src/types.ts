/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum CustomerType {
  Individual = 'Individual',
  Corporate = 'Corporate',
  Government = 'Government',
  EventPlanner = 'Event Planner'
}

export interface CustomerHistoryEntry {
  eventNo: string;
  date: string;
  guestCount: number;
  totalAmount: number;
  paymentStatus: string;
  feedbackRating?: number;
}

export interface Customer {
  id: string;
  type: CustomerType;
  name: string;
  companyName?: string;
  contactPerson?: string;
  mobile: string;
  alternateMobile?: string;
  email: string;
  address: string;
  city: string;
  state: string;
  gstNumber?: string;
  panNumber?: string;
  category: string;
  referenceSource: string;
  notes?: string;
  outstandingDues: number;
  history: CustomerHistoryEntry[];
}

export enum EnquiryStatus {
  Hot = 'Hot',
  Warm = 'Warm',
  Cold = 'Cold',
  Confirmed = 'Confirmed',
  Cancelled = 'Cancelled'
}

export interface FollowUpLog {
  id: string;
  date: string;
  notes: string;
  status: EnquiryStatus;
}

export interface Enquiry {
  no: string;
  date: string;
  customerName: string;
  mobileNumber: string;
  eventType: string;
  guestCount: number;
  eventDate: string;
  eventTime: string;
  venue: string;
  occasion: string;
  budgetRange: string;
  leadSource: string;
  specialRequirements: string;
  status: EnquiryStatus;
  followUps: FollowUpLog[];
}

export enum EventType {
  Wedding = 'Wedding',
  Reception = 'Reception',
  Birthday = 'Birthday',
  Anniversary = 'Anniversary',
  CorporateEvent = 'Corporate Event',
  ReligiousFunction = 'Religious Function',
  SchoolFunction = 'School Function',
  GovernmentFunction = 'Government Function'
}

export enum BookingStatus {
  Draft = 'Draft',
  Confirmed = 'Confirmed',
  Completed = 'Completed',
  Cancelled = 'Cancelled'
}

export interface EventChecklist {
  foodPrepared: boolean;
  packingDone: boolean;
  equipmentLoaded: boolean;
  staffAssigned: boolean;
  vehicleAssigned: boolean;
  venueReached: boolean;
  serviceStarted: boolean;
  serviceCompleted: boolean;
}

export interface Booking {
  no: string;
  date: string;
  name: string;
  eventType: EventType;
  customerId: string;
  customerName: string;
  venue: string;
  eventDate: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  packageId: string;
  theme: string;
  specialInstructions?: string;
  status: BookingStatus;
  checklist: EventChecklist;
}

export enum PackageCategory {
  Vegetarian = 'Vegetarian Package',
  NonVegetarian = 'Non-Vegetarian Package',
  Premium = 'Premium Package',
  Corporate = 'Corporate Package',
  Breakfast = 'Breakfast Package',
  HiTea = 'Hi-Tea Package',
  Buffet = 'Buffet Package',
  LiveCounter = 'Live Counter Package'
}

export interface Package {
  code: string;
  name: string;
  category: PackageCategory;
  pricePerPlate: number;
  minGuests: number;
  description: string;
  items: string[]; // food items included initially
}

export enum FoodCategory {
  WelcomeDrinks = 'Welcome Drinks',
  Soups = 'Soups',
  Starters = 'Starters',
  MainCourse = 'Main Course',
  Rice = 'Rice',
  Breads = 'Breads',
  Salads = 'Salads',
  Desserts = 'Desserts',
  IceCream = 'Ice Cream',
  Mocktails = 'Mocktails',
  LiveCounters = 'Live Counters'
}

export interface FoodItem {
  code: string;
  name: string;
  category: FoodCategory;
  unit: string;
  costPerUnit: number; // production cost per unit
  sellingRate: number; // plate-level unit pricing contribution
  preparationTime: number; // minutes
  shelfLife: string; // hours/days
  remarks?: string;
}

export interface RecipeIngredient {
  name: string;
  qty: number;
  unit: string;
  cost: number;
}

export interface Recipe {
  code: string;
  name: string;
  foodItemId: string; // references FoodItem
  yieldQuantity: number; // pax or servings
  preparationMethod: string;
  cookingInstructions: string;
  ingredients: RecipeIngredient[];
}

export interface ProductionItem {
  itemCode: string;
  itemName: string;
  category: FoodCategory;
  rawGuestQty: number; // guests count
  multiplier: number; // safety multiplier default 1.1
  targetQty: number; // guestCount * multiplier
  status: 'Pending' | 'Prepping' | 'Cooking' | 'Prepared';
}

export interface KitchenWorkOrder {
  no: string;
  eventNo: string;
  assignedChef: string;
  prepStartTime: string;
  completionTime: string;
  status: 'Assigned' | 'In Progress' | 'Completed';
  itemsSelected: string[];
}

export enum RawMaterialCategory {
  Vegetables = 'Vegetables',
  Fruits = 'Fruits',
  Dairy = 'Dairy',
  Spices = 'Spices',
  Pulses = 'Pulses',
  Rice = 'Rice',
  Flour = 'Flour',
  Oils = 'Oils',
  Meat = 'Meat',
  Seafood = 'Seafood',
  PackagingMaterial = 'Packaging Material'
}

export interface RawMaterial {
  code: string;
  name: string;
  category: RawMaterialCategory;
  unit: string;
  stockQty: number;
  minStock: number;
  reorderLevel: number;
  vendorId?: string;
  avgCost: number;
}

export interface StockEntry {
  id: string;
  date: string;
  itemCode: string;
  itemName: string;
  type: 'Inward (Stock Entry)' | 'Outward (Stock Issue)' | 'Stock Transfer' | 'Adjustment' | 'Physical Verification';
  qty: number;
  unit: string;
  refNo: string;
  remarks?: string;
}

export interface Vendor {
  id: string;
  name: string;
  contactPerson: string;
  mobile: string;
  gstNumber?: string;
  address: string;
  creditLimit: number;
  outstanding: number;
}

export interface PurchaseRequisition {
  id: string;
  date: string;
  itemDetails: Array<{ name: string; qty: number; unit: string }>;
  status: 'Pending' | 'Ordered' | 'Cancelled';
}

export interface PurchaseOrder {
  id: string;
  date: string;
  vendorId: string;
  vendorName: string;
  items: Array<{ code: string; name: string; qty: number; unit: string; rate: number; total: number }>;
  totalAmount: number;
  status: 'Issued' | 'Completed' | 'Paid';
}

export enum EquipmentCategory {
  CookingEquipment = 'Cooking Equipment',
  BuffetCounters = 'Buffet Counters',
  ChafingDishes = 'Chafing Dishes',
  Tables = 'Tables',
  Chairs = 'Chairs',
  Crockery = 'Crockery',
  Cutlery = 'Cutlery',
  GasCylinders = 'Gas Cylinders',
  DecorationItems = 'Decoration Items'
}

export interface Equipment {
  code: string;
  name: string;
  category: EquipmentCategory;
  quantity: number;
  allocatedQty: number;
  purchaseDate: string;
  location: string;
  condition: 'Good' | 'Fair' | 'Damaged';
  cost: number;
}

export interface EquipmentAllocation {
  id: string;
  eventNo: string;
  equipCode: string;
  equipName: string;
  qtyAllocated: number;
  returnedQty?: number;
  damageNotes?: string;
  status: 'Allocated' | 'Returned' | 'Damage Registered';
}

export enum StaffDesignation {
  Chef = 'Chef',
  AssistantChef = 'Assistant Chef',
  Waiter = 'Waiter',
  Supervisor = 'Supervisor',
  Cleaner = 'Cleaner',
  Driver = 'Driver',
  Helper = 'Helper'
}

export interface Employee {
  id: string;
  name: string;
  designation: StaffDesignation;
  mobile: string;
  address: string;
  joiningDate: string;
  salary: number; // Monthly Base
  perEventPayment: number; // Daily Event rate
  status: 'Active' | 'On Strike' | 'Inactive';
}

export interface StaffAllocation {
  id: string;
  eventNo: string;
  employeeId: string;
  employeeName: string;
  role: StaffDesignation;
  assignedWage: number;
}

export interface Vehicle {
  vehicleNumber: string;
  vehicleType: string;
  capacity: string;
  driverName: string;
  insuranceDetails: string;
  status: 'Available' | 'Dispatched' | 'Maintenance';
  fuelLevel: number; // %
  currentEventNo?: string;
}

export interface Quotation {
  no: string;
  date: string;
  customerId: string;
  customerName: string;
  eventType: string;
  venue: string;
  guestCount: number;
  packageCode: string;
  packageName: string;
  basePrice: number; // guestCount * pricePerPlate
  additionalServices: Array<{ desc: string; cost: number }>;
  taxesPercent: number; // e.g. 18 for GST
  taxAmount: number;
  totalAmount: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Sent';
}

export interface EventInvoice {
  invoiceNo: string;
  date: string;
  bookingNo: string;
  customerName: string;
  baseGuests: number;
  actualGuests: number;
  ratePerPlate: number;
  extraGuestsCharge: number;
  additionalCharges: Array<{ type: 'Decoration' | 'Transportation' | 'Generator' | 'Accommodation' | 'Additional Menu' | 'Other'; notes: string; amt: number }>;
  discount: number;
  taxAmount: number;
  totalBill: number;
  paidAmount: number;
  dueAmount: number;
}

export interface GeneralVoucher {
  id: string;
  type: 'Receipt' | 'Payment' | 'Journal' | 'Contra';
  date: string;
  accountGroup: string; // Capital, Asset, Cash, Bank, Direct Income, Direct Expense, etc.
  fromAccount: string;
  toAccount: string;
  debitAmount: number;
  creditAmount: number;
  narration: string;
}

export interface FeedbackLog {
  id: string;
  eventNo: string;
  customerName: string;
  rating: number; // 1-5
  foodQuality: number; // 1-5
  serviceQuality: number; // 1-5
  staffBehavior: number; // 1-5
  overallSatisfaction: number; // 1-5
  notes?: string;
  complaints?: string;
  registeredDate: string;
}

export interface AuditTrailLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
}
