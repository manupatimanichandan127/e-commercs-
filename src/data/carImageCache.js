// Curated Real & Model-Specific Car Image Library
// All images are verified real photographs stored locally in /images/cars/

export const MODEL_SPECIFIC_IMAGES = {};

// Verified local high-definition real car photography paths for Indian car models
export const MODEL_IMAGE_REGISTRY = {
  // ── Requested 25 Models & Key Indian Cars ──────────────────────────────────────
  "Honda City": "/images/cars/honda-city.jpg",
  "Honda City ZX": "/images/cars/honda-city.jpg",
  "Honda Elevate": "/images/cars/honda-elevate.jpg",
  "Honda Amaze": "/images/cars/honda-amaze.jpg",
  "Honda Civic Type R": "/images/cars/honda-civic-type-r.jpg",

  "Toyota Fortuner": "/images/cars/toyota-fortuner.jpg",
  "Toyota Innova Hycross": "/images/cars/toyota-innova-hycross.jpg",
  "Toyota Glanza": "/images/cars/toyota-glanza.jpg",
  "Toyota Urban Cruiser Hyryder": "/images/cars/toyota-urban-cruiser-hyryder.jpg",
  "Toyota RAV4 Prime Hybrid": "/images/cars/toyota-rav4.jpg",

  "Kia Seltos": "/images/cars/kia-seltos.jpg",
  "Kia Sonet": "/images/cars/kia-sonet.jpg",
  "Kia Carens": "/images/cars/kia-carens.jpg",

  "Mahindra Thar": "/images/cars/mahindra-thar.jpg",
  "Mahindra Thar 4x4 Hard Top LX": "/images/cars/mahindra-thar.jpg",
  "Mahindra Scorpio-N": "/images/cars/mahindra-scorpio-n.jpg",
  "Mahindra Bolero": "/images/cars/mahindra-bolero.jpg",
  "Mahindra XUV3XO": "/images/cars/mahindra-xuv3xo.jpg",
  "Mahindra XUV700": "/images/cars/mahindra-xuv700.jpg",

  "Tata Harrier": "/images/cars/tata-harrier.jpg",
  "Tata Nexon": "/images/cars/tata-nexon.jpg",
  "Tata Safari": "/images/cars/tata-safari.jpg",
  "Tata Tiago": "/images/cars/tata-tiago.jpg",
  "Tata Altroz": "/images/cars/tata-altroz.jpg",
  "Tata Punch": "/images/cars/tata-punch.jpg",
  "Tata Nexon EV Empowered+": "/images/cars/tata-nexon-ev.jpg",

  "MG Astor": "/images/cars/mg-astor.jpg",
  "MG Hector": "/images/cars/mg-hector.jpg",
  "MG Windsor EV": "/images/cars/mg-windsor-ev.jpg",

  "Maruti Suzuki WagonR": "/images/cars/maruti-suzuki-wagonr.jpg",
  "Maruti Suzuki Grand Vitara": "/images/cars/maruti-suzuki-grand-vitara.jpg",
  "Maruti Suzuki Brezza": "/images/cars/maruti-suzuki-brezza.jpg",
  "Maruti Suzuki Swift": "/images/cars/maruti-suzuki-swift.jpg",
  "Maruti Suzuki Baleno": "/images/cars/maruti-suzuki-baleno.jpg",
  "Maruti Suzuki Ertiga": "/images/cars/maruti-suzuki-ertiga.jpg",
  "Maruti Suzuki Fronx": "/images/cars/maruti-suzuki-fronx.jpg",
  "Maruti Suzuki Dzire": "/images/cars/maruti-suzuki-dzire.jpg",

  "Hyundai i20": "/images/cars/hyundai-i20.jpg",
  "Hyundai Exter": "/images/cars/hyundai-exter.jpg",
  "Hyundai Verna": "/images/cars/hyundai-verna.jpg",
  "Hyundai Creta": "/images/cars/hyundai-creta.jpg",
  "Hyundai Venue": "/images/cars/hyundai-venue.jpg",
  "Hyundai Ioniq 5 AWD": "/images/cars/hyundai-ioniq-5.jpg",

  "Skoda Kushaq": "/images/cars/skoda-kushaq.jpg",
  "Skoda Slavia": "/images/cars/skoda-slavia.jpg",
  "Skoda Kylaq": "/images/cars/skoda-kylaq.jpg",

  "Volkswagen Virtus": "/images/cars/volkswagen-virtus.jpg",
  "Volkswagen Taigun": "/images/cars/volkswagen-taigun.jpg",
  "Volkswagen Golf R Mk8": "/images/cars/volkswagen-golf-r.jpg",

  "Renault Kwid": "/images/cars/renault-kwid.jpg",
  "Renault Triber": "/images/cars/renault-triber.jpg",
  "Nissan Magnite": "/images/cars/nissan-magnite.jpg",

  "Audi RS5 Sportback": "/images/cars/audi-rs5.jpg",
  "BMW M3 Competition": "/images/cars/bmw-m3.jpg",
};

export const getModelImages = (make, model) => {
  const modelKey = `${make} ${model}`;

  // 1. Check explicit multi-image override
  if (MODEL_SPECIFIC_IMAGES[modelKey]) {
    const urls = MODEL_SPECIFIC_IMAGES[modelKey];
    return {
      hero: urls[0],
      side: urls[1] || urls[0],
      rear: urls[2] || urls[1] || urls[0],
      interior: urls[3] || urls[0],
      engine: urls[4] || urls[1] || urls[0],
      wheel: urls[5] || urls[2] || urls[0],
    };
  }

  // 2. Direct exact or partial match in static registry
  if (MODEL_IMAGE_REGISTRY[modelKey]) {
    const url = MODEL_IMAGE_REGISTRY[modelKey];
    return { hero: url, side: url, rear: url, interior: url, engine: url, wheel: url };
  }

  // Try matching just model name
  if (MODEL_IMAGE_REGISTRY[model]) {
    const url = MODEL_IMAGE_REGISTRY[model];
    return { hero: url, side: url, rear: url, interior: url, engine: url, wheel: url };
  }

  // Find fuzzy match
  for (const [key, url] of Object.entries(MODEL_IMAGE_REGISTRY)) {
    if (modelKey.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(model.toLowerCase())) {
      return { hero: url, side: url, rear: url, interior: url, engine: url, wheel: url };
    }
  }

  // Fallback
  const defaultUrl = "/images/cars/honda-city.jpg";
  return { hero: defaultUrl, side: defaultUrl, rear: defaultUrl, interior: defaultUrl, engine: defaultUrl, wheel: defaultUrl };
};

export default getModelImages;
