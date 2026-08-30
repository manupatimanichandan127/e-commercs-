import { getModelImages } from './carImageCache.js';

export const INITIAL_CARS = [
  {
    id: 'rv-car-101',
    make: 'Porsche',
    model: '911 Carrera S',
    variant: '3.0L Twin-Turbo PDK (992)',
    year: 2022,
    price: 118500,
    originalMsrp: 142000,
    kmDriven: 14200,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Coupe',
    exteriorColor: 'Chalk White',
    exteriorColorHex: '#E2E3DF',
    interiorColor: 'Bordeaux Red / Black Leather',
    location: 'San Francisco, CA',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 98,
    images: {
      hero: 'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '2981 cc, 6-Cylinder Twin-Turbo Boxer',
      powerHp: 444,
      torqueNm: 530,
      acceleration0to100: '3.5 sec',
      topSpeedKmh: 308,
      drivetrain: 'Rear-Wheel Drive (RWD)',
      fuelEfficiency: '10.2 km/l (combined)',
      seatingCapacity: 4,
      bootSpaceLiters: 132,
      fuelTankCapacity: 64
    },
    trustData: {
      vin: 'WP0AB2A97NS249811',
      registrationNumber: 'CA-992-POR',
      rtoLocation: 'San Francisco Bay DMV',
      registrationDate: '2022-04-15',
      insuranceValidTill: '2026-05-10',
      insuranceType: 'Comprehensive Zero-Depreciation',
      roadTaxStatus: 'Lifetime Paid',
      hypothecationStatus: 'None (Bank NOC Clear)',
      pucValidTill: '2026-11-20'
    },
    inspectionReport: {
      overallScore: 98,
      totalPointsChecked: 150,
      passedPoints: 148,
      attentionPoints: 2,
      failedPoints: 0,
      inspectionDate: '2025-02-18',
      certifiedBy: 'Chief Inspector Nathan Drake (ID #RV-4029)',
      obdStatus: 'PASS - Zero active DTC fault codes',
      tyreTreadDepths: {
        frontLeft: 6.8, // mm (new is ~8mm)
        frontRight: 6.7,
        rearLeft: 6.4,
        rearRight: 6.4,
        status: 'EXCELLENT (85% life remaining)'
      },
      brakePadWear: {
        frontPads: 88, // %
        rearPads: 85,
        rotors: 'Pristine, 0 scoring'
      },
      categories: [
        {
          name: 'Engine & Powertrain',
          score: 100,
          items: [
            { label: 'Twin-Turbo Boost Pressure & Actuator Test', status: 'PASS', notes: 'Boost holds steady at 1.2 bar without spool delay' },
            { label: 'Engine Oil Viscosity & Cold Start Camshaft Noise', status: 'PASS', notes: 'Mobil 1 0W-40 fresh, zero lifter tick' },
            { label: 'PDK Dual-Clutch Engagement & Shift Timing', status: 'PASS', notes: 'Seamless clutch transitions across all 8 gears' },
            { label: 'Coolant Reservoir & Radiator Core Integrity', status: 'PASS', notes: 'No leaks or fin corrosion' }
          ]
        },
        {
          name: 'Suspension, Steering & Brakes',
          score: 98,
          items: [
            { label: 'PASM Electronic Damper Valving Response', status: 'PASS', notes: 'Sport & Normal damping modes calibrate instantly' },
            { label: 'Brembo 6-Piston Caliper Piston Seal Test', status: 'PASS', notes: 'Even hydraulic clamping, zero rotor runout' },
            { label: 'Front Control Arm Bushings & Ball Joints', status: 'PASS', notes: 'Factory rubber elasticity verified' },
            { label: 'Rear Axle Steering Actuator Alignment', status: 'ATTENTION', notes: 'Minor 0.5 deg toe recalibration recommended at next service' }
          ]
        },
        {
          name: 'Electricals & OBD-II Diagnostics',
          score: 100,
          items: [
            { label: 'PCM 6.0 Infotainment & Apple CarPlay', status: 'PASS', notes: 'Touch response instant, software updated' },
            { label: '12V AGM Starter Battery State of Health', status: 'PASS', notes: '96% capacity, resting voltage 12.72V' },
            { label: 'Active Aero Front Air Flaps & Deployable Wing', status: 'PASS', notes: 'Motorized deployment flawless at 90 km/h simulation' }
          ]
        },
        {
          name: 'Body Structure, Glass & Paint Depth',
          score: 96,
          items: [
            { label: 'Paint Thickness Micron Scan (12 Panels)', status: 'PASS', notes: 'Averages 118-124 microns across entire shell (OEM factory coat)' },
            { label: 'Chassis Subframe & Front Crash Apron Welds', status: 'PASS', notes: 'Factory robotic spot welds intact, 0 deformation' },
            { label: 'Front Bumper Lower Lip Splitter', status: 'ATTENTION', notes: 'Microscopic curb graze on underside plastic (aesthetic only)' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2022-04-15', title: 'Vehicle First Registered', desc: 'Purchased brand new from Porsche Marin, San Francisco (Single Owner).', badge: '1st Owner' },
      { date: '2023-05-10', title: 'Annual Porsche Service (10,000 km)', desc: 'Engine oil, pollen filter replaced, multi-point check completed with 0 remarks.', badge: 'Service Record' },
      { date: '2024-06-20', title: 'Michelin Pilot Sport 4S Upgrade', desc: 'Rear tyres replaced as scheduled maintenance at authorized dealer.', badge: 'Tire Service' },
      { date: '2025-02-18', title: 'Revault 150-Point Certification', desc: 'Passed comprehensive physical & OBD diagnostics with 98/100 score.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-901',
      name: 'Marcus Vance',
      type: 'VERIFIED_OWNER',
      rating: 4.95,
      reviewCount: 8,
      verifiedSince: '2021',
      city: 'San Francisco, CA',
      phoneMasked: '+1 (415) •••-4912'
    },
    status: 'ACTIVE',
    featured: true,
    listedAt: '2025-02-19T10:00:00Z'
  },
  {
    id: 'rv-car-102',
    make: 'BMW',
    model: 'M3 Competition',
    variant: '3.0L S58 Twin-Turbo xDrive',
    year: 2023,
    price: 76900,
    originalMsrp: 88000,
    kmDriven: 18400,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    exteriorColor: 'Isle of Man Green',
    exteriorColorHex: '#1B4D3E',
    interiorColor: 'Kyalami Orange / Black Carbon',
    location: 'Austin, TX',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 97,
    images: {
      hero: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1580274455191-1c62238fa523?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '2993 cc, Twin-Power Turbo S58 Inline-6',
      powerHp: 503,
      torqueNm: 650,
      acceleration0to100: '3.4 sec',
      topSpeedKmh: 290,
      drivetrain: 'M xDrive Intelligent All-Wheel Drive',
      fuelEfficiency: '9.8 km/l',
      seatingCapacity: 5,
      bootSpaceLiters: 480,
      fuelTankCapacity: 59
    },
    trustData: {
      vin: 'WBA33AY08PFP84120',
      registrationNumber: 'TX-503-M3C',
      rtoLocation: 'Austin Travis County DMV',
      registrationDate: '2023-01-20',
      insuranceValidTill: '2026-03-15',
      insuranceType: 'Comprehensive Bumper-to-Bumper',
      roadTaxStatus: 'Lifetime Paid',
      hypothecationStatus: 'None (Clear Title)',
      pucValidTill: '2026-09-10'
    },
    inspectionReport: {
      overallScore: 97,
      totalPointsChecked: 150,
      passedPoints: 147,
      attentionPoints: 3,
      failedPoints: 0,
      inspectionDate: '2025-02-15',
      certifiedBy: 'Senior Inspector David Vance (ID #RV-3110)',
      obdStatus: 'PASS - Zero ECU faults or boost anomalies',
      tyreTreadDepths: {
        frontLeft: 6.2,
        frontRight: 6.2,
        rearLeft: 5.9,
        rearRight: 5.9,
        status: 'VERY GOOD (75% tread remaining)'
      },
      brakePadWear: {
        frontPads: 82,
        rearPads: 80,
        rotors: 'M Compound cross-drilled, clean'
      },
      categories: [
        {
          name: 'Engine & Powertrain',
          score: 100,
          items: [
            { label: 'S58 Twin Monoscroll Turbos & Chargepipe', status: 'PASS', notes: 'Factory clamps sealed, zero blowby' },
            { label: '8-Speed M Steptronic Transmission Drivelogic', status: 'PASS', notes: 'Rapid hydraulic response, 0 lag' }
          ]
        },
        {
          name: 'Suspension & Chassis',
          score: 96,
          items: [
            { label: 'Adaptive M Suspension & Strut Tower Braces', status: 'PASS', notes: 'Carbon fiber strut brace torqued to OEM spec' },
            { label: 'M Sport Differential Lock Engagement', status: 'PASS', notes: 'Torque vectoring clutch locks smoothly' }
          ]
        },
        {
          name: 'Body Structure & Paint',
          score: 96,
          items: [
            { label: 'Carbon Fiber Reinforced Plastic (CFRP) Roof', status: 'PASS', notes: 'UV clearcoat in flawless condition' },
            { label: 'Side Skirt Stone Chip Protection Film', status: 'ATTENTION', notes: 'Front PPF edge shows minor air bubble (PPF only)' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2023-01-20', title: 'Vehicle First Registered', desc: 'Delivered new from BMW of Austin.', badge: '1st Owner' },
      { date: '2023-03-05', title: '1,200-Mile M Break-In Service', desc: 'Differential fluid, engine oil replaced under BMW Ultimate Care.', badge: 'Official M Service' },
      { date: '2024-02-12', title: '15,000 km Scheduled Service', desc: 'Spark plugs inspected, brake fluid flushed.', badge: 'Service Record' },
      { date: '2025-02-15', title: 'Revault 150-Point Certification', desc: 'Inspected and certified for direct marketplace listing.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-902',
      name: 'Apex Heritage Motors',
      type: 'CERTIFIED_DEALER',
      rating: 4.88,
      reviewCount: 34,
      verifiedSince: '2019',
      city: 'Austin, TX',
      phoneMasked: '+1 (512) •••-8820'
    },
    status: 'ACTIVE',
    featured: true,
    listedAt: '2025-02-16T14:30:00Z'
  },
  {
    id: 'rv-car-103',
    make: 'Tesla',
    model: 'Model 3 Performance',
    variant: 'Dual Motor AWD 82 kWh',
    year: 2023,
    price: 41200,
    originalMsrp: 54000,
    kmDriven: 21500,
    fuelType: 'Electric',
    transmission: 'Automatic',
    bodyType: 'Electric Sedan',
    exteriorColor: 'Stealth Grey',
    exteriorColorHex: '#474D52',
    interiorColor: 'White Vegan Leather / Carbon',
    location: 'Seattle, WA',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 99,
    images: {
      hero: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1571987502227-9231b837d92a?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1558441719-2169600e1233?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: 'Permanent Magnet + Induction Dual Electric Motors',
      powerHp: 450,
      torqueNm: 639,
      acceleration0to100: '3.1 sec',
      topSpeedKmh: 261,
      drivetrain: 'All-Wheel Drive (Dual Motor)',
      fuelEfficiency: '507 km range (EPA / WLTP)',
      seatingCapacity: 5,
      bootSpaceLiters: 561,
      fuelTankCapacity: 82 // kWh battery
    },
    trustData: {
      vin: '5YJ3E1EB9PF789201',
      registrationNumber: 'WA-303-EV',
      rtoLocation: 'Seattle King County Licensing',
      registrationDate: '2023-03-10',
      insuranceValidTill: '2026-04-01',
      insuranceType: 'Comprehensive EV Zero-Dep',
      roadTaxStatus: 'Exempt / Lifetime Paid',
      hypothecationStatus: 'None (Clean Title)',
      pucValidTill: 'Exempt (Zero Emissions)'
    },
    inspectionReport: {
      overallScore: 99,
      totalPointsChecked: 150,
      passedPoints: 150,
      attentionPoints: 0,
      failedPoints: 0,
      inspectionDate: '2025-02-14',
      certifiedBy: 'EV Specialist Rachel Green (ID #RV-EV09)',
      obdStatus: 'PASS - High Voltage Battery State of Health at 97.4%',
      tyreTreadDepths: {
        frontLeft: 6.5,
        frontRight: 6.5,
        rearLeft: 6.3,
        rearRight: 6.3,
        status: 'EXCELLENT (Pirelli P-Zero Elect)'
      },
      brakePadWear: {
        frontPads: 94, // Regen braking minimizes pad wear!
        rearPads: 95,
        rotors: 'Like new condition'
      },
      categories: [
        {
          name: 'High Voltage Battery & Inverter',
          score: 100,
          items: [
            { label: 'HV Battery Pack Cell Voltage Deviation', status: 'PASS', notes: 'Max delta 0.007V between modules (Optimal)' },
            { label: 'Supercharging Heat Pump & Glycol Loop', status: 'PASS', notes: 'Thermal management operates within 1.5 deg target' },
            { label: 'Dual Inverter Silicon Carbide (SiC) MOSFETs', status: 'PASS', notes: '0 insulation resistance faults' }
          ]
        },
        {
          name: 'Autopilot & Hardware 4 Sensors',
          score: 100,
          items: [
            { label: '8 High-Definition Camera Calibrations', status: 'PASS', notes: 'Full pitch/yaw alignment verified' },
            { label: 'Ultra-sonic & Drive Computer HW4', status: 'PASS', notes: 'Zero MCU reset logs or frame drops' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2023-03-10', title: 'Vehicle First Delivered', desc: 'Direct delivery from Tesla Seattle Showroom.', badge: '1st Owner' },
      { date: '2024-04-01', title: 'Cabin Air HEPA Filter & Tire Rotation', desc: 'Completed via Tesla Mobile Service.', badge: 'Mobile Service' },
      { date: '2025-02-14', title: 'Revault EV 150-Point Certified', desc: 'Passed all high-voltage diagnostic tests.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-903',
      name: 'Elena Rostova',
      type: 'VERIFIED_OWNER',
      rating: 5.0,
      reviewCount: 4,
      verifiedSince: '2023',
      city: 'Seattle, WA',
      phoneMasked: '+1 (206) •••-9931'
    },
    status: 'ACTIVE',
    featured: false,
    listedAt: '2025-02-17T09:15:00Z'
  },
  {
    id: 'rv-car-104',
    make: 'Toyota',
    model: 'RAV4 Prime Hybrid',
    variant: '2.5L Plug-in Hybrid AWD XSE',
    year: 2022,
    price: 33800,
    originalMsrp: 44000,
    kmDriven: 28500,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    bodyType: 'SUV',
    exteriorColor: 'Blizzard Pearl / Black Roof',
    exteriorColorHex: '#F0EFEA',
    interiorColor: 'Black SofTex with Red Accents',
    location: 'San Francisco, CA',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 96,
    images: {
      hero: 'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '2.5L Dynamic Force 4-Cyl + Hybrid Electric Motors',
      powerHp: 302,
      torqueNm: 390,
      acceleration0to100: '5.7 sec',
      topSpeedKmh: 190,
      drivetrain: 'Electronic On-Demand All-Wheel Drive (E-Four)',
      fuelEfficiency: '21.5 km/l (combined hybrid)',
      seatingCapacity: 5,
      bootSpaceLiters: 580,
      fuelTankCapacity: 55
    },
    trustData: {
      vin: 'JTMAB3FV9ND018742',
      registrationNumber: 'CA-771-TOY',
      rtoLocation: 'San Francisco DMV',
      registrationDate: '2022-06-18',
      insuranceValidTill: '2026-06-15',
      insuranceType: 'Comprehensive Zero-Dep',
      roadTaxStatus: 'Lifetime Paid',
      hypothecationStatus: 'None (Bank NOC Clear)',
      pucValidTill: '2026-08-12'
    },
    inspectionReport: {
      overallScore: 96,
      totalPointsChecked: 150,
      passedPoints: 146,
      attentionPoints: 4,
      failedPoints: 0,
      inspectionDate: '2025-02-10',
      certifiedBy: 'Senior Inspector Liam Chen (ID #RV-1088)',
      obdStatus: 'PASS - Hybrid Synergy Drive Battery Health 96%',
      tyreTreadDepths: {
        frontLeft: 5.8,
        frontRight: 5.8,
        rearLeft: 5.6,
        rearRight: 5.6,
        status: 'GOOD (65% tread remaining)'
      },
      brakePadWear: {
        frontPads: 86,
        rearPads: 84,
        rotors: 'Clean, factory thickness'
      },
      categories: [
        {
          name: 'Hybrid Drivetrain & e-CVT',
          score: 100,
          items: [
            { label: 'e-CVT Planetary Gear Splitter & Motor Generator', status: 'PASS', notes: 'Seamless transition between EV and ICE' },
            { label: 'Plug-in 18.1 kWh Traction Battery Balancing', status: 'PASS', notes: 'Charges to full 68 km pure electric range' }
          ]
        },
        {
          name: 'Suspension, Brakes & Underbody',
          score: 94,
          items: [
            { label: 'MacPherson Strut & Multi-Link Rear Suspension', status: 'PASS', notes: 'Solid damping, no bushing play' },
            { label: 'Undercarriage Aerodynamic Underbody Shields', status: 'ATTENTION', notes: 'Minor road grime on plastic undertray (Cleaned)' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2022-06-18', title: 'Vehicle First Delivered', desc: 'Purchased from Toyota San Francisco.', badge: '1st Owner' },
      { date: '2023-07-12', title: '15,000 km Hybrid Health Check', desc: 'Hybrid battery diagnostic certificate issued.', badge: 'Toyota Care' },
      { date: '2024-08-05', title: '30,000 km Scheduled Service', desc: 'Brake fluid flushed, cabin filters replaced.', badge: 'Service Record' },
      { date: '2025-02-10', title: 'Revault 150-Point Certified', desc: 'Passed inspection with 96/100 score.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-904',
      name: 'Bay Area Green Wheels',
      type: 'CERTIFIED_DEALER',
      rating: 4.92,
      reviewCount: 48,
      verifiedSince: '2018',
      city: 'San Francisco, CA',
      phoneMasked: '+1 (415) •••-7711'
    },
    status: 'ACTIVE',
    featured: false,
    listedAt: '2025-02-11T11:00:00Z'
  },
  {
    id: 'rv-car-105',
    make: 'Mercedes-Benz',
    model: 'C300 AMG Line',
    variant: '2.0L Turbo 4MATIC Mild-Hybrid (W206)',
    year: 2022,
    price: 43500,
    originalMsrp: 58000,
    kmDriven: 24800,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    exteriorColor: 'Obsidian Black Metallic',
    exteriorColorHex: '#18181A',
    interiorColor: 'Saddle Brown Artico Leather',
    location: 'New York, NY',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 97,
    images: {
      hero: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1597687210367-a4915552d890?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '1999 cc, Turbocharged Inline-4 with 48V EQ Boost',
      powerHp: 255,
      torqueNm: 400,
      acceleration0to100: '5.9 sec',
      topSpeedKmh: 245,
      drivetrain: '4MATIC Permanent All-Wheel Drive',
      fuelEfficiency: '13.4 km/l',
      seatingCapacity: 5,
      bootSpaceLiters: 455,
      fuelTankCapacity: 66
    },
    trustData: {
      vin: 'W1KZF8EB9NA129844',
      registrationNumber: 'NY-300-BENZ',
      rtoLocation: 'Manhattan DMV New York',
      registrationDate: '2022-09-14',
      insuranceValidTill: '2026-08-30',
      insuranceType: 'Comprehensive Zero-Dep',
      roadTaxStatus: 'Lifetime Paid',
      hypothecationStatus: 'None (Clean Title)',
      pucValidTill: '2026-07-25'
    },
    inspectionReport: {
      overallScore: 97,
      totalPointsChecked: 150,
      passedPoints: 147,
      attentionPoints: 3,
      failedPoints: 0,
      inspectionDate: '2025-02-12',
      certifiedBy: 'Chief Inspector David Vance (ID #RV-3110)',
      obdStatus: 'PASS - MBUX System & 48V Starter-Generator 100%',
      tyreTreadDepths: {
        frontLeft: 6.0,
        frontRight: 6.0,
        rearLeft: 5.8,
        rearRight: 5.8,
        status: 'VERY GOOD (70% tread remaining)'
      },
      brakePadWear: {
        frontPads: 85,
        rearPads: 82,
        rotors: 'Clean, no lip'
      },
      categories: [
        {
          name: 'Engine & 48V Mild-Hybrid System',
          score: 100,
          items: [
            { label: 'ISG (Integrated Starter Generator) Glide Assist', status: 'PASS', notes: 'Instant restart and boost verified' },
            { label: '9G-Tronic Automatic Transmission Shifts', status: 'PASS', notes: 'Silky smooth gear shifts' }
          ]
        },
        {
          name: 'Interior & MBUX Screen Tech',
          score: 97,
          items: [
            { label: '11.9-inch Portrait Center Screen & Fingerprint Sensor', status: 'PASS', notes: 'Bright, scratch-free OLED panel' },
            { label: 'Panoramic Sunroof Roller Blind Mechanism', status: 'ATTENTION', notes: 'Lubrication applied to track rails during inspection' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2022-09-14', title: 'Vehicle First Delivered', desc: 'Purchased from Mercedes-Benz of Manhattan.', badge: '1st Owner' },
      { date: '2023-10-10', title: 'Service A Completed', desc: 'Synthetic oil, cabin pollen filter replaced.', badge: 'Service A' },
      { date: '2024-11-04', title: 'Service B Completed', desc: 'Brake fluid flushed, spark plugs checked.', badge: 'Service B' },
      { date: '2025-02-12', title: 'Revault 150-Point Certified', desc: 'Passed inspection with 97/100 score.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-905',
      name: 'Julian Montgomery',
      type: 'VERIFIED_OWNER',
      rating: 4.96,
      reviewCount: 11,
      verifiedSince: '2020',
      city: 'New York, NY',
      phoneMasked: '+1 (212) •••-4390'
    },
    status: 'ACTIVE',
    featured: true,
    listedAt: '2025-02-13T16:00:00Z'
  },
  {
    id: 'rv-car-106',
    make: 'Hyundai',
    model: 'Ioniq 5 AWD',
    variant: 'Long Range 72.6 kWh Dual Motor',
    year: 2023,
    price: 36900,
    originalMsrp: 49000,
    kmDriven: 16800,
    fuelType: 'Electric',
    transmission: 'Automatic',
    bodyType: 'Crossover',
    exteriorColor: 'Cyber Gray Metallic',
    exteriorColorHex: '#8C9298',
    interiorColor: 'Dark Teal / Dove Gray Eco-Leather',
    location: 'Seattle, WA',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 98,
    images: {
      hero: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1558441719-2169600e1233?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '800V E-GMP Architecture Dual High-Power Motors',
      powerHp: 305,
      torqueNm: 605,
      acceleration0to100: '5.1 sec',
      topSpeedKmh: 185,
      drivetrain: 'HTRAC All-Wheel Drive',
      fuelEfficiency: '481 km range (WLTP)',
      seatingCapacity: 5,
      bootSpaceLiters: 527,
      fuelTankCapacity: 72.6
    },
    trustData: {
      vin: 'KMHK381F9PU094812',
      registrationNumber: 'WA-505-ION',
      rtoLocation: 'Seattle Downtown Licensing',
      registrationDate: '2023-04-18',
      insuranceValidTill: '2026-05-20',
      insuranceType: 'Comprehensive Zero-Dep EV',
      roadTaxStatus: 'Exempt / Lifetime Paid',
      hypothecationStatus: 'None (Clean Title)',
      pucValidTill: 'Exempt (Zero Emissions)'
    },
    inspectionReport: {
      overallScore: 98,
      totalPointsChecked: 150,
      passedPoints: 148,
      attentionPoints: 2,
      failedPoints: 0,
      inspectionDate: '2025-02-17',
      certifiedBy: 'EV Specialist Rachel Green (ID #RV-EV09)',
      obdStatus: 'PASS - 800V Ultra-Fast DC charging verified up to 230 kW',
      tyreTreadDepths: {
        frontLeft: 6.6,
        frontRight: 6.6,
        rearLeft: 6.4,
        rearRight: 6.4,
        status: 'EXCELLENT (Michelin Primacy 4 EV)'
      },
      brakePadWear: {
        frontPads: 96,
        rearPads: 96,
        rotors: 'Mint'
      },
      categories: [
        {
          name: 'Battery & 800V Fast Charging',
          score: 100,
          items: [
            { label: 'E-GMP High Voltage Battery Health', status: 'PASS', notes: 'SOH at 98.6%, 10-80% charge in 18 mins benchmarked' },
            { label: 'V2L (Vehicle-to-Load) 3.6kW Power Output', status: 'PASS', notes: 'Exterior & Interior 230V sockets tested' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2023-04-18', title: 'Vehicle First Delivered', desc: 'Purchased from Hyundai Seattle.', badge: '1st Owner' },
      { date: '2024-05-15', title: 'Annual EV Multi-Point Inspection', desc: 'Inverter coolant level tested, software updated.', badge: 'Service Record' },
      { date: '2025-02-17', title: 'Revault 150-Point Certified', desc: 'Certified with 98/100 rating.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-906',
      name: 'Northwest Electric Hub',
      type: 'CERTIFIED_DEALER',
      rating: 4.90,
      reviewCount: 22,
      verifiedSince: '2021',
      city: 'Seattle, WA',
      phoneMasked: '+1 (206) •••-6421'
    },
    status: 'ACTIVE',
    featured: false,
    listedAt: '2025-02-18T12:00:00Z'
  },
  {
    id: 'rv-car-107',
    make: 'Honda',
    model: 'Civic Type R',
    variant: '2.0L VTEC Turbo Manual (FL5)',
    year: 2023,
    price: 41800,
    originalMsrp: 45000,
    kmDriven: 11200,
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'Hatchback',
    exteriorColor: 'Championship White',
    exteriorColorHex: '#F6F6F2',
    interiorColor: 'Type R Red Suede / Alcantara',
    location: 'Austin, TX',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 99,
    images: {
      hero: 'https://images.unsplash.com/photo-1590362891988-f77804703088?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '1996 cc, K20C1 Turbocharged VTEC Inline-4',
      powerHp: 315,
      torqueNm: 420,
      acceleration0to100: '5.2 sec',
      topSpeedKmh: 275,
      drivetrain: 'Front-Wheel Drive with Helical LSD',
      fuelEfficiency: '11.8 km/l',
      seatingCapacity: 4,
      bootSpaceLiters: 410,
      fuelTankCapacity: 47
    },
    trustData: {
      vin: 'JHMFL5H47PX003912',
      registrationNumber: 'TX-315-CTR',
      rtoLocation: 'Austin Travis County DMV',
      registrationDate: '2023-05-02',
      insuranceValidTill: '2026-06-10',
      insuranceType: 'Comprehensive Zero-Dep',
      roadTaxStatus: 'Lifetime Paid',
      hypothecationStatus: 'None (Clean Title)',
      pucValidTill: '2026-10-15'
    },
    inspectionReport: {
      overallScore: 99,
      totalPointsChecked: 150,
      passedPoints: 150,
      attentionPoints: 0,
      failedPoints: 0,
      inspectionDate: '2025-02-16',
      certifiedBy: 'Chief Inspector David Vance (ID #RV-3110)',
      obdStatus: 'PASS - Zero rev-limiter overspeed codes recorded in ECU',
      tyreTreadDepths: {
        frontLeft: 6.7,
        frontRight: 6.7,
        rearLeft: 6.9,
        rearRight: 6.9,
        status: 'EXCELLENT (Michelin Pilot Sport 4S)'
      },
      brakePadWear: {
        frontPads: 90,
        rearPads: 92,
        rotors: 'Two-piece Brembo, factory spec'
      },
      categories: [
        {
          name: 'Engine, Gearbox & Rev-Match',
          score: 100,
          items: [
            { label: '6-Speed Short-Throw Manual with Auto-Blip Rev Match', status: 'PASS', notes: 'Crisp mechanical engagement, synchros pristine' },
            { label: 'Helical Limited-Slip Differential (LSD)', status: 'PASS', notes: 'Locks evenly during cornering load test' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2023-05-02', title: 'Vehicle Delivered New', desc: 'Single enthusiast owner, strictly garaged.', badge: '1st Owner' },
      { date: '2024-05-10', title: 'First Annual Service (8,000 km)', desc: 'Motul 300V oil change, OEM oil filter.', badge: 'Service Record' },
      { date: '2025-02-16', title: 'Revault 150-Point Certified', desc: 'Flawless 99/100 score.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-907',
      name: 'Cole Remington',
      type: 'VERIFIED_OWNER',
      rating: 5.0,
      reviewCount: 6,
      verifiedSince: '2022',
      city: 'Austin, TX',
      phoneMasked: '+1 (512) •••-3319'
    },
    status: 'ACTIVE',
    featured: true,
    listedAt: '2025-02-17T18:00:00Z'
  },
  {
    id: 'rv-car-108',
    make: 'Mahindra',
    model: 'Thar 4x4 Hard Top LX',
    variant: '2.2L mHawk Diesel Automatic 4WD',
    year: 2022,
    price: 18200,
    originalMsrp: 23000,
    kmDriven: 31000,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'Off-roader',
    exteriorColor: 'Napoli Black',
    exteriorColorHex: '#1C1D21',
    interiorColor: 'All-Black Water-Resistant Trim',
    location: 'Mumbai, MH',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 95,
    images: {
      hero: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '2184 cc, mHawk 130 CRDe Turbo Diesel',
      powerHp: 130,
      torqueNm: 300,
      acceleration0to100: '10.8 sec',
      topSpeedKmh: 155,
      drivetrain: 'Shift-on-the-fly 4WD with Low Range (4L)',
      fuelEfficiency: '14.2 km/l',
      seatingCapacity: 4,
      bootSpaceLiters: 230,
      fuelTankCapacity: 57
    },
    trustData: {
      vin: 'MA1TA2MHKN108924',
      registrationNumber: 'MH-02-TH-4400',
      rtoLocation: 'Mumbai Andheri RTO (MH-02)',
      registrationDate: '2022-07-22',
      insuranceValidTill: '2026-07-15',
      insuranceType: 'Comprehensive 1-Yr Valid',
      roadTaxStatus: 'Lifetime Paid (Maharashtra)',
      hypothecationStatus: 'HDFC Bank Ltd (NOC In-hand)',
      pucValidTill: '2026-04-10'
    },
    inspectionReport: {
      overallScore: 95,
      totalPointsChecked: 150,
      passedPoints: 145,
      attentionPoints: 5,
      failedPoints: 0,
      inspectionDate: '2025-02-08',
      certifiedBy: 'Inspector Rajesh Verma (ID #RV-IN04)',
      obdStatus: 'PASS - 4x4 Transfer Case actuator & Mechanical Locking Diff OK',
      tyreTreadDepths: {
        frontLeft: 6.8,
        frontRight: 6.8,
        rearLeft: 6.6,
        rearRight: 6.6,
        status: 'EXCELLENT (Ceat Czar All-Terrain 255/65 R18)'
      },
      brakePadWear: {
        frontPads: 80,
        rearPads: 82,
        rotors: 'Clean'
      },
      categories: [
        {
          name: '4x4 Drivetrain & Suspension',
          score: 96,
          items: [
            { label: 'Transfer Case 2H / 4H / 4L Shift Verification', status: 'PASS', notes: 'Low range crawls smoothly at 4:1 crawl ratio' },
            { label: 'MLD (Mechanical Locking Differential) Engagement', status: 'PASS', notes: 'Rear differential locks at 100 RPM wheel speed differential' }
          ]
        },
        {
          name: 'Underbody & Roll Cage Integrity',
          score: 94,
          items: [
            { label: 'Steel Underbody Bash Plates & Fuel Tank Shield', status: 'PASS', notes: 'Solid protection, 0 heavy rock denting' },
            { label: 'Hardtop Seals & Water Ingress Check', status: 'ATTENTION', notes: 'Grommet seal conditioned to prevent long-term monsoon drip' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2022-07-22', title: 'Vehicle First Delivered', desc: 'Purchased from NBS Mahindra Mumbai.', badge: '1st Owner' },
      { date: '2023-08-10', title: '15,000 km Periodic Service', desc: 'Diesel fuel filter, engine oil replaced.', badge: 'Mahindra Authorized' },
      { date: '2024-09-02', title: '30,000 km Major Service', desc: 'Transfer case fluid changed, wheel alignment done.', badge: 'Service Record' },
      { date: '2025-02-08', title: 'Revault 150-Point Certified', desc: 'Certified with 95/100 score.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-908',
      name: 'Rohan Deshmukh',
      type: 'VERIFIED_OWNER',
      rating: 4.85,
      reviewCount: 9,
      verifiedSince: '2022',
      city: 'Mumbai, MH',
      phoneMasked: '+91 98200 •••••'
    },
    status: 'ACTIVE',
    featured: false,
    listedAt: '2025-02-09T15:30:00Z'
  },
  {
    id: 'rv-car-109',
    make: 'Audi',
    model: 'RS5 Sportback',
    variant: '2.9L Twin-Turbo V6 Quattro',
    year: 2021,
    price: 59800,
    originalMsrp: 82000,
    kmDriven: 36200,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Coupe',
    exteriorColor: 'Nardo Grey',
    exteriorColorHex: '#7C8085',
    interiorColor: 'Black Fine Nappa Leather with Honeycomb Stitching',
    location: 'San Francisco, CA',
    ownerCount: 2,
    accidentHistory: 'MINOR_COSMETIC',
    verifiedBadge: true,
    inspectionScore: 93,
    images: {
      hero: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1597687210367-a4915552d890?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '2894 cc, Twin-Turbo 90-degree V6',
      powerHp: 444,
      torqueNm: 600,
      acceleration0to100: '3.9 sec',
      topSpeedKmh: 280,
      drivetrain: 'Quattro Permanent All-Wheel Drive with Sport Diff',
      fuelEfficiency: '10.5 km/l',
      seatingCapacity: 5,
      bootSpaceLiters: 465,
      fuelTankCapacity: 58
    },
    trustData: {
      vin: 'WAUBNAF53MA019283',
      registrationNumber: 'CA-RS5-SF',
      rtoLocation: 'San Francisco Bay DMV',
      registrationDate: '2021-08-11',
      insuranceValidTill: '2026-08-01',
      insuranceType: 'Comprehensive Policy',
      roadTaxStatus: 'Lifetime Paid',
      hypothecationStatus: 'None (Clean Title)',
      pucValidTill: '2026-06-20'
    },
    inspectionReport: {
      overallScore: 93,
      totalPointsChecked: 150,
      passedPoints: 142,
      attentionPoints: 8,
      failedPoints: 0,
      inspectionDate: '2025-02-05',
      certifiedBy: 'Chief Inspector Nathan Drake (ID #RV-4029)',
      obdStatus: 'PASS - Audi Drive Select & Dynamic Ride Control Calibrated',
      tyreTreadDepths: {
        frontLeft: 5.2,
        frontRight: 5.2,
        rearLeft: 5.0,
        rearRight: 5.0,
        status: 'GOOD (55% tread remaining)'
      },
      brakePadWear: {
        frontPads: 74,
        rearPads: 76,
        rotors: 'Wave design, minor surface scoring within safe limit'
      },
      categories: [
        {
          name: 'Engine & Turbocharger Boost',
          score: 97,
          items: [
            { label: 'Hot-V Twin Turbochargers & Intercooler Flow', status: 'PASS', notes: 'Wastegates seal tightly, no oil residue in intake' }
          ]
        },
        {
          name: 'Body Structure & Cosmetic Report',
          score: 90,
          items: [
            { label: 'Rear Right Quarter Panel Bumper Cosmetic Respray', status: 'ATTENTION', notes: 'Minor scratch touched up at certified body shop. Micron depth 180 (OEM is 120). 0 chassis or frame damage.' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2021-08-11', title: 'Vehicle First Delivered', desc: 'Purchased from Audi Palo Alto.', badge: '1st Owner' },
      { date: '2023-03-15', title: 'Transferred to 2nd Owner', desc: 'Acquired by current private owner.', badge: '2nd Owner' },
      { date: '2024-07-20', title: 'Major 30,000 km Audi Care Service', desc: 'Spark plugs, DRC fluid recharge, synthetic oil.', badge: 'Service Record' },
      { date: '2025-02-05', title: 'Revault 150-Point Certified', desc: 'Full mechanical clear, minor cosmetic notation documented.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-909',
      name: 'Veloce Prestige Autos',
      type: 'CERTIFIED_DEALER',
      rating: 4.87,
      reviewCount: 19,
      verifiedSince: '2019',
      city: 'San Francisco, CA',
      phoneMasked: '+1 (415) •••-8890'
    },
    status: 'ACTIVE',
    featured: false,
    listedAt: '2025-02-06T11:45:00Z'
  },
  {
    id: 'rv-car-110',
    make: 'Volkswagen',
    model: 'Golf R Mk8',
    variant: '2.0L TSI 4MOTION DSG',
    year: 2023,
    price: 39900,
    originalMsrp: 46000,
    kmDriven: 15600,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Hatchback',
    exteriorColor: 'Lapiz Blue Metallic',
    exteriorColorHex: '#1B3F8B',
    interiorColor: 'Titan Black Nappa Leather with Blue Accents',
    location: 'Seattle, WA',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 98,
    images: {
      hero: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1580274455191-1c62238fa523?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '1984 cc, EA888 Gen 4 Turbocharged 4-Cylinder',
      powerHp: 315,
      torqueNm: 400,
      acceleration0to100: '4.7 sec',
      topSpeedKmh: 270,
      drivetrain: '4MOTION with Torque Vectoring Rear Axle',
      fuelEfficiency: '12.4 km/l',
      seatingCapacity: 5,
      bootSpaceLiters: 381,
      fuelTankCapacity: 50
    },
    trustData: {
      vin: 'WVWZZZCD8PW091823',
      registrationNumber: 'WA-008-GLFR',
      rtoLocation: 'Seattle King County',
      registrationDate: '2023-02-14',
      insuranceValidTill: '2026-03-01',
      insuranceType: 'Comprehensive Zero-Dep',
      roadTaxStatus: 'Lifetime Paid',
      hypothecationStatus: 'None (Clean Title)',
      pucValidTill: '2026-09-15'
    },
    inspectionReport: {
      overallScore: 98,
      totalPointsChecked: 150,
      passedPoints: 148,
      attentionPoints: 2,
      failedPoints: 0,
      inspectionDate: '2025-02-11',
      certifiedBy: 'Chief Inspector David Vance (ID #RV-3110)',
      obdStatus: 'PASS - Drift Mode & Nürburgring Special Profile verified',
      tyreTreadDepths: {
        frontLeft: 6.4,
        frontRight: 6.4,
        rearLeft: 6.2,
        rearRight: 6.2,
        status: 'EXCELLENT (Bridgestone Potenza S005)'
      },
      brakePadWear: {
        frontPads: 88,
        rearPads: 90,
        rotors: 'Cross-drilled front discs, clean'
      },
      categories: [
        {
          name: 'EA888 Evo4 Engine & 7-Speed DSG',
          score: 100,
          items: [
            { label: 'Continental Turbocharger Wastegate Voltage', status: 'PASS', notes: 'Voltages aligned with factory map' },
            { label: 'Torque Vectoring Dual-Clutch Rear Differential', status: 'PASS', notes: 'Vectoring clutches engage within 20ms' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2023-02-14', title: 'Vehicle First Delivered', desc: 'Purchased from University VW Seattle.', badge: '1st Owner' },
      { date: '2024-03-01', title: '10,000 km Carefree Maintenance', desc: 'VW factory inspection, Castrol Edge oil flush.', badge: 'Service Record' },
      { date: '2025-02-11', title: 'Revault 150-Point Certified', desc: 'Pass with 98/100 score.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-910',
      name: 'Kai Lindqvist',
      type: 'VERIFIED_OWNER',
      rating: 4.94,
      reviewCount: 5,
      verifiedSince: '2022',
      city: 'Seattle, WA',
      phoneMasked: '+1 (206) •••-1899'
    },
    status: 'ACTIVE',
    featured: false,
    listedAt: '2025-02-12T08:30:00Z'
  },
  {
    id: 'rv-car-111',
    make: 'Tata',
    model: 'Nexon EV Empowered+',
    variant: '40.5 kWh Long Range Dual-Tone',
    year: 2023,
    price: 19400,
    originalMsrp: 24000,
    kmDriven: 14900,
    fuelType: 'Electric',
    transmission: 'Automatic',
    bodyType: 'SUV',
    exteriorColor: 'Intensi-Teal with White Roof',
    exteriorColorHex: '#1E4D58',
    interiorColor: 'Off-White Leatherette with Blue Accents',
    location: 'Bengaluru, KA',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 97,
    images: {
      hero: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1558441719-2169600e1233?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: 'Permanent Magnet Synchronous Motor (Ziptron Tech)',
      powerHp: 143,
      torqueNm: 250,
      acceleration0to100: '8.9 sec',
      topSpeedKmh: 150,
      drivetrain: 'Front-Wheel Drive',
      fuelEfficiency: '465 km certified range (ARAI)',
      seatingCapacity: 5,
      bootSpaceLiters: 350,
      fuelTankCapacity: 40.5
    },
    trustData: {
      vin: 'MAT620188PN091823',
      registrationNumber: 'KA-05-EV-9912',
      rtoLocation: 'Bengaluru Jayanagar RTO (KA-05)',
      registrationDate: '2023-06-25',
      insuranceValidTill: '2026-06-20',
      insuranceType: 'Comprehensive Zero-Dep EV',
      roadTaxStatus: 'Exempt (Karnataka EV Policy)',
      hypothecationStatus: 'None (Self-Financed Clean)',
      pucValidTill: 'Exempt (Zero Emission)'
    },
    inspectionReport: {
      overallScore: 97,
      totalPointsChecked: 150,
      passedPoints: 147,
      attentionPoints: 3,
      failedPoints: 0,
      inspectionDate: '2025-02-14',
      certifiedBy: 'EV Inspector Rajesh Verma (ID #RV-IN04)',
      obdStatus: 'PASS - LFP Battery SOH 98.2%, 0 cell imbalance',
      tyreTreadDepths: {
        frontLeft: 6.8,
        frontRight: 6.8,
        rearLeft: 6.7,
        rearRight: 6.7,
        status: 'EXCELLENT (Apollo Apterra EV)'
      },
      brakePadWear: {
        frontPads: 92,
        rearPads: 94,
        rotors: 'Pristine'
      },
      categories: [
        {
          name: 'Ziptron High Voltage System',
          score: 100,
          items: [
            { label: 'IP67 Liquid-Cooled LFP Battery Pack Seal', status: 'PASS', notes: 'Zero ingress, thermal coolant pump healthy' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2023-06-25', title: 'Vehicle First Delivered', desc: 'Purchased from Tata Motors Bengaluru.', badge: '1st Owner' },
      { date: '2024-07-02', title: '1-Year Free Service', desc: 'EV software update 2.1 applied, MCU updated.', badge: 'Service Record' },
      { date: '2025-02-14', title: 'Revault 150-Point Certified', desc: 'Certified with 97/100 score.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-911',
      name: 'Aditi Sundaram',
      type: 'VERIFIED_OWNER',
      rating: 4.98,
      reviewCount: 3,
      verifiedSince: '2023',
      city: 'Bengaluru, KA',
      phoneMasked: '+91 99800 •••••'
    },
    status: 'ACTIVE',
    featured: false,
    listedAt: '2025-02-15T10:00:00Z'
  },
  {
    id: 'rv-car-112',
    make: 'Honda',
    model: 'City ZX',
    variant: '1.5L i-VTEC CVT Sunroof',
    year: 2021,
    price: 14800,
    originalMsrp: 22000,
    kmDriven: 38400,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    exteriorColor: 'Radiant Red Metallic',
    exteriorColorHex: '#8B1E24',
    interiorColor: 'Beige / Black Dual-Tone Leather',
    location: 'Delhi NCR',
    ownerCount: 1,
    accidentHistory: 'CLEAN',
    verifiedBadge: true,
    inspectionScore: 94,
    images: {
      hero: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
      side: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      rear: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
      interior: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80',
      engine: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80',
      wheel: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80'
    },
    specs: {
      engine: '1498 cc, DOHC i-VTEC 4-Cylinder',
      powerHp: 121,
      torqueNm: 145,
      acceleration0to100: '10.2 sec',
      topSpeedKmh: 190,
      drivetrain: 'Front-Wheel Drive',
      fuelEfficiency: '18.4 km/l',
      seatingCapacity: 5,
      bootSpaceLiters: 506,
      fuelTankCapacity: 40
    },
    trustData: {
      vin: 'MAKGM665PN081294',
      registrationNumber: 'DL-08-CC-7890',
      rtoLocation: 'Delhi Mayur Vihar RTO (DL-08)',
      registrationDate: '2021-11-19',
      insuranceValidTill: '2026-11-10',
      insuranceType: 'Comprehensive Policy',
      roadTaxStatus: 'Lifetime Paid (Delhi)',
      hypothecationStatus: 'None (Clean Title)',
      pucValidTill: '2026-05-15'
    },
    inspectionReport: {
      overallScore: 94,
      totalPointsChecked: 150,
      passedPoints: 143,
      attentionPoints: 7,
      failedPoints: 0,
      inspectionDate: '2025-02-09',
      certifiedBy: 'Inspector Rajesh Verma (ID #RV-IN04)',
      obdStatus: 'PASS - VTEC Cam Profile & CVT fluid pressure optimal',
      tyreTreadDepths: {
        frontLeft: 5.4,
        frontRight: 5.4,
        rearLeft: 5.2,
        rearRight: 5.2,
        status: 'GOOD (60% tread life)'
      },
      brakePadWear: {
        frontPads: 78,
        rearPads: 80,
        rotors: 'Normal wear'
      },
      categories: [
        {
          name: 'Engine & CVT Transmission',
          score: 96,
          items: [
            { label: 'i-VTEC DOHC Cam Phasers & Ignition Coils', status: 'PASS', notes: 'Smooth idle, zero misfires' },
            { label: '7-Speed Stepped CVT Pulley & Belt', status: 'PASS', notes: 'Smooth acceleration, no rubber-band lag' }
          ]
        }
      ]
    },
    ownershipHistory: [
      { date: '2021-11-19', title: 'Vehicle First Delivered', desc: 'Purchased from Prime Honda Delhi.', badge: '1st Owner' },
      { date: '2023-01-10', title: '20,000 km Scheduled Service', desc: 'Engine oil, transmission CVT fluid inspected.', badge: 'Service Record' },
      { date: '2024-04-18', title: '30,000 km Service', desc: 'Air filter, AC disinfection, brake check.', badge: 'Service Record' },
      { date: '2025-02-09', title: 'Revault 150-Point Certified', desc: 'Certified with 94/100 score.', badge: 'Certified' }
    ],
    seller: {
      id: 'sel-912',
      name: 'Vikas Malhotra',
      type: 'VERIFIED_OWNER',
      rating: 4.89,
      reviewCount: 7,
      verifiedSince: '2021',
      city: 'Delhi NCR',
      phoneMasked: '+91 98110 •••••'
    },
    status: 'ACTIVE',
    featured: false,
    listedAt: '2025-02-10T14:10:00Z'
  }
];

// Apply curated model-specific images to each initial car
for (const car of INITIAL_CARS) {
  car.images = getModelImages(car.make, car.model);
}
