import { INDIAN_CARS } from '../src/data/indianCars.js';
import { MODEL_IMAGE_REGISTRY } from '../src/data/carImageCache.js';

const reqCars = [
  'Honda City',
  'Toyota Fortuner',
  'Toyota Innova Hycross',
  'Kia Seltos',
  'Mahindra Thar',
  'Mahindra Scorpio-N',
  'Tata Harrier',
  'Tata Nexon',
  'MG Astor',
  'Maruti Suzuki WagonR',
  'Hyundai i20',
  'Hyundai Exter',
  'Hyundai Verna',
  'Tata Safari',
  'Tata Tiago',
  'Tata Altroz',
  'Kia Sonet',
  'Mahindra Bolero',
  'Mahindra XUV3XO',
  'Kia Carens',
  'Toyota Glanza',
  'Toyota Urban Cruiser Hyryder',
  'Honda Elevate',
  'Honda Amaze',
  'MG Hector'
];

console.log(`Total requested: ${reqCars.length}`);
reqCars.forEach((req, idx) => {
  const matchInCars = INDIAN_CARS.find(c => `${c.make} ${c.model}`.toLowerCase().includes(req.toLowerCase()) || req.toLowerCase().includes(`${c.make} ${c.model}`.toLowerCase()) || req.toLowerCase().includes(c.model.toLowerCase()));
  const matchInRegistry = Object.keys(MODEL_IMAGE_REGISTRY).find(k => k.toLowerCase().includes(req.toLowerCase()) || req.toLowerCase().includes(k.toLowerCase()));
  console.log(`${idx + 1}. [${req}]`);
  console.log(`   In INDIAN_CARS: ${matchInCars ? `${matchInCars.make} ${matchInCars.model}` : 'MISSING'}`);
  console.log(`   In REGISTRY: ${matchInRegistry || 'MISSING'}`);
  console.log(`   Current URL: ${matchInRegistry ? MODEL_IMAGE_REGISTRY[matchInRegistry] : 'None'}`);
});
