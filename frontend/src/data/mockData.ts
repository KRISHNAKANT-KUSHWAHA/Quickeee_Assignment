import { Address, Coupon, Product } from '../types/store';

export const PRODUCTS: Product[] = [
  {
    id: 'sneaker-01',
    brand: 'KICKLAB',
    name: 'AeroStride Runner 01',
    category: 'Runners',
    price: 2499,
    mrp: 3999,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
  },
  {
    id: 'sneaker-02',
    brand: 'URBANSOLE',
    name: 'Metro Court Low',
    category: 'Court',
    price: 1899,
    mrp: 2999,
    image:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 6', 'UK 7', 'UK 8', 'UK 9'],
  },
  {
    id: 'sneaker-03',
    brand: 'APEXGEAR',
    name: 'RidgeTrail GTX',
    category: 'Trail',
    price: 3499,
    mrp: 4999,
    image:
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
  },
  {
    id: 'sneaker-04',
    brand: 'KICKLAB',
    name: 'Skyline High-Top',
    category: 'High-Tops',
    price: 2999,
    mrp: 4499,
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
  },
  {
    id: 'sneaker-05',
    brand: 'VOLTRUN',
    name: 'Pulse Knit Racer',
    category: 'Runners',
    price: 1599,
    mrp: 2799,
    image:
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 6', 'UK 7', 'UK 8', 'UK 9'],
  },
  {
    id: 'sneaker-06',
    brand: 'URBANSOLE',
    name: 'Canvas Classic 84',
    category: 'Court',
    price: 899,
    mrp: 1499,
    image:
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
  },
  {
    id: 'sneaker-07',
    brand: 'APEXGEAR',
    name: 'TerraGrip All-Weather',
    category: 'Trail',
    price: 4199,
    mrp: 5999,
    image:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 8', 'UK 9', 'UK 10', 'UK 11'],
  },
  {
    id: 'sneaker-08',
    brand: 'KICKLAB',
    name: 'Dunk Street Edition',
    category: 'High-Tops',
    price: 3299,
    mrp: 4999,
    image:
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
  },
  {
    id: 'sneaker-09',
    brand: 'VOLTRUN',
    name: 'Velocity Carbon Pro',
    category: 'Runners',
    price: 5499,
    mrp: 7999,
    image:
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
  },
  {
    id: 'sneaker-10',
    brand: 'URBANSOLE',
    name: 'CourtSide Suede',
    category: 'Court',
    price: 2199,
    mrp: 3199,
    image:
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 6', 'UK 7', 'UK 8', 'UK 9'],
  },
  {
    id: 'sneaker-11',
    brand: 'APEXGEAR',
    name: 'Summit Mid Boot',
    category: 'Trail',
    price: 3899,
    mrp: 5499,
    image:
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
  },
  {
    id: 'sneaker-12',
    brand: 'KICKLAB',
    name: 'Retro 90s High',
    category: 'High-Tops',
    price: 2799,
    mrp: 4299,
    image:
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=700&q=80',
    variants: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
  },
];

export const COUPONS: Coupon[] = [
  {
    code: 'KICK200',
    title: 'Flat ₹200 Off',
    description: 'Save ₹200 on orders of ₹1,499 or more.',
    type: 'flat',
    value: 200,
    minOrder: 1499,
    expiry: '31 Dec 2026',
  },
  {
    code: 'FAST15',
    title: '15% Off up to ₹300',
    description: 'Get 15% instant discount up to ₹300 on orders above ₹1,999.',
    type: 'percent',
    value: 15,
    maxDiscount: 300,
    minOrder: 1999,
    expiry: '31 Dec 2026',
  },
  {
    code: 'WELCOME100',
    title: 'Flat ₹100 Off',
    description: 'Starter deal on orders of ₹799 or more.',
    type: 'flat',
    value: 100,
    minOrder: 799,
    expiry: '15 Jan 2027',
  },
  {
    code: 'PRO20',
    title: '20% Off up to ₹600',
    description: 'Big-cart savings on orders of ₹3,999 or more.',
    type: 'percent',
    value: 20,
    maxDiscount: 600,
    minOrder: 3999,
    expiry: '31 Jan 2027',
  },
  {
    code: 'MEGA500',
    title: 'Flat ₹500 Off',
    description: 'Unlock ₹500 off on orders of ₹4,999 or more.',
    type: 'flat',
    value: 500,
    minOrder: 4999,
    expiry: '28 Feb 2027',
  },
];

export const INITIAL_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    name: 'Aarav Sharma',
    phone: '9876543210',
    line1: '42 Indiranagar 12th Main, HAL 2nd Stage',
    city: 'Bengaluru',
    pincode: '560038',
  },
  {
    id: 'addr-2',
    label: 'Office',
    name: 'Aarav Sharma',
    phone: '9876543210',
    line1: 'Tower B, 5th Floor, Cyber Hub',
    city: 'Gurugram',
    pincode: '122002',
  },
];
