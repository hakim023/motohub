import agvK6 from "../assets/img/Yamaha.webp";
export interface MotoAccessory {
  id: number;
  name: string;
  category: "Helmet" | "Gloves" | "Jacket" | "Boots" | "Parts" | "Other";
  brand: string;
  price: number; 
  image: string; 
  description: string;
  stock: number; 
}

export const motoAccessories: MotoAccessory[] = [
  { id: 1, name: "AGV K6 Helmet", category: "Helmet", brand: "AGV", price: 450, image:agvK6, description: "Lightweight and aerodynamic full-face helmet.", stock: 12 },
  { id: 2, name: "AGV Pista GP R Helmet", category: "Helmet", brand: "AGV", price: 1200, image: "/images/accessories/agv-pista.jpg", description: "Top racing helmet for professionals.", stock: 5 },
  { id: 3, name: "Shoei RF-1400 Helmet", category: "Helmet", brand: "Shoei", price: 550, image: "src/assets/img/Yamaha.webp", description: "Premium helmet with superior aerodynamics.", stock: 10 },
  { id: 4, name: "Bell Qualifier Helmet", category: "Helmet", brand: "Bell", price: 250, image: "https://wallpaper.forfun.com/fetch/09/09b943cff7484685cb2d981348bdd75f.jpeg", description: "Affordable full-face helmet for daily use.", stock: 20 },
  { id: 5, name: "Alpinestars GP Pro Gloves", category: "Gloves", brand: "Alpinestars", price: 120, image: "https://wallpapercat.com/w/full/1/8/f/4634-2560x1440-desktop-hd-motorcycle-wallpaper.jpg", description: "High-performance racing gloves with reinforced protection.", stock: 20 },
  { id: 6, name: "Dainese Carbon Gloves", category: "Gloves", brand: "Dainese", price: 150, image: "/images/accessories/dainese-gloves.jpg", description: "Carbon fiber knuckle protection.", stock: 15 },
  { id: 7, name: "REV'IT! Sand 4 Gloves", category: "Gloves", brand: "REV'IT!", price: 90, image: "/images/accessories/revit-sand4.jpg", description: "Comfortable summer gloves.", stock: 25 },
  { id: 8, name: "Dainese Racing Jacket", category: "Jacket", brand: "Dainese", price: 550, image: "/images/accessories/dainese-jacket.jpg", description: "Premium leather jacket with CE protection.", stock: 8 },
  { id: 9, name: "Alpinestars GP Plus R V3 Jacket", category: "Jacket", brand: "Alpinestars", price: 600, image: "/images/accessories/alpinestars-jacket.jpg", description: "Top racing leather jacket.", stock: 6 },
  { id: 10, name: "REV'IT! Sand 3 Jacket", category: "Jacket", brand: "REV'IT!", price: 320, image: "/images/accessories/revit-jacket.jpg", description: "Lightweight textile jacket for touring.", stock: 10 },
  { id: 11, name: "TCX Explorer Boots", category: "Boots", brand: "TCX", price: 250, image: "/images/accessories/tcx-explorer.jpg", description: "Comfortable touring boots with waterproof membrane.", stock: 15 },
  { id: 12, name: "Alpinestars SMX-6 V2 Boots", category: "Boots", brand: "Alpinestars", price: 330, image: "/images/accessories/alpinestars-smx6.jpg", description: "Racing boots with reinforced protection.", stock: 12 },
  { id: 13, name: "SIDI Adventure Boots", category: "Boots", brand: "SIDI", price: 280, image: "/images/accessories/sidi-adventure.jpg", description: "Durable adventure boots.", stock: 18 },
  { id: 14, name: "Motorcycle LED Headlight", category: "Parts", brand: "Philips", price: 80, image: "/images/accessories/led-headlight.jpg", description: "High-intensity LED headlight for all motorcycles.", stock: 30 },
  { id: 15, name: "Aftermarket Exhaust Pipe", category: "Parts", brand: "Akrapovic", price: 650, image: "/images/accessories/akrapovic-exhaust.jpg", description: "Performance exhaust for sport bikes.", stock: 7 },
  { id: 16, name: "Motorcycle Chain Lubricant", category: "Parts", brand: "Motul", price: 15, image: "/images/accessories/motul-chain.jpg", description: "Lubricant for smooth chain operation.", stock: 50 },
  { id: 17, name: "Helmet Bluetooth Communication System", category: "Other", brand: "Sena", price: 220, image: "/images/accessories/sena-bluetooth.jpg", description: "Communicate with fellow riders easily.", stock: 14 },
  { id: 18, name: "Motorcycle Tank Bag", category: "Other", brand: "Givi", price: 90, image: "/images/accessories/givi-tankbag.jpg", description: "Waterproof tank bag for storage.", stock: 20 },
  { id: 19, name: "Motorcycle Phone Mount", category: "Other", brand: "RAM", price: 40, image: "/images/accessories/ram-phone.jpg", description: "Universal phone mount for handlebars.", stock: 35 },
  { id: 20, name: "KTM Adventure Helmet", category: "Helmet", brand: "KTM", price: 500, image: "/images/accessories/ktm-helmet.jpg", description: "Adventure helmet with ventilation.", stock: 10 },
  { id: 21, name: "Fox Racing Gloves", category: "Gloves", brand: "Fox", price: 70, image: "/images/accessories/fox-gloves.jpg", description: "Off-road gloves with grip.", stock: 25 },
  { id: 22, name: "Icon Raiden Jacket", category: "Jacket", brand: "Icon", price: 280, image: "/images/accessories/icon-raiden.jpg", description: "Street-style textile jacket.", stock: 12 },
  { id: 23, name: "Alpinestars Web Gore-Tex Boots", category: "Boots", brand: "Alpinestars", price: 300, image: "/images/accessories/alpinestars-web.jpg", description: "Waterproof touring boots.", stock: 8 },
  { id: 24, name: "Motorcycle Grip Heaters", category: "Parts", brand: "Oxford", price: 60, image: "/images/accessories/oxford-grips.jpg", description: "Keep hands warm during winter rides.", stock: 18 },
  { id: 25, name: "Dainese Neck Brace", category: "Other", brand: "Dainese", price: 200, image: "/images/accessories/dainese-neckbrace.jpg", description: "Rider safety neck brace.", stock: 10 },
  { id: 26, name: "AGV Sportmodular Helmet", category: "Helmet", brand: "AGV", price: 650, image: "/images/accessories/agv-sportmodular.jpg", description: "Modular helmet for touring and sport.", stock: 7 },
  { id: 27, name: "Bell MX-9 Adventure Helmet", category: "Helmet", brand: "Bell", price: 400, image: "/images/accessories/bell-mx9.jpg", description: "Off-road and adventure helmet.", stock: 9 },
  { id: 28, name: "Fox Dirtpaw Gloves", category: "Gloves", brand: "Fox", price: 50, image: "/images/accessories/fox-dirtpaw.jpg", description: "Lightweight motocross gloves.", stock: 22 },
  { id: 29, name: "REV'IT! Eclipse Jacket", category: "Jacket", brand: "REV'IT!", price: 350, image: "/images/accessories/revit-eclipse.jpg", description: "Stylish textile jacket for street riding.", stock: 11 },
  { id: 30, name: "SIDI Crossfire Boots", category: "Boots", brand: "SIDI", price: 400, image: "/images/accessories/sidi-crossfire.jpg", description: "High-performance racing boots.", stock: 6 },
  { id: 31, name: "Motorcycle Crash Bars", category: "Parts", brand: "SW-Motech", price: 150, image: "/images/accessories/crash-bars.jpg", description: "Protect bike in case of fall.", stock: 15 },
  { id: 32, name: "Givi Monokey Side Case", category: "Other", brand: "Givi", price: 180, image: "/images/accessories/givi-sidecase.jpg", description: "Lockable side luggage case.", stock: 12 },
  { id: 33, name: "Shoei Neotec II Helmet", category: "Helmet", brand: "Shoei", price: 750, image: "/images/accessories/shoei-neotec2.jpg", description: "Modular helmet for touring.", stock: 5 },
  { id: 34, name: "Alpinestars SP-2 Gloves", category: "Gloves", brand: "Alpinestars", price: 100, image: "/images/accessories/alpinestars-sp2.jpg", description: "Sport gloves with carbon protection.", stock: 18 },
  { id: 35, name: "Dainese Super Speed Jacket", category: "Jacket", brand: "Dainese", price: 500, image: "/images/accessories/dainese-superspeed.jpg", description: "High-speed racing leather jacket.", stock: 6 },
  { id: 36, name: "TCX Street Ace Boots", category: "Boots", brand: "TCX", price: 220, image: "/images/accessories/tcx-streetace.jpg", description: "Stylish street riding boots.", stock: 14 },
  { id: 37, name: "Motorcycle GPS Navigation", category: "Other", brand: "Garmin", price: 250, image: "/images/accessories/garmin-gps.jpg", description: "Motorcycle GPS for touring.", stock: 8 },
  { id: 38, name: "Sena 50S Bluetooth Kit", category: "Other", brand: "Sena", price: 320, image: "/images/accessories/sena-50s.jpg", description: "Premium intercom system.", stock: 10 },
  { id: 39, name: "Icon Variant Boots", category: "Boots", brand: "Icon", price: 200, image: "/images/accessories/icon-variant.jpg", description: "Stylish street boots.", stock: 12 },
  { id: 40, name: "Rizoma Handlebar Mirrors", category: "Parts", brand: "Rizoma", price: 120, image: "/images/accessories/rizoma-mirrors.jpg", description: "Premium bar-end mirrors.", stock: 10 },
  { id: 41, name: "Alpinestars Stella GP R V3 Jacket", category: "Jacket", brand: "Alpinestars", price: 650, image: "/images/accessories/alpinestars-stella.jpg", description: "Women's racing jacket.", stock: 5 },
  { id: 42, name: "Shoei Hornet ADV Helmet", category: "Helmet", brand: "Shoei", price: 680, image: "/images/accessories/shoei-hornet.jpg", description: "Adventure helmet for dual-sport riding.", stock: 6 },
  { id: 43, name: "Fox Racing Titan Gloves", category: "Gloves", brand: "Fox", price: 85, image: "/images/accessories/fox-titan.jpg", description: "Durable off-road gloves.", stock: 20 },
  { id: 44, name: "REV'IT! Sand 4 Boots", category: "Boots", brand: "REV'IT!", price: 270, image: "/images/accessories/revit-sand4boots.jpg", description: "Touring boots with Gore-Tex membrane.", stock: 10 },
  { id: 45, name: "Motorcycle Tank Protector", category: "Other", brand: "R&G", price: 50, image: "/images/accessories/rg-tank.jpg", description: "Protect tank from scratches.", stock: 30 },
  { id: 46, name: "Akrapovic Slip-On Exhaust", category: "Parts", brand: "Akrapovic", price: 580, image: "/images/accessories/akrapovic-slipon.jpg", description: "Sport exhaust for better sound.", stock: 7 },
  { id: 47, name: "Givi Trekker Outback Top Case", category: "Other", brand: "Givi", price: 220, image: "/images/accessories/givi-topcase.jpg", description: "Large top case for luggage.", stock: 9 },
  { id: 48, name: "Dainese Back Protector", category: "Other", brand: "Dainese", price: 180, image: "/images/accessories/dainese-back.jpg", description: "Protective back armor.", stock: 12 },
  { id: 49, name: "TCX Infinity Waterproof Boots", category: "Boots", brand: "TCX", price: 260, image: "/images/accessories/tcx-infinity.jpg", description: "Waterproof touring boots.", stock: 14 },
  { id: 50, name: "Alpinestars GP Pro Leather Suit", category: "Jacket", brand: "Alpinestars", price: 1200, image: "/images/accessories/alpinestars-leathersuit.jpg", description: "Full racing suit.", stock: 3 },
 { id: 51, name: "Yamaha", category: "Boots", brand: "esay", price: 20, image: "/images/accessories/alpinestars-leathersuit.jpg", description: "Full racing suit.", stock: 45 },

];
