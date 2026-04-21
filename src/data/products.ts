export interface Product {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  image: string;
  badge?: string;
}

export const categories = [
  "All",
  "LED Panels",
  "Downlights",
  "Bulbs & Tubes",
  "Decorative & Architectural",
  "Commercial",
  "Outdoor & Landscape",
  "Industrial & High Bay",
  "Flood & Street Lights",
  "Track & Spot Lights",
  "Wires & Cables",
  "Fans",
];

export const products: Product[] = [
  {
    id: "led-panel-1",
    name: "LED Panel Light – 600x600mm",
    category: "LED Panels",
    shortDescription: "Ultra-slim, energy-efficient LED panel for offices and commercial spaces.",
    description:
      "The 600x600mm LED Panel Light offers a sleek, modern design with uniform light distribution, making it the perfect choice for offices, hospitals, retail stores, and educational institutions. Its ultra-slim profile integrates seamlessly into standard false ceilings while delivering bright, flicker-free illumination that reduces eye strain.",
    features: [
      "Ultra-slim profile (≤10mm)",
      "Uniform glare-free light distribution",
      "Flicker-free technology",
      "High efficiency: up to 100 lm/W",
      "Long lifespan: 50,000+ hours",
      "Available in 3000K, 4000K, 6500K",
    ],
    specifications: {
      Power: "40W / 48W",
      Voltage: "220-240V AC",
      "Color Temperature": "3000K | 4000K | 6500K",
      CRI: ">80",
      Dimensions: "600 x 600 mm",
      Lifespan: "50,000 Hours",
      "IP Rating": "IP40",
    },
    image: "/images/led-panel.jpg",
    badge: "Best Seller",
  },
  {
    id: "led-downlight-1",
    name: "LED Downlight – Recessed",
    category: "Downlights",
    shortDescription: "Premium recessed downlight for elegant residential and commercial interiors.",
    description:
      "Our recessed LED Downlights are engineered for high-performance lighting in homes, hotels, offices, and retail environments. Featuring a sleek, minimal design that blends into any ceiling, these downlights deliver smooth, warm-to-cool illumination with exceptional energy savings.",
    features: [
      "360° adjustable gimbal design",
      "Die-cast aluminum heat sink",
      "Anti-glare deep recessed optic",
      "Replaceable LED module",
      "Compatible with dimmers",
      "Quick-fit spring clips for easy installation",
    ],
    specifications: {
      Power: "7W / 10W / 15W / 20W",
      Voltage: "220-240V AC",
      "Color Temperature": "3000K | 4000K | 6500K",
      CRI: ">83",
      "Cut-out Diameter": "75mm | 90mm | 110mm",
      Lifespan: "40,000 Hours",
      "IP Rating": "IP44",
    },
    image: "/images/led-downlight.jpg",
    badge: "Popular",
  },
  {
    id: "highbay-1",
    name: "LED High Bay Light – Industrial",
    category: "Industrial & High Bay",
    shortDescription: "Powerful high bay lighting solution for warehouses and industrial facilities.",
    description:
      "Surya's Industrial LED High Bay Lights are designed for large indoor spaces with high ceilings such as warehouses, factories, gymnasiums, and logistics centers. Delivering extreme brightness with minimal power consumption, these fixtures replace traditional metal halide and fluorescent high bays with superior performance and dramatically lower energy bills.",
    features: [
      "High luminous efficacy up to 150 lm/W",
      "360° wide-angle beam spread option",
      "Heavy-duty die-cast aluminum housing",
      "Built-in surge protection (4KV)",
      "Works in extreme temperatures (-30°C to +55°C)",
      "Plug-and-play installation",
    ],
    specifications: {
      Power: "100W / 150W / 200W / 240W",
      Voltage: "100-277V AC",
      "Color Temperature": "4000K | 5000K | 6500K",
      CRI: ">80",
      "Beam Angle": "60° / 90° / 120°",
      Lifespan: "60,000 Hours",
      "IP Rating": "IP65",
    },
    image: "/images/industrial-highbay.jpg",
    badge: "Heavy Duty",
  },
  {
    id: "street-light-1",
    name: "LED Street & Flood Light",
    category: "Flood & Street Lights",
    shortDescription: "Robust outdoor LED street lights for roads, parking lots, and public areas.",
    description:
      "Our LED Street and Flood Lights are built for demanding outdoor environments, delivering powerful illumination for roads, highways, parking areas, sports grounds, and building facades. With weather-resistant construction and advanced thermal management, these fixtures provide reliable, long-lasting performance with minimal maintenance.",
    features: [
      "Die-cast aluminum housing with tempered glass",
      "Asymmetric road beam optics",
      "Integrated surge protection (10KV)",
      "Anti-corrosion powder coating",
      "Photocell / timer compatible",
      "Wide operating temperature range",
    ],
    specifications: {
      Power: "30W / 60W / 80W / 100W / 150W / 200W",
      Voltage: "85-265V AC",
      "Color Temperature": "5000K | 6500K",
      CRI: ">70",
      "Beam Angle": "120° x 60° (Asymmetric)",
      Lifespan: "50,000 Hours",
      "IP Rating": "IP66",
    },
    image: "/images/street-light.jpg",
    badge: "Outdoor Grade",
  },
  {
    id: "decorative-1",
    name: "Decorative & Architectural Lighting",
    category: "Decorative & Architectural",
    shortDescription: "Elegant decorative lights to enhance ambiance in homes, hotels, and restaurants.",
    description:
      "Transform any space into an experience with our exquisite range of Decorative and Architectural Lighting. From statement chandeliers and pendant lights to LED strips and cove lighting, our decorative range is designed to complement modern, contemporary, and classic interiors alike. Available in a variety of finishes, styles, and color temperatures to suit every design vision.",
    features: [
      "Extensive range of styles and finishes",
      "RGB and tunable white options available",
      "Compatible with smart home systems",
      "Premium materials: brass, chrome, matte black",
      "Dimmable options for ambiance control",
      "Custom configurations available",
    ],
    specifications: {
      Power: "Varies by model",
      Voltage: "220-240V AC",
      "Color Temperature": "2700K | 3000K | Tunable White",
      CRI: ">90",
      Finish: "Chrome | Brass | Matte Black | White",
      Lifespan: "40,000+ Hours",
      "IP Rating": "IP20 / IP44",
    },
    image: "/images/decorative-light.jpg",
    badge: "Premium",
  },
  {
    id: "track-light-1",
    name: "LED Track & Spot Lights",
    category: "Track & Spot Lights",
    shortDescription: "Versatile track lights ideal for retail stores, galleries, and accent lighting.",
    description:
      "Our LED Track and Spot Lights offer unmatched flexibility for accent, task, and general illumination in retail stores, art galleries, showrooms, and residential settings. Easily adjustable and repositionable along the track rail, these spotlights allow you to highlight specific areas or merchandise with precision and style.",
    features: [
      "360° horizontal rotation, 90° tilt adjustment",
      "Single, 2-circuit, and 3-circuit track compatible",
      "High CRI for accurate color rendering",
      "Interchangeable lenses for beam control",
      "Dimmable via TRIAC/DALI",
      "Available in black, white, and gold finishes",
    ],
    specifications: {
      Power: "10W / 15W / 20W / 30W",
      Voltage: "220-240V AC",
      "Color Temperature": "3000K | 4000K | 6500K",
      CRI: ">90",
      "Beam Angle": "15° / 24° / 36° / 60°",
      Lifespan: "45,000 Hours",
      "IP Rating": "IP20",
    },
    image: "/images/track-light.jpg",
  },
  {
    id: "outdoor-landscape-1",
    name: "Outdoor & Landscape Lighting",
    category: "Outdoor & Landscape",
    shortDescription: "Weather-proof landscape lights for gardens, pathways, and architectural facades.",
    description:
      "Create stunning outdoor environments with our comprehensive Outdoor and Landscape Lighting range. Whether you need to illuminate a garden pathway, accentuate building architecture, or enhance outdoor recreational spaces, our IP-rated landscape lights deliver beautiful, reliable lighting that withstands the harshest weather conditions.",
    features: [
      "Full weatherproof construction (IP65-IP67)",
      "Stainless steel and powder-coated options",
      "Solar-powered variants available",
      "Spike, surface, and in-ground mounting",
      "Motion sensor integrated options",
      "UV-stabilized housing materials",
    ],
    specifications: {
      Power: "3W / 5W / 10W / 20W",
      Voltage: "12V DC / 220V AC",
      "Color Temperature": "2700K | 3000K | 4000K",
      CRI: ">80",
      "Mounting Type": "Spike / Surface / In-ground",
      Lifespan: "50,000 Hours",
      "IP Rating": "IP65 / IP67",
    },
    image: "/images/outdoor-landscape.jpg",
  },
  {
    id: "commercial-1",
    name: "Commercial Lighting Solutions",
    category: "Commercial",
    shortDescription: "Complete commercial lighting packages for offices, hospitals, and retail.",
    description:
      "Surya Lighting AV & UV Technologies offers comprehensive Commercial Lighting Solutions tailored for diverse business environments including corporate offices, hospitals, shopping malls, educational institutions, and hospitality venues. Our commercial range prioritizes energy efficiency, visual comfort, and long-term cost savings with minimal maintenance requirements.",
    features: [
      "Customized lighting design and consultation",
      "DALI and smart controls compatible",
      "Emergency lighting provisions",
      "Uniform illuminance across large areas",
      "Low glare for comfortable work environments",
      "5-year warranty on select products",
    ],
    specifications: {
      Power: "Various (Project-based)",
      Voltage: "220-240V AC / 3-phase",
      "Color Temperature": "4000K | 6500K (standard)",
      CRI: ">80",
      "Control System": "DALI | Zigbee | Manual",
      Lifespan: "50,000+ Hours",
      "IP Rating": "IP40 to IP65",
    },
    image: "/images/led-panel.jpg",
    badge: "Project Ready",
  },
];

export const brands = {
  Lighting: [
    "Philips",
    "Havells",
    "Bajaj",
    "Crompton",
    "Wipro",
    "Surya",
    "Panasonic",
    "Osram",
    "Ledvance",
    "Halonix",
    "Ecolink",
    "Opple",
  ],
  "Wires & Cables": ["Polycab", "Havells"],
  Fans: ["Usha", "Crompton", "Bajaj", "Havells"],
};
