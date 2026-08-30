import os
import sys
import time
import json
import urllib.request
import urllib.parse

# Set UTF-8 for console output if possible
sys.stdout.reconfigure(encoding='utf-8', errors='replace')

headers = {
    'User-Agent': 'CarHubEcommercePlatform/2.0 (https://carhub-ecommerce.local; dev@carhub.in)'
}

output_dir = os.path.join(os.path.dirname(__file__), '..', 'public', 'images', 'cars')
os.makedirs(output_dir, exist_ok=True)

# 25 specified cars + other cars in dataset
car_sources = [
    # 25 requested cars
    ("Honda City", "honda-city", ["Honda City", "Honda City (seventh generation)"]),
    ("Toyota Fortuner", "toyota-fortuner", ["Toyota Fortuner"]),
    ("Toyota Innova Hycross", "toyota-innova-hycross", ["Toyota Innova", "Toyota Innova (AN140)"]),
    ("Kia Seltos", "kia-seltos", ["Kia Seltos"]),
    ("Mahindra Thar", "mahindra-thar", ["Mahindra Thar"]),
    ("Mahindra Scorpio-N", "mahindra-scorpio-n", ["Mahindra Scorpio", "Mahindra Scorpio-N"]),
    ("Tata Harrier", "tata-harrier", ["Tata Harrier"]),
    ("Tata Nexon", "tata-nexon", ["Tata Nexon"]),
    ("MG Astor", "mg-astor", ["MG ZS", "MG Astor"]),
    ("Maruti Suzuki WagonR", "maruti-suzuki-wagonr", ["Suzuki Wagon R", "Maruti Suzuki Wagon R"]),
    ("Hyundai i20", "hyundai-i20", ["Hyundai i20"]),
    ("Hyundai Exter", "hyundai-exter", ["Hyundai Exter"]),
    ("Hyundai Verna", "hyundai-verna", ["Hyundai Verna", "Hyundai Accent"]),
    ("Tata Safari", "tata-safari", ["Tata Safari"]),
    ("Tata Tiago", "tata-tiago", ["Tata Tiago"]),
    ("Tata Altroz", "tata-altroz", ["Tata Altroz"]),
    ("Kia Sonet", "kia-sonet", ["Kia Sonet"]),
    ("Mahindra Bolero", "mahindra-bolero", ["Mahindra Bolero", "Mahindra Bolero Neo"]),
    ("Mahindra XUV3XO", "mahindra-xuv3xo", ["Mahindra XUV 3XO", "Mahindra XUV300"]),
    ("Kia Carens", "kia-carens", ["Kia Carens"]),
    ("Toyota Glanza", "toyota-glanza", ["Toyota Glanza", "Suzuki Baleno"]),
    ("Toyota Urban Cruiser Hyryder", "toyota-urban-cruiser-hyryder", ["Toyota Urban Cruiser Hyryder", "Suzuki Grand Vitara"]),
    ("Honda Elevate", "honda-elevate", ["Honda Elevate"]),
    ("Honda Amaze", "honda-amaze", ["Honda Amaze"]),
    ("MG Hector", "mg-hector", ["MG Hector", "Baojun 530"]),

    # Remaining cars in dataset
    ("Maruti Suzuki Grand Vitara", "maruti-suzuki-grand-vitara", ["Suzuki Grand Vitara"]),
    ("Maruti Suzuki Brezza", "maruti-suzuki-brezza", ["Maruti Suzuki Brezza"]),
    ("Maruti Suzuki Swift", "maruti-suzuki-swift", ["Suzuki Swift"]),
    ("Maruti Suzuki Baleno", "maruti-suzuki-baleno", ["Suzuki Baleno"]),
    ("Maruti Suzuki Ertiga", "maruti-suzuki-ertiga", ["Suzuki Ertiga"]),
    ("Maruti Suzuki Fronx", "maruti-suzuki-fronx", ["Maruti Suzuki Fronx"]),
    ("Maruti Suzuki Dzire", "maruti-suzuki-dzire", ["Maruti Suzuki Dzire"]),
    ("Hyundai Creta", "hyundai-creta", ["Hyundai Creta"]),
    ("Hyundai Venue", "hyundai-venue", ["Hyundai Venue"]),
    ("Hyundai Ioniq 5 AWD", "hyundai-ioniq-5", ["Hyundai Ioniq 5"]),
    ("Tata Punch", "tata-punch", ["Tata Punch"]),
    ("Tata Nexon EV Empowered+", "tata-nexon-ev", ["Tata Nexon.ev", "Tata Nexon"]),
    ("Mahindra XUV700", "mahindra-xuv700", ["Mahindra XUV700"]),
    ("Toyota RAV4 Prime Hybrid", "toyota-rav4", ["Toyota RAV4"]),
    ("Honda Civic Type R", "honda-civic-type-r", ["Honda Civic Type R", "Honda Civic"]),
    ("MG Windsor EV", "mg-windsor-ev", ["Wuling Cloud EV", "MG Windsor EV"]),
    ("Skoda Kushaq", "skoda-kushaq", ["Škoda Kushaq"]),
    ("Skoda Slavia", "skoda-slavia", ["Škoda Slavia"]),
    ("Skoda Kylaq", "skoda-kylaq", ["Škoda Kylaq", "Škoda Kushaq"]),
    ("Volkswagen Virtus", "volkswagen-virtus", ["Volkswagen Virtus"]),
    ("Volkswagen Taigun", "volkswagen-taigun", ["Volkswagen Taigun"]),
    ("Volkswagen Golf R Mk8", "volkswagen-golf-r", ["Volkswagen Golf Mk8", "Volkswagen Golf"]),
    ("Renault Kwid", "renault-kwid", ["Renault Kwid"]),
    ("Renault Triber", "renault-triber", ["Renault Triber"]),
    ("Nissan Magnite", "nissan-magnite", ["Nissan Magnite"]),
    ("Audi RS5 Sportback", "audi-rs5", ["Audi RS 5", "Audi A5"]),
    ("BMW M3 Competition", "bmw-m3", ["BMW M3"]),
    ("Mercedes-Benz C300 AMG Line", "mercedes-benz-c-class", ["Mercedes-Benz C-Class (W206)", "Mercedes-Benz C-Class"]),
    ("Porsche 911 Carrera S", "porsche-911", ["Porsche 911 (992)", "Porsche 911"]),
    ("Tesla Model 3 Performance", "tesla-model-3", ["Tesla Model 3"]),
]

def fetch_wiki_image(wiki_titles):
    for wiki_title in wiki_titles:
        try:
            url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{urllib.parse.quote(wiki_title)}"
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=10) as resp:
                data = json.loads(resp.read().decode('utf-8'))
                img = data.get('originalimage', {}).get('source')
                if not img and 'thumbnail' in data:
                    img = data['thumbnail'].get('source')
                    if img:
                        # Resize thumb to high resolution 1280px
                        img = img.replace('/320px-', '/1280px-').replace('/330px-', '/1280px-').replace('/250px-', '/1280px-')
                if img:
                    return img
        except Exception as e:
            pass
        
        # Try search API if summary failed
        try:
            search_url = f"https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&pithumbsize=1280&generator=search&gsrsearch={urllib.parse.quote(wiki_title)}&gsrlimit=1"
            req = urllib.request.Request(search_url, headers=headers)
            with urllib.request.urlopen(req, timeout=10) as resp:
                data = json.loads(resp.read().decode('utf-8'))
                pages = data.get('query', {}).get('pages', {})
                for p_id, p_info in pages.items():
                    if 'thumbnail' in p_info and 'source' in p_info['thumbnail']:
                        return p_info['thumbnail']['source']
        except Exception as e:
            pass
    return None

def download_image(img_url, dest_path):
    try:
        req = urllib.request.Request(img_url, headers=headers)
        with urllib.request.urlopen(req, timeout=15) as resp:
            content = resp.read()
            if len(content) > 5000:
                with open(dest_path, 'wb') as f:
                    f.write(content)
                return True
    except Exception as e:
        print(f"    [Download Error] {e}")
    return False

results = {}
for car_name, slug, wiki_titles in car_sources:
    dest_filename = f"{slug}.jpg"
    dest_path = os.path.join(output_dir, dest_filename)
    
    print(f"Processing: {car_name}...")
    img_url = fetch_wiki_image(wiki_titles)
    if img_url:
        success = download_image(img_url, dest_path)
        if success:
            file_size = os.path.getsize(dest_path)
            print(f"  [OK] Downloaded {dest_filename} ({file_size // 1024} KB)")
            results[car_name] = f"/images/cars/{dest_filename}"
        else:
            print(f"  [FAIL] Download failed from: {img_url}")
    else:
        print(f"  [FAIL] No image found for {wiki_titles}")
    time.sleep(0.3)

print("\n==========================================")
print(f"Total cars: {len(car_sources)}, Succeeded: {len(results)}")
print("==========================================")

with open(os.path.join(os.path.dirname(__file__), 'downloaded_cars.json'), 'w') as f:
    json.dump(results, f, indent=2)
