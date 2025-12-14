export interface Product {
  id: number;
  title: string;
  price: number;
  img: string;
  description: string;
  brand: string;
  mileage: number;
  year: number;
  type?: "accessory" | "part" | "gear";
}

export const products: Product[] = [
  { id: 1, title: 'Yamaha R1', brand: 'Yamaha', price: 15000, mileage: 5200, year: 2018, img: 'src/assets/img/motosy.jpg', description: 'Sport bike, excellent condition.' },
  { id: 2, title: 'Suzuki GSX-R1000', brand: 'Suzuki', price: 14000, mileage: 8000, year: 2017, img: 'src/assets/img/jouje.jpeg', description: 'Fast and reliable.' },
  { id: 3, title: 'Kawasaki ZX-10R', brand: 'Kawasaki', price: 16000, mileage: 4000, year: 2019, img: 'src/assets/img/motosy.jpg', description: 'Low mileage, track-ready.' },
  { id: 4, title: 'Honda CBR600RR', brand: 'Honda', price: 9000, mileage: 12000, year: 2015, img: 'src/assets/img/jouje.jpeg', description: 'Great daily rider.' },
  { id: 5, title: 'BMW S1000RR', brand: 'BMW', price: 22000, mileage: 3000, year: 2020, img: 'src/assets/img/motosy.jpg', description: 'Top-end performance.' },
  { id: 6, title: 'Ducati Panigale V4', brand: 'Ducati', price: 25000, mileage: 2000, year: 2021, img: 'src/assets/img/jouje.jpeg', description: 'High-performance sport bike.' },
  { id: 7, title: 'KTM RC 390', brand: 'KTM', price: 6000, mileage: 3500, year: 2019, img: 'src/assets/img/motosy.jpg', description: 'Lightweight and agile.' },
  { id: 8, title: 'Triumph Street Triple', brand: 'Triumph', price: 12000, mileage: 5000, year: 2020, img: 'src/assets/img/jouje.jpeg', description: 'Fun naked bike.' },
  { id: 9, title: 'Yamaha MT-07', brand: 'Yamaha', price: 7500, mileage: 4000, year: 2018, img: 'src/assets/img/motosy.jpg', description: 'Versatile and reliable.' },
  { id: 10, title: 'Honda CB650R', brand: 'Honda', price: 8500, mileage: 3000, year: 2019, img: 'src/assets/img/jouje.jpeg', description: 'Modern roadster.' },
  { id: 11, title: 'Kawasaki Ninja 650', brand: 'Kawasaki', price: 9000, mileage: 4500, year: 2020, img: 'src/assets/img/motosy.jpg', description: 'Sporty and comfortable.' },
  { id: 12, title: 'Suzuki SV650', brand: 'Suzuki', price: 7000, mileage: 6000, year: 2017, img: 'src/assets/img/jouje.jpeg'\\\, description: 'Great beginner bike.' },
  { id: 13, title: 'Ducati Monster 821', brand: 'Ducati', price: 13000, mileage: 2500, year: 2019, img: 'src/assets/img/motosy.jpg', description: 'Naked bike with style.' },
  { id: 14, title: 'BMW F900R', brand: 'BMW', price: 11000, mileage: 3500, year: 2021, img: 'src/assets/img/jouje.jpeg', description: 'Modern naked sport bike.' },
  { id: 15, title: 'KTM Duke 790', brand: 'KTM', price: 9500, mileage: 4000, year: 2020, img: 'src/assets/img/motosy.jpg', description: 'Lightweight performance bike.' },
];
