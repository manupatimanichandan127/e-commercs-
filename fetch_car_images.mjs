// Use Wikipedia REST API to get the exact article thumbnail image for each car
// This gets the actual Wikipedia article's main image (what shows in the infobox)

const wikiPages = {
  "Maruti Suzuki Grand Vitara": "Suzuki Grand Vitara",
  "Maruti Suzuki Brezza": "Maruti Suzuki Brezza",
  "Maruti Suzuki Swift": "Suzuki Swift",
  "Maruti Suzuki Baleno": "Suzuki Baleno",
  "Maruti Suzuki WagonR": "Suzuki WagonR",
  "Maruti Suzuki Ertiga": "Suzuki Ertiga",
  "Maruti Suzuki Fronx": "Maruti Suzuki Fronx",
  "Maruti Suzuki Dzire": "Maruti Suzuki Dzire",
  "Hyundai Creta": "Hyundai Creta",
  "Hyundai Venue": "Hyundai Venue",
  "Hyundai i20": "Hyundai i20",
  "Hyundai Verna": "Hyundai Verna",
  "Hyundai Exter": "Hyundai Exter",
  "Tata Nexon": "Tata Nexon",
  "Tata Punch": "Tata Punch",
  "Tata Harrier": "Tata Harrier",
  "Tata Safari": "Tata Safari",
  "Tata Tiago": "Tata Tiago",
  "Tata Altroz": "Tata Altroz",
  "Mahindra Scorpio-N": "Mahindra Scorpio",
  "Mahindra Thar": "Mahindra Thar",
  "Mahindra XUV700": "Mahindra XUV700",
  "Mahindra XUV3XO": "Mahindra XUV 3XO",
  "Mahindra Bolero": "Mahindra Bolero",
  "Kia Seltos": "Kia Seltos",
  "Kia Sonet": "Kia Sonet",
  "Kia Carens": "Kia Carens",
  "Toyota Innova Hycross": "Toyota Innova Hycross",
  "Toyota Fortuner": "Toyota Fortuner",
  "Toyota Urban Cruiser Hyryder": "Toyota Urban Cruiser Hyryder",
  "Toyota Glanza": "Toyota Glanza",
  "Honda City": "Honda City",
  "Honda Elevate": "Honda Elevate",
  "Honda Amaze": "Honda Amaze",
  "MG Hector": "MG Hector",
  "MG Windsor EV": "MG Windsor EV",
  "Skoda Kushaq": "Škoda Kushaq",
  "Skoda Slavia": "Škoda Slavia",
  "Volkswagen Virtus": "Volkswagen Virtus",
  "Volkswagen Taigun": "Volkswagen Taigun",
  "Renault Kwid": "Renault Kwid",
  "Renault Triber": "Renault Triber",
  "Nissan Magnite": "Nissan Magnite",
  "MG Astor": "MG Astor",
  "Skoda Kylaq": "Škoda Kylaq",
};

const results = {};

for (const [carKey, wikiTitle] of Object.entries(wikiPages)) {
  try {
    // Use Wikipedia REST summary API which gives original image
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'CarImageFetcher/1.0' }
    });
    
    if (!res.ok) {
      results[carKey] = "NOT_FOUND";
      console.log(`${carKey}: NOT_FOUND (HTTP ${res.status})`);
      continue;
    }
    
    const data = await res.json();
    const originalImg = data.originalimage?.source;
    const thumbImg = data.thumbnail?.source?.replace(/\/\d+px-/, '/1200px-');
    
    const img = originalImg || thumbImg;
    if (img) {
      results[carKey] = img;
      console.log(`${carKey}: FOUND`);
      console.log(`  -> ${img}`);
    } else {
      results[carKey] = "NOT_FOUND";
      console.log(`${carKey}: NOT_FOUND (no image in article)`);
    }
  } catch(e) {
    results[carKey] = "NOT_FOUND";
    console.log(`${carKey}: ERROR - ${e.message}`);
  }
  await new Promise(r => setTimeout(r, 200));
}

console.log("\n\n=== FINAL RESULTS FOR carImageCache.js ===");
for (const [car, url] of Object.entries(results)) {
  if (url !== "NOT_FOUND") {
    console.log(`  "${car}": "${url.split('?')[0]}",`);
  }
}

console.log("\n\n=== NOT FOUND ===");
for (const [car, url] of Object.entries(results)) {
  if (url === "NOT_FOUND") console.log(`  ${car}`);
}
