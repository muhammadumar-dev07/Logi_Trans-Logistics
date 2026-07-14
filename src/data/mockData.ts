import { Service, FleetVehicle, ShipmentDetails, Testimonial, FAQItem } from '../types';

import heroImage from '../assets/images/hero_logistics_bg_1783191717872.jpg';
import semiTruck from '../assets/images/fleet_semi_truck_1783191734453.jpg';
import deliveryVan from '../assets/images/fleet_delivery_van_1783191754974.jpg';
import reeferTruck from '../assets/images/fleet_reefer_truck_1783191778195.jpg';

export const HERO_IMAGE_URL = heroImage;

export const SERVICES: Service[] = [
  {
    id: 'freight-transport',
    title: 'Freight Transport',
    description: 'Reliable overland heavy-freight shipping tailored for large bulk cargo, national and regional transit.',
    iconName: 'Truck',
    longDescription: 'Our Freight Transport service is the backbone of regional supply chains. We operate a massive fleet of modern semi-trailer trucks configured for high volume and weight, handling dry van, flatbed, and heavy haulage loads securely over thousands of miles with real-time route optimization.',
    features: [
      'Full Truckload (FTL) and Less-than-Truckload (LTL) shipping',
      'Advanced GPS route mapping and high efficiency dispatch',
      'Fully insured transport with custom liability plans',
      'Cross-docking and intermodal integration options'
    ]
  },
  {
    id: 'cargo-delivery',
    title: 'Cargo Delivery',
    description: 'Secure, localized shipping of medium and small freight bundles with pinpoint urban distribution.',
    iconName: 'Package',
    longDescription: 'For medium-scale commercial distributions, our Cargo Delivery service integrates high frequency courier hubs to guarantee prompt deliveries to retail outlets, warehouses, and industrial parks. Perfect for distributors requiring frequent small-batch restocking.',
    features: [
      'Optimized multi-stop distribution paths',
      'E-commerce fulfillment partnerships and logistics integration',
      'Scheduled recurring cargo routes for commercial retailers',
      'POD (Proof of Delivery) digital signatures and photo confirmation'
    ]
  },
  {
    id: 'warehouse-services',
    title: 'Warehouse Services',
    description: 'Fully secure, climate-monitored warehouse storage equipped with robust inventory management.',
    iconName: 'Warehouse',
    longDescription: 'Keep your products safe in our strategic warehousing centers. We offer short and long-term storage configurations utilizing smart picking systems, comprehensive climate control systems, continuous security surveillance, and full integration with standard ERP services.',
    features: [
      'Flexible temperature and moisture controlled zones',
      'Automated inventory logging and smart pallet storage',
      '24/7 guarded CCTV security and fire-suppression systems',
      'Order fulfillment, kitting, and custom labeling services'
    ]
  },
  {
    id: 'fleet-rental',
    title: 'Fleet Rental',
    description: 'Direct, flexible lease options for industrial trucks and commercial sprinter vans for your own staff.',
    iconName: 'Key',
    longDescription: 'Need extra transit power during peak seasonal demands? Our Fleet Rental provides access to immaculate, certified transport trucks, trailers, and cargo vans with flexible lease contracts. Minimize overhead by renting exactly what you need, when you need it.',
    features: [
      'Comprehensive maintenance and road assistance coverage',
      'Flexible contracts from single-day to multi-month terms',
      'Fully compliant fleet meeting all transit safety standards',
      'Optional integration with LogiTrans dispatch networks'
    ]
  },
  {
    id: 'international-shipping',
    title: 'International Shipping',
    description: 'Comprehensive global cargo services managing maritime, air, customs clearing, and delivery.',
    iconName: 'Globe',
    longDescription: 'Seamlessly cross boundaries with our complete global logistics. We handle complex customs declarations, documentation, seaport routing, and air freight logistics to ensure your international shipments clear regulatory hurdles and reach their foreign destinations safely.',
    features: [
      'Experienced licensed customs brokers on staff',
      'Door-to-door global multi-modal transit coordination',
      'Ocean container shipping (FCL/LCL) and expedited air cargo',
      'Detailed international compliance audit reporting'
    ]
  },
  {
    id: 'express-delivery',
    title: 'Express Delivery',
    description: 'Time-sensitive overnight and same-day express courier dispatch for critical supply chains.',
    iconName: 'Zap',
    longDescription: 'When time is your highest priority, our Express Delivery channels expedite your packages with absolute urgency. Ideal for medical components, critical manufacturing parts, legal papers, and high-value priority consumer inventory.',
    features: [
      'Same-day city-wide and regional express delivery windows',
      'Overnight domestic priority parcel shipping',
      'Dedicated emergency hot-shot courier vehicles',
      'Active live-tracking updates with SMS/Email notifications'
    ]
  }
];

export const FLEET: FleetVehicle[] = [
  {
    id: 'v1',
    name: 'LogiTrans Heavy Duty Titan',
    type: 'Semi-Trailer Truck',
    capacity: '24 Tons',
    availability: 'Available',
    description: 'Our flagship heavy-duty semi-trailer designed for long-haul national freight transportation and bulk industrial shipping.',
    imageUrl: semiTruck,
    specs: {
      payload: '24,000 kg',
      range: '1,200 km',
      engine: '520 HP Turbo Diesel'
    }
  },
  {
    id: 'v2',
    name: 'LogiTrans Urban Sprinter',
    type: 'Cargo Sprinter Van',
    capacity: '2.5 Tons',
    availability: 'Available',
    description: 'Nimble and highly efficient cargo sprinter van optimized for final-mile city delivery, retail distribution, and urgent local shipments.',
    imageUrl: deliveryVan,
    specs: {
      payload: '2,500 kg',
      range: '450 km',
      engine: '190 HP Twin-Turbo Diesel'
    }
  },
  {
    id: 'v3',
    name: 'LogiTrans Polaris Reefer',
    type: 'Refrigerated Carrier',
    capacity: '15 Tons',
    availability: 'In Transit',
    description: 'Advanced temperature-controlled vehicle ideal for food supply chains, pharmaceuticals, chemicals, and other highly sensitive cold-chain cargo.',
    imageUrl: reeferTruck,
    specs: {
      payload: '15,000 kg',
      range: '850 km',
      engine: '380 HP Thermostatic Unit'
    }
  }
];

export const MOCK_SHIPMENTS: Record<string, ShipmentDetails> = {
  'LT-78923-US': {
    id: 'LT-78923-US',
    status: 'In Transit',
    location: 'Denver, CO Transit Hub',
    driver: 'Marcus Vance',
    vehicle: 'Semi-Trailer Titan #v1',
    estimatedDelivery: 'July 6, 2026 - 4:00 PM',
    sender: 'Global Tech Components Ltd.',
    receiver: 'Apex Systems Integration LLC',
    pickupAddress: '102 Industrial Blvd, San Jose, CA 95112',
    deliveryAddress: '556 Commerce Way, Chicago, IL 60611',
    packageType: 'Electronic Assembly Pallets',
    weight: '3,200 kg',
    timeline: [
      {
        status: 'Arrived at Transit Facility',
        location: 'Denver, CO Transit Hub',
        timestamp: 'July 4, 2026 - 10:15 AM',
        description: 'Shipment container offloaded for scheduled safety inspect and driver changeover.'
      },
      {
        status: 'In Transit',
        location: 'Utah Regional Highway',
        timestamp: 'July 3, 2026 - 9:45 PM',
        description: 'En route. Truck operating on schedule with climate systems fully stable.'
      },
      {
        status: 'Departed Facility',
        location: 'San Jose, CA Departure Hub',
        timestamp: 'July 3, 2026 - 08:30 AM',
        description: 'Manifest locked. Truck cleared security checkpoints and departed origin hub.'
      },
      {
        status: 'Shipment Picked Up',
        location: 'San Jose, CA Facility',
        timestamp: 'July 2, 2026 - 02:15 PM',
        description: 'Pallets loaded securely, verified weights, and certified hazard-free classification.'
      }
    ]
  },
  'LT-45612-EU': {
    id: 'LT-45612-EU',
    status: 'Delivered',
    location: 'Munich, Germany',
    driver: 'Dieter Weber',
    vehicle: 'Refrigerated Carrier #v3',
    estimatedDelivery: 'July 3, 2026 - Completed',
    sender: 'Sartorius Bio-Chemicals Group',
    receiver: 'Klinikum München Grosshadern',
    pickupAddress: '44 Rue de la Gare, Lyon, France',
    deliveryAddress: 'Marchioninistraße 15, 81377 München, Germany',
    packageType: 'Temperature-Controlled Bio-Pharma',
    weight: '450 kg',
    timeline: [
      {
        status: 'Delivered',
        location: 'Munich Receiving Dock',
        timestamp: 'July 3, 2026 - 11:30 AM',
        description: 'Delivered successfully. Sign-off received from Clinic Dr. Reinhardt. Temperature log locked at 4.2°C.'
      },
      {
        status: 'Out for Delivery',
        location: 'Munich West Hub',
        timestamp: 'July 3, 2026 - 08:15 AM',
        description: 'Shipment loaded into final-mile refrigerated courier, temperature setpoint confirmed.'
      },
      {
        status: 'In Transit',
        location: 'Stuttgart Interchange',
        timestamp: 'July 2, 2026 - 10:00 PM',
        description: 'Cross-border transit cleared with zero delays. Scheduled route proceeding.'
      },
      {
        status: 'Shipment Picked Up',
        location: 'Lyon Pharma Facility',
        timestamp: 'July 2, 2026 - 11:00 AM',
        description: 'Pharma parcels inspected and logged into thermo-active carrier container.'
      }
    ]
  },
  'LT-12345-EX': {
    id: 'LT-12345-EX',
    status: 'Out for Delivery',
    location: 'Seattle Downtown Sector',
    driver: 'Sarah Jenkins',
    vehicle: 'Urban Sprinter #v2',
    estimatedDelivery: 'July 4, 2026 - 2:30 PM (Today)',
    sender: 'Premium Goods Distributor',
    receiver: 'Elite Boutique Seattle',
    pickupAddress: '800 Warehouse Row, Portland, OR 97201',
    deliveryAddress: '1204 Pine St, Seattle, WA 98101',
    packageType: 'Priority Commercial Garments',
    weight: '120 kg',
    timeline: [
      {
        status: 'Out for Delivery',
        location: 'Seattle Central Hub',
        timestamp: 'July 4, 2026 - 08:45 AM',
        description: 'Van loaded and dispatching for downtown express rounds.'
      },
      {
        status: 'Arrived at Hub',
        location: 'Seattle Central Hub',
        timestamp: 'July 4, 2026 - 05:20 AM',
        description: 'Intercity trunk truck arrived. Cargo sorted to local delivery vehicle.'
      },
      {
        status: 'Departed Facility',
        location: 'Portland North Hub',
        timestamp: 'July 3, 2026 - 07:00 PM',
        description: 'Express freight consolidated and dispatched on northward night transit.'
      },
      {
        status: 'Shipment Picked Up',
        location: 'Portland Warehouse Retailer',
        timestamp: 'July 3, 2026 - 03:30 PM',
        description: 'Express shipment packed and checked in by regional express agent.'
      }
    ]
  }
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Robert H. Sterling',
    role: 'VP of Global Supply Chain',
    company: 'Sterling Auto Parts',
    feedback: 'LogiTrans completely overhauled our regional distribution system. Their heavy-duty trucks are incredibly reliable, and their tracking transparency means we never have to wonder where our components are.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Elena Rostova',
    role: 'Director of Logistics Operations',
    company: 'Verdant BioLabs',
    feedback: 'For temperature-critical cold chains, there is absolutely no one better. Their refrigerated carriers consistently deliver biological specimens on time and at perfect temperature, backed by complete compliance reports.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Gregory Vance',
    role: 'Operations Lead',
    company: 'Pinnacle E-Commerce',
    feedback: 'We rely heavily on their Express Cargo Delivery for our retail warehouse replenishment cycles. The customer service portal makes it extremely straightforward to book and manage same-day priority shipping.',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'How do I obtain a freight quote for commercial logistics?',
    answer: 'You can quickly request a shipment service by navigating to our "Book Shipment" page and filling out the details. Alternatively, for complex enterprise logistics, bulk shipping contracts, or unique multi-modal freight routes, please use the contact form to connect with our dedicated commercial accounts desk.'
  },
  {
    id: 'faq2',
    question: 'Do you offer international shipping and custom clearing services?',
    answer: 'Yes, we handle complete global shipping routes, encompassing sea container freight and expedited air shipments. Our logistics experts manage everything from port dispatch to customs declarations and clearing regulations, ensuring a seamless door-to-door transit.'
  },
  {
    id: 'faq3',
    question: 'How does your real-time shipment tracking system work?',
    answer: 'Every shipment booked through LogiTrans is fitted with a cellular-linked GPS tracker and active telematics. By typing your unique Tracking Number (for example, "LT-78923-US") on our Track Shipment page, you can see current statuses, locations, driver details, and complete historical milestones.'
  },
  {
    id: 'faq4',
    question: 'What measures are in place for cold-chain temperature-controlled shipments?',
    answer: 'Our Polaris Refrigerated vehicles are equipped with computerized thermostatic refrigeration systems that maintain set points from -25°C to +20°C. Temperature conditions are continuously monitored and logged electronically, with immediate telemetry alerts dispatched to our monitoring center if a deviation occurs.'
  },
  {
    id: 'faq5',
    question: 'Can I rent elements of your fleet for our internal company drivers?',
    answer: 'Yes! We offer flexible long-term and short-term fleet leasing options through our "Fleet Rental" service. All leased trucks and cargo vans undergo rigorous technical testing and safety certifications, allowing your personnel to operate reliable vehicles without upfront capital burdens.'
  }
];

export const COMPANY_STATS = [
  { value: '15+', label: 'Years in Operation' },
  { value: '250+', label: 'Modern Fleet Vehicles' },
  { value: '99.8%', label: 'On-Time Delivery Rate' },
  { value: '45k+', label: 'Shipments Completed Annually' },
  { value: '180+', label: 'Global Trade Destinations' }
];

export const TIMELINE_MILESTONES = [
  { year: '2011', title: 'Company Founded', description: 'LogiTrans was founded in Seattle, WA with a fleet of only 5 cargo vans serving local retailers.' },
  { year: '2015', title: 'National Expansion', description: 'Opened state-of-the-art transit hubs in Chicago and Denver, launching our heavy-duty freight division.' },
  { year: '2018', title: 'Cold-Chain Launch', description: 'Introduced high-tech telematics-driven refrigerated carriers to support pharmaceutical and food industries.' },
  { year: '2021', title: 'Global Multi-Modal', description: 'Integrated sea and air freight partnerships, enabling comprehensive door-to-door global shipping routes.' },
  { year: '2024', title: 'Zero-Emission Pilot', description: 'Initiated our green transition by deploying our first fleet of fully electric urban cargo vehicles.' },
  { year: '2026', title: 'Digital Logistics Portal', description: 'Laid the groundwork for fully automated cargo booking and tracking, ensuring absolute customer autonomy.' }
];

export const CORE_VALUES = [
  { title: 'Reliability Above All', description: 'We understand that your business relies on our promises. We design redundant transport paths and hire elite operators to ensure we deliver on schedule.' },
  { title: 'Absolute Safety', description: 'From strict adherence to weight regulations to premium driver training and clean safety records, we protect your cargo and the communities we drive through.' },
  { title: 'Innovative Technology', description: 'We embrace advanced GPS dispatch, digital chain of custody tracking, and climate telemetry to provide a modern, friction-free customer experience.' },
  { title: 'Environmental Stewardship', description: 'We actively optimize route patterns to eliminate empty miles and test electric sprinter vans to reduce our aggregate carbon footprint.' }
];

export const TEAM_MEMBERS = [
  { name: 'Marcus Sterling Jr.', role: 'Chief Executive Officer', bio: 'Over 20 years in international transit management. Formulated the LogiTrans expansion into multi-modal shipping.' },
  { name: 'Sarah Jenkins', role: 'VP of Transportation & Fleet', bio: 'Former freight dispatcher who now coordinates our nationwide fleet safety compliance and vehicle deployment.' },
  { name: 'Dr. Aris Vance', role: 'Head of Cold-Chain & Compliance', bio: 'Ph.D. in Industrial Logistics. Oversees biological and food transit protocol integrations across regional hubs.' },
  { name: 'Clara Oswald', role: 'Director of Customer Care', bio: 'Dedicated to ensuring seamless communication between commercial account partners and dispatch operations.' }
];
