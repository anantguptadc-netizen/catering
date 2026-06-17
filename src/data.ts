/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Customer,
  CustomerType,
  Enquiry,
  EnquiryStatus,
  Booking,
  EventType,
  BookingStatus,
  Package,
  PackageCategory,
  FoodItem,
  FoodCategory,
  Recipe,
  RawMaterial,
  RawMaterialCategory,
  StockEntry,
  Vendor,
  Equipment,
  EquipmentCategory,
  Employee,
  StaffDesignation,
  Vehicle,
  Quotation,
  EventInvoice,
  GeneralVoucher,
  FeedbackLog,
  AuditTrailLog
} from './types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-101',
    type: CustomerType.Corporate,
    name: 'Reliance Digital',
    companyName: 'Reliance Retail Ltd',
    contactPerson: 'Mr. Arvind Shah',
    mobile: '9876543210',
    alternateMobile: '9876543211',
    email: 'arvind.shah@reliance.co.in',
    address: '4th Floor, Maker Chambers',
    city: 'Mumbai',
    state: 'Maharashtra',
    gstNumber: '27AAACR1209B1ZN',
    panNumber: 'AAACR1209B',
    category: 'Premium Corporate',
    referenceSource: 'Direct Website',
    notes: 'Requires highly professional setup with fine dining silverware.',
    outstandingDues: 25000,
    history: [
      { eventNo: 'EVNT-2026-001', date: '2026-03-12', guestCount: 150, totalAmount: 180000, paymentStatus: 'Completed', feedbackRating: 5 },
      { eventNo: 'EVNT-2026-005', date: '2026-05-18', guestCount: 300, totalAmount: 420000, paymentStatus: 'Partially Paid', feedbackRating: 4.5 }
    ]
  },
  {
    id: 'CUST-102',
    type: CustomerType.Individual,
    name: 'Dr. Ramesh Nair',
    mobile: '9944332211',
    email: 'ramesh.nair@health.org',
    address: 'Sector 5, Lotus Bungalows',
    city: 'Pune',
    state: 'Maharashtra',
    panNumber: 'ABCPN2341M',
    category: 'VVIP Individual',
    referenceSource: 'Word of Mouth',
    notes: 'Strictly traditional Kerala wedding menu and display required.',
    outstandingDues: 0,
    history: [
      { eventNo: 'EVNT-2025-098', date: '2025-11-20', guestCount: 800, totalAmount: 1200000, paymentStatus: 'Completed', feedbackRating: 5 }
    ]
  },
  {
    id: 'CUST-103',
    type: CustomerType.EventPlanner,
    name: 'Vibrant Events Group',
    contactPerson: 'Sarah Contractor',
    mobile: '9001122334',
    email: 'sarah@vibrantevents.co.in',
    address: 'Lane 2, Koregaon Park',
    city: 'Pune',
    state: 'Maharashtra',
    gstNumber: '27AABCX4029M2ZX',
    category: 'Regular agency',
    referenceSource: 'Google Search',
    notes: 'Volume partner. Expects credit limit up to 1,50,000.',
    outstandingDues: 120000,
    history: [
      { eventNo: 'EVNT-2026-002', date: '2026-04-05', guestCount: 500, totalAmount: 600000, paymentStatus: 'Outstanding', feedbackRating: 4 }
    ]
  }
];

export const INITIAL_ENQUIRIES: Enquiry[] = [
  {
    no: 'ENQ-2026-001',
    date: '2026-06-10',
    customerName: 'Sanjay Deshmukh',
    mobileNumber: '9552233445',
    eventType: 'Wedding',
    guestCount: 450,
    eventDate: '2026-07-22',
    eventTime: '19:00',
    venue: 'Royal Orchid Lawns, Kalyani Nagar',
    occasion: 'Daughter\'s Wedding Dinner',
    budgetRange: 'Rs. 800 - 1000 per plate',
    leadSource: 'Justdial',
    specialRequirements: 'Live Italian Counter + Chaat Live counters required.',
    status: EnquiryStatus.Hot,
    followUps: [
      { id: 'F1', date: '2026-06-12', notes: 'Sent initial Menu Options. Customer liked the Royal Silver package.', status: EnquiryStatus.Hot },
      { id: 'F2', date: '2026-06-15', notes: 'Called to check about menu adjustments. Advised slightly lower price for kid plates.', status: EnquiryStatus.Hot }
    ]
  },
  {
    no: 'ENQ-2026-002',
    date: '2026-06-12',
    customerName: 'Cognizant Admin Dept',
    mobileNumber: '9666778899',
    eventType: 'Corporate Event',
    guestCount: 200,
    eventDate: '2026-07-05',
    eventTime: '13:00',
    venue: 'Cognizant Phase 3 Cafeteria',
    occasion: 'Employee Townhall & Lunch',
    budgetRange: 'Rs. 450 - 550 per plate',
    leadSource: 'Direct Referral',
    specialRequirements: 'Pre-packed high tea boxes for 50 late employees additionally.',
    status: EnquiryStatus.Warm,
    followUps: [
      { id: 'F3', date: '2026-06-14', notes: 'Quotation sent. Awaiting feedback from purchasing committee.', status: EnquiryStatus.Warm }
    ]
  },
  {
    no: 'ENQ-2026-003',
    date: '2026-06-14',
    customerName: 'Anil Kapoor',
    mobileNumber: '9111222333',
    eventType: 'Birthday',
    guestCount: 80,
    eventDate: '2026-06-25',
    eventTime: '20:00',
    venue: 'Model Colony Terraces',
    occasion: '50th Golden Jubilee Birthday',
    budgetRange: 'Rs. 1200 - 1500 per plate',
    leadSource: 'Instagram',
    specialRequirements: 'Premium Mocktails bar counter + personal fine dining server allocation.',
    status: EnquiryStatus.Confirmed,
    followUps: [
      { id: 'F4', date: '2026-06-15', notes: 'Advance paid and booking finalized.', status: EnquiryStatus.Confirmed }
    ]
  }
];

export const INITIAL_PACKAGES: Package[] = [
  {
    code: 'PKG-VEG-STD',
    name: 'Royal Silver Vegetarian',
    category: PackageCategory.Vegetarian,
    pricePerPlate: 750,
    minGuests: 100,
    description: 'Perfect for traditional weddings & corporate lunches. Elegant and diverse North Indian items.',
    items: ['WD01', 'SP01', 'ST01', 'ST02', 'MC01', 'MC02', 'MC03', 'BR01', 'BR02', 'RI01', 'DS01', 'IC01']
  },
  {
    code: 'PKG-NVG-PREM',
    name: 'Majestic Gold Non-Vegetarian',
    category: PackageCategory.Premium,
    pricePerPlate: 1200,
    minGuests: 150,
    description: 'Supreme selection including premium mutton kababs, live pasta stations, exotic mocktails and fusion desserts.',
    items: ['WD01', 'WD02', 'SP02', 'ST03', 'ST04', 'MC04', 'MC05', 'BR02', 'BR03', 'RI02', 'DS02', 'IC02', 'MT01']
  },
  {
    code: 'PKG-HTEA-STD',
    name: 'High Tea Delight',
    category: PackageCategory.HiTea,
    pricePerPlate: 350,
    minGuests: 50,
    description: 'Ideal for house-warmings, corporate workshops, and afternoon meetups.',
    items: ['ST01', 'MT01', 'DS01']
  }
];

export const INITIAL_FOOD_ITEMS: FoodItem[] = [
  // Welcome Drinks
  { code: 'WD01', name: 'Fresh Mint Mojito', category: FoodCategory.WelcomeDrinks, unit: 'Glass', costPerUnit: 25, sellingRate: 80, preparationTime: 5, shelfLife: '4 hours' },
  { code: 'WD02', name: 'Cranberry Sangria Mocktail', category: FoodCategory.WelcomeDrinks, unit: 'Glass', costPerUnit: 35, sellingRate: 110, preparationTime: 7, shelfLife: '6 hours' },
  // Soups
  { code: 'SP01', name: 'Cream of Tomato Soup', category: FoodCategory.Soups, unit: 'Serving', costPerUnit: 18, sellingRate: 60, preparationTime: 20, shelfLife: '12 hours' },
  { code: 'SP02', name: 'Hot n Sour Chicken Soup', category: FoodCategory.Soups, unit: 'Serving', costPerUnit: 28, sellingRate: 90, preparationTime: 25, shelfLife: '12 hours' },
  // Starters
  { code: 'ST01', name: 'Paneer Tikka Shaslik', category: FoodCategory.Starters, unit: 'Plate', costPerUnit: 40, sellingRate: 140, preparationTime: 15, shelfLife: '8 hours', remarks: 'Needs Live Coal Tandoor setup at venue.' },
  { code: 'ST02', name: 'Hara Bhara Kabab', category: FoodCategory.Starters, unit: 'Plate', costPerUnit: 22, sellingRate: 90, preparationTime: 15, shelfLife: '12 hours' },
  { code: 'ST03', name: 'Mutton Seekh Kabab', category: FoodCategory.Starters, unit: 'Plate', costPerUnit: 65, sellingRate: 180, preparationTime: 20, shelfLife: '6 hours', remarks: 'Live counter grilling suggested.' },
  { code: 'ST04', name: 'Crispy Honey Chilli Potatoes', category: FoodCategory.Starters, unit: 'Plate', costPerUnit: 19, sellingRate: 80, preparationTime: 10, shelfLife: '4 hours' },
  // Main Course
  { code: 'MC01', name: 'Paneer Butter Masala', category: FoodCategory.MainCourse, unit: 'Serving', costPerUnit: 45, sellingRate: 160, preparationTime: 30, shelfLife: '24 hours' },
  { code: 'MC02', name: 'Kadhai Vegetables', category: FoodCategory.MainCourse, unit: 'Serving', costPerUnit: 25, sellingRate: 100, preparationTime: 20, shelfLife: '24 hours' },
  { code: 'MC03', name: 'Dal Makhani Bukhara', category: FoodCategory.MainCourse, unit: 'Serving', costPerUnit: 20, sellingRate: 120, preparationTime: 120, shelfLife: '48 hours', remarks: 'Slow charcoal cooked over 4 hours.' },
  { code: 'MC04', name: 'Mughlai Butter Chicken', category: FoodCategory.MainCourse, unit: 'Serving', costPerUnit: 60, sellingRate: 210, preparationTime: 40, shelfLife: '24 hours' },
  { code: 'MC05', name: 'Mutton Nawabi Korma', category: FoodCategory.MainCourse, unit: 'Serving', costPerUnit: 90, sellingRate: 280, preparationTime: 50, shelfLife: '24 hours' },
  // Breads
  { code: 'BR01', name: 'Butter Tandoori Roti', category: FoodCategory.Breads, unit: 'Piece', costPerUnit: 6, sellingRate: 25, preparationTime: 3, shelfLife: '2 hours' },
  { code: 'BR02', name: 'Garlic Naan Buttered', category: FoodCategory.Breads, unit: 'Piece', costPerUnit: 9, sellingRate: 40, preparationTime: 4, shelfLife: '2 hours' },
  { code: 'BR03', name: 'Laccha Paratha', category: FoodCategory.Breads, unit: 'Piece', costPerUnit: 8, sellingRate: 35, preparationTime: 5, shelfLife: '3 hours' },
  // Rice
  { code: 'RI01', name: 'Jeera Rice Saffron', category: FoodCategory.Rice, unit: 'Serving', costPerUnit: 12, sellingRate: 50, preparationTime: 20, shelfLife: '24 hours' },
  { code: 'RI02', name: 'Shahi Awadhi Chicken Biryani', category: FoodCategory.Rice, unit: 'Serving', costPerUnit: 55, sellingRate: 220, preparationTime: 60, shelfLife: '12 hours', remarks: 'Traditionally dum-cooked in handi.' },
  // Desserts
  { code: 'DS01', name: 'Kesari Shahi Jalebi (Live)', category: FoodCategory.Desserts, unit: 'Serving', costPerUnit: 20, sellingRate: 80, preparationTime: 10, shelfLife: '12 hours', remarks: 'Requires hot frying live counter.' },
  { code: 'DS02', name: 'Angoori Rabdi Elachi', category: FoodCategory.Desserts, unit: 'Serving', costPerUnit: 30, sellingRate: 110, preparationTime: 45, shelfLife: '48 hours' },
  // Ice Creams / Mocktails and Live counters
  { code: 'IC01', name: 'Premium Vanilla Bean Cup', category: FoodCategory.IceCream, unit: 'Cup', costPerUnit: 12, sellingRate: 40, preparationTime: 1, shelfLife: '7 days' },
  { code: 'IC02', name: 'Nutty Roasted Almond Scoop', category: FoodCategory.IceCream, unit: 'Cup', costPerUnit: 18, sellingRate: 60, preparationTime: 1, shelfLife: '7 days' },
  { code: 'MT01', name: 'Classic Mojito Mocktail', category: FoodCategory.Mocktails, unit: 'Glass', costPerUnit: 22, sellingRate: 80, preparationTime: 5, shelfLife: '4 hours' }
];

export const INITIAL_RECIPES: Recipe[] = [
  {
    code: 'REC-WD01',
    name: 'Fresh Mint Mojito (Per 100 Pax)',
    foodItemId: 'WD01',
    yieldQuantity: 100,
    preparationMethod: 'Blend crushed lime wedges, fresh organic mint leaves, sugar syrup, and stir thoroughly with crushed ice and aerated club soda.',
    cookingInstructions: 'Keep mint sprigs chilled in damp cloths. Squeeze lemons fresh of seeds.',
    ingredients: [
      { name: 'Fresh Mint Leaves', qty: 1.5, unit: 'kg', cost: 120 },
      { name: 'Lemons', qty: 200, unit: 'pcs', cost: 300 },
      { name: 'Sugar Sacks', qty: 3, unit: 'kg', cost: 135 },
      { name: 'Soda Spar', qty: 40, unit: 'bottles', cost: 600 },
      { name: 'Ice Blocks', qty: 2, unit: 'blocks', cost: 150 }
    ]
  },
  {
    code: 'REC-ST01',
    name: 'Paneer Tikka Shaslik (Per 100 Pax)',
    foodItemId: 'ST01',
    yieldQuantity: 100,
    preparationMethod: 'Cut fresh malai paneer into cubes. Marinate with dense hung yogurt, Kashmiri deghi mirch powder, kasuri methi, mustard oil, and tandoori spices. Skewer with diced bell peppers and onions.',
    cookingInstructions: 'Roast in active charcoal tandoor till lightly charred on edges. Serve sprinkled with chaat masala.',
    ingredients: [
      { name: 'Fresh Malai Paneer', qty: 15, unit: 'kg', cost: 5250 },
      { name: 'Hung Curd', qty: 5, unit: 'kg', cost: 450 },
      { name: 'Bell Peppers Multi-color', qty: 4, unit: 'kg', cost: 360 },
      { name: 'Red Onions Selection', qty: 5, unit: 'kg', cost: 150 },
      { name: 'Mustard Oil Bottle', qty: 1, unit: 'litre', cost: 180 },
      { name: 'Tandoori Masala Blend', qty: 0.5, unit: 'kg', cost: 200 }
    ]
  },
  {
    code: 'REC-MC03',
    name: 'Dal Makhani Bukhara (Per 100 Pax)',
    foodItemId: 'MC03',
    yieldQuantity: 100,
    preparationMethod: 'Soak finest black urad dal and rajma overnight. Slow cook with cream, tomato puree, fresh butter, garlic paste and ground spices on hot red coals.',
    cookingInstructions: 'Simmer for minimum 12 hours. Swirl with rich amul cream and churned white butter before shipping.',
    ingredients: [
      { name: 'Black Urad Dal', qty: 10, unit: 'kg', cost: 1200 },
      { name: 'Kidney Beans Rajma', qty: 2, unit: 'kg', cost: 280 },
      { name: 'Amul Table Butter', qty: 4, unit: 'kg', cost: 1950 },
      { name: 'Amul Fresh Cream Litre', qty: 5, unit: 'litres', cost: 900 },
      { name: 'Tomato Paste Cans', qty: 6, unit: 'kg', cost: 480 },
      { name: 'Garlic Ginger paste', qty: 1.5, unit: 'kg', cost: 250 }
    ]
  },
  {
    code: 'REC-RI02',
    name: 'Shahi Awadhi Chicken Biryani (Per 100 Pax)',
    foodItemId: 'RI02',
    yieldQuantity: 100,
    preparationMethod: 'Layer long grain Basmati rice parboiled with whole spices, mutton/chicken marinated in aromatic spices, brown fried onions, kesar infused whole milk, and lock under airtight wheat dough container to steam.',
    cookingInstructions: 'Assemble layers strictly. Let stand on dum for 40 minutes minimum.',
    ingredients: [
      { name: 'Premium Basmati Rice XL', qty: 12, unit: 'kg', cost: 1560 },
      { name: 'Fresh Chicken Boneless Cut', qty: 18, unit: 'kg', cost: 4320 },
      { name: 'Cow Ghee Pure', qty: 3, unit: 'kg', cost: 2100 },
      { name: 'Saffron Strips Box', qty: 2, unit: 'gm', cost: 600 },
      { name: 'Onions Brown frying', qty: 8, unit: 'kg', cost: 240 },
      { name: 'Whole Spices Bouquet', qty: 0.5, unit: 'kg', cost: 450 }
    ]
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    no: 'EVNT-2026-001',
    date: '2026-06-12',
    name: 'Grover Wedding Reception',
    eventType: EventType.Wedding,
    customerId: 'CUST-103',
    customerName: 'Vibrant Events Group',
    venue: 'Empress Green Lawn, Camp',
    eventDate: '2026-06-18',
    startTime: '18:00',
    endTime: '23:30',
    guestCount: 500,
    packageId: 'PKG-VEG-STD',
    theme: 'Traditional Royal Palace gold and marigold decors',
    status: BookingStatus.Confirmed,
    checklist: {
      foodPrepared: true,
      packingDone: false,
      equipmentLoaded: false,
      staffAssigned: true,
      vehicleAssigned: true,
      venueReached: false,
      serviceStarted: false,
      serviceCompleted: false
    }
  },
  {
    no: 'EVNT-2026-002',
    date: '2026-06-14',
    name: 'Reliance AGM Tech Talk High-Tea',
    eventType: EventType.CorporateEvent,
    customerId: 'CUST-101',
    customerName: 'Reliance Digital',
    venue: 'Viman Nagar Corporate HQ Lounge',
    eventDate: '2026-06-17',
    startTime: '15:00',
    endTime: '18:00',
    guestCount: 150,
    packageId: 'PKG-HTEA-STD',
    theme: 'Minimal Corporate Elegance, White Linen, Glass Serveware',
    status: BookingStatus.Confirmed,
    checklist: {
      foodPrepared: true,
      packingDone: true,
      equipmentLoaded: true,
      staffAssigned: true,
      vehicleAssigned: true,
      venueReached: true,
      serviceStarted: true,
      serviceCompleted: false
    }
  },
  {
    no: 'EVNT-2026-003',
    date: '2026-05-10',
    name: 'Verma 25th Wedding Anniversary',
    eventType: EventType.Anniversary,
    customerId: 'CUST-102',
    customerName: 'Dr. Ramesh Nair',
    venue: 'The Westin Jewel Ballroom',
    eventDate: '2026-05-20',
    startTime: '19:30',
    endTime: '23:45',
    guestCount: 220,
    packageId: 'PKG-NVG-PREM',
    theme: 'Silver Glitter / Crystal Chandeliers Cascade theme',
    status: BookingStatus.Completed,
    checklist: {
      foodPrepared: true,
      packingDone: true,
      equipmentLoaded: true,
      staffAssigned: true,
      vehicleAssigned: true,
      venueReached: true,
      serviceStarted: true,
      serviceCompleted: true
    }
  }
];

export const INITIAL_RAW_MATERIALS: RawMaterial[] = [
  { code: 'RM001', name: 'Fresh Malai Paneer', category: RawMaterialCategory.Dairy, unit: 'kg', stockQty: 45, minStock: 20, reorderLevel: 30, avgCost: 350 },
  { code: 'RM002', name: 'Fresh Chicken Boneless Cut', category: RawMaterialCategory.Meat, unit: 'kg', stockQty: 60, minStock: 20, reorderLevel: 35, avgCost: 240 },
  { code: 'RM003', name: 'Whole Goat Mutton', category: RawMaterialCategory.Meat, unit: 'kg', stockQty: 15, minStock: 10, reorderLevel: 15, avgCost: 680 },
  { code: 'RM004', name: 'Premium Basmati Rice XL', category: RawMaterialCategory.Rice, unit: 'kg', stockQty: 180, minStock: 50, reorderLevel: 80, avgCost: 130 },
  { code: 'RM005', name: 'Amul Table Butter', category: RawMaterialCategory.Dairy, unit: 'kg', stockQty: 32, minStock: 10, reorderLevel: 15, avgCost: 488 },
  { code: 'RM006', name: 'Amul Fresh Cream Litre', category: RawMaterialCategory.Dairy, unit: 'litres', stockQty: 24, minStock: 8, reorderLevel: 12, avgCost: 180 },
  { code: 'RM007', name: 'Fresh Mint Leaves', category: RawMaterialCategory.Vegetables, unit: 'kg', stockQty: 1.2, minStock: 2.0, reorderLevel: 3.0, avgCost: 80 },
  { code: 'RM008', name: 'Lemons', category: RawMaterialCategory.Vegetables, unit: 'pcs', stockQty: 250, minStock: 100, reorderLevel: 150, avgCost: 1.5 },
  { code: 'RM009', name: 'Tomato Paste Cans', category: RawMaterialCategory.Vegetables, unit: 'kg', stockQty: 18, minStock: 5, reorderLevel: 10, avgCost: 80 },
  { code: 'RM010', name: 'Cow Ghee Pure', category: RawMaterialCategory.Dairy, unit: 'kg', stockQty: 28, minStock: 5, reorderLevel: 10, avgCost: 700 },
  { code: 'RM011', name: 'Frying Onions Big', category: RawMaterialCategory.Vegetables, unit: 'kg', stockQty: 95, minStock: 30, reorderLevel: 45, avgCost: 30 },
  { code: 'RM012', name: 'Cardamom Whole Spices Bouquet', category: RawMaterialCategory.Spices, unit: 'kg', stockQty: 4.5, minStock: 1.5, reorderLevel: 2.5, avgCost: 900 }
];

export const INITIAL_STOCK_ENTRIES: StockEntry[] = [
  { id: 'STK-001', date: '2026-06-15', itemCode: 'RM001', itemName: 'Fresh Malai Paneer', type: 'Inward (Stock Entry)', qty: 30, unit: 'kg', refNo: 'PO-2026-044', remarks: 'Received from Gowardhan Diary direct' },
  { id: 'STK-002', date: '2026-06-15', itemCode: 'RM007', itemName: 'Fresh Mint Leaves', type: 'Outward (Stock Issue)', qty: 3.5, unit: 'kg', refNo: 'EVNT-2026-002', remarks: 'Issued to kitchen for mint mojito prep' },
  { id: 'STK-003', date: '2026-06-16', itemCode: 'RM004', itemName: 'Premium Basmati Rice XL', type: 'Physical Verification', qty: -5, unit: 'kg', refNo: 'PHYS-2026-01', remarks: 'Correction of spill wastage found in dry store' }
];

export const INITIAL_VENDORS: Vendor[] = [
  { id: 'VND-001', name: 'Gowardhan Dairy Premium', contactPerson: 'Suresh Patil', mobile: '9223344550', gstNumber: '27AABCG1192M1ZO', address: 'Plot 31, MIDC Baramati', creditLimit: 200000, outstanding: 45000 },
  { id: 'VND-002', name: 'Metro Cash & Carry Wholesale', contactPerson: 'Divyesh Kumar', mobile: '9445566770', address: 'Highstreet Mall, Baner', creditLimit: 500000, outstanding: 135000 },
  { id: 'VND-003', name: 'Kisan Fresh Farm Mandi', contactPerson: 'Babu Sabjiwala', mobile: '9112233990', address: 'Market Yard Gate No. 4, Pune', creditLimit: 50000, outstanding: 2000 }
];

export const INITIAL_EQUIPMENT: Equipment[] = [
  { code: 'EQ01', name: 'Heavy Gas Burners Triple', category: EquipmentCategory.CookingEquipment, quantity: 15, allocatedQty: 4, purchaseDate: '2024-03-12', location: 'Section A Cage 1', condition: 'Good', cost: 12000 },
  { code: 'EQ02', name: 'Exotic Chafing Dish Set Silver-Gold Accent', category: EquipmentCategory.ChafingDishes, quantity: 45, allocatedQty: 12, purchaseDate: '2025-01-10', location: 'Section B Shelf 4', condition: 'Good', cost: 4500 },
  { code: 'EQ03', name: 'Foldable Round Dinner Tables 6ft', category: EquipmentCategory.Tables, quantity: 60, allocatedQty: 25, purchaseDate: '2023-08-15', location: 'Warehouse Back Row', condition: 'Fair', cost: 3200 },
  { code: 'EQ04', name: 'Premium Banquet Chairs Gold Cushion', category: EquipmentCategory.Chairs, quantity: 500, allocatedQty: 200, purchaseDate: '2024-11-20', location: 'Warehouse Row 1-4', condition: 'Good', cost: 850 },
  { code: 'EQ05', name: 'Fine Porcelain Plates Crown Trim', category: EquipmentCategory.Crockery, quantity: 800, allocatedQty: 300, purchaseDate: '2025-09-02', location: 'Box 41-60 Stacked', condition: 'Good', cost: 140 },
  { code: 'EQ06', name: 'German Silver Spoon and Fork set', category: EquipmentCategory.Cutlery, quantity: 1200, allocatedQty: 400, purchaseDate: '2025-09-02', location: 'Cabinet C2 Drawers', condition: 'Good', cost: 65 }
];

export const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'EMP-001', name: 'Chef Suresh Mahapatra', designation: StaffDesignation.Chef, mobile: '9211311411', address: 'Warje, Pune', joiningDate: '2022-04-10', salary: 45000, perEventPayment: 2500, status: 'Active' },
  { id: 'EMP-002', name: 'Chef Amol Phalke', designation: StaffDesignation.AssistantChef, mobile: '9311311411', address: 'Kothrud, Pune', joiningDate: '2023-11-01', salary: 30000, perEventPayment: 1500, status: 'Active' },
  { id: 'EMP-003', name: 'Raj Kumar', designation: StaffDesignation.Waiter, mobile: '9411311411', address: 'Hadapsar, Pune', joiningDate: '2024-05-15', salary: 15000, perEventPayment: 800, status: 'Active' },
  { id: 'EMP-004', name: 'Satish Yadav', designation: StaffDesignation.Supervisor, mobile: '9511311411', address: 'Swargate, Pune', joiningDate: '2023-02-28', salary: 28000, perEventPayment: 1800, status: 'Active' },
  { id: 'EMP-005', name: 'Shyam Shinde', designation: StaffDesignation.Driver, mobile: '9611311411', address: 'Wagholi, Pune', joiningDate: '2024-01-10', salary: 18000, perEventPayment: 1000, status: 'Active' }
];

export const INITIAL_VEHICLES: Vehicle[] = [
  { vehicleNumber: 'MH-12-QE-4592', vehicleType: 'Mahindra Bolero Pickup 1.5T', capacity: '1.5 Tons', driverName: 'Shyam Shinde', insuranceDetails: 'HDFC Ergo - Valid till Dec 2026', status: 'Dispatched', fuelLevel: 65, currentEventNo: 'EVNT-2026-002' },
  { vehicleNumber: 'MH-14-TY-8833', vehicleType: 'Tata Ace Chhota Hathi', capacity: '750 kg', driverName: 'Sanjay Gavhale', insuranceDetails: 'ICICI Lombard - Valid till Oct 2026', status: 'Available', fuelLevel: 42 },
  { vehicleNumber: 'MH-12-PP-2010', vehicleType: 'Tempo Traveller Cargo Deluxe', capacity: '3.0 Tons', driverName: 'Suresh Patil', insuranceDetails: 'Kotak Res - Valid till Mar 2027', status: 'Maintenance', fuelLevel: 10 }
];

export const INITIAL_QUOTATIONS: Quotation[] = [
  {
    no: 'QUO-2026-01',
    date: '2026-06-11',
    customerId: 'CUST-103',
    customerName: 'Vibrant Events Group',
    eventType: 'Wedding',
    venue: 'Royal Orchid Lawns, Kalyani Nagar',
    guestCount: 450,
    packageCode: 'PKG-VEG-STD',
    packageName: 'Royal Silver Vegetarian',
    basePrice: 337500, // 450 * 750
    additionalServices: [
      { desc: 'Live Pizza and Tandoor Setup Charge', cost: 15000 },
      { desc: 'Round table cloth & Special Cushion overlay upgrade', cost: 18000 }
    ],
    taxesPercent: 18,
    taxAmount: 66690, // 18% of (337500 + 33000) -> 370500
    totalAmount: 437190,
    status: 'Sent'
  },
  {
    no: 'QUO-2026-02',
    date: '2026-06-14',
    customerId: 'CUST-101',
    customerName: 'Reliance Digital',
    eventType: 'Corporate Event',
    venue: 'Cognizant Phase 3 Cafeteria',
    guestCount: 200,
    packageCode: 'PKG-HTEA-STD',
    packageName: 'High Tea Delight',
    basePrice: 70000,
    additionalServices: [
      { desc: 'VVIP Premium waiter crew allocation', cost: 8000 },
      { desc: 'Transportation to Corporate Tower', cost: 3500 }
    ],
    taxesPercent: 18,
    taxAmount: 14670,
    totalAmount: 96170,
    status: 'Approved'
  }
];

export const INITIAL_INVOICES: EventInvoice[] = [
  {
    invoiceNo: 'INV-2026-001',
    date: '2026-05-20',
    bookingNo: 'EVNT-2026-003',
    customerName: 'Dr. Ramesh Nair',
    baseGuests: 200,
    actualGuests: 220, // 20 extra guests recorded at venue!
    ratePerPlate: 1200,
    extraGuestsCharge: 24000, // 20 * 1200
    additionalCharges: [
      { type: 'Transportation', notes: 'Extra mini-truck dispatched for dry ice desserts setup', amt: 4000 },
      { type: 'Generator', notes: 'Continuous power backup 12 hours run fuel cost', amt: 12500 },
      { type: 'Additional Menu', notes: 'Added chocolate fountain counter last minute', amt: 15000 }
    ],
    discount: 10000,
    taxAmount: 51210, // 18% on (200*1200 + 24000 + 31500 - 10000)
    totalBill: 336710,
    paidAmount: 336710,
    dueAmount: 0
  }
];

export const INITIAL_VOUCHERS: GeneralVoucher[] = [
  { id: 'VCH-001', type: 'Receipt', date: '2026-06-15', accountGroup: 'Direct Income', fromAccount: 'Grover Advance Account', toAccount: 'HDFC Corporate Bank A/c', debitAmount: 50000, creditAmount: 50000, narration: 'Advance received for Grover Wedding Reception EVNT-2026-001' },
  { id: 'VCH-002', type: 'Payment', date: '2026-06-15', accountGroup: 'Direct Expense', fromAccount: 'Kitchen Fuel Expenses', toAccount: 'Cash In Hand', debitAmount: 3500, creditAmount: 3500, narration: 'Purchased commercial LPG cylinder for tandoor testing' },
  { id: 'VCH-003', type: 'Contra', date: '2026-06-16', accountGroup: 'Liquid Cache', fromAccount: 'HDFC Corporate Bank A/c', toAccount: 'Cash In Hand', debitAmount: 20000, creditAmount: 20000, narration: 'Cash withdrawn for out of pocket venue helper payments' }
];

export const INITIAL_FEEDBACK: FeedbackLog[] = [
  {
    id: 'FDB-001',
    eventNo: 'EVNT-2026-003',
    customerName: 'Dr. Ramesh Nair',
    rating: 5,
    foodQuality: 5,
    serviceQuality: 5,
    staffBehavior: 4,
    overallSatisfaction: 5,
    notes: 'The chocolate fountain and live dum biryani was a spectacular hit. Highly recommend their royal cutlery collection!',
    registeredDate: '2026-05-21'
  }
];

export const INITIAL_AUDIT_LOGS: AuditTrailLog[] = [
  { id: 'AUD-001', timestamp: '2026-06-17 09:30:12', user: 'Admin (Master)', action: 'Invoice Generated', details: 'Generated invoice INV-2026-001 for Dr. Ramesh Nair' },
  { id: 'AUD-002', timestamp: '2026-06-17 10:15:45', user: 'Chef Suresh', action: 'Work Order Updated', details: 'Set Work Order cooking status to "Prepping" for EVNT-2026-001' },
  { id: 'AUD-003', timestamp: '2026-06-17 11:00:00', user: 'Admin (Master)', action: 'Purchased stock', details: 'Added 30kg Fresh Malai Paneer to stock register from Gowardhan Dairy' }
];

export interface CustomTheme {
  primaryColor: string;
  backgroundColor: string;
  cardColor: string;
}
