import { ServiceItem, Testimonial } from "./types";

export const CLINIC_INFO = {
  name: "The Hub Dental Practice Kampala",
  category: "Dental Clinic & Digital Health Center",
  rating: 4.8,
  reviewCount: 114,
  location: "Ham Shopping Mall, 3rd Floor, Kampala",
  address: "Plot 748, Ham Shopping Mall, Makerere Hill Road (Third Floor where the elevator stops), Kampala, Uganda",
  phone: "0779 101638",
  phoneDisplay: "0779 101638",
  whatsapp: "+256779101638",
  email: "info@thehubdental.com",
  openingTime: "9:00 AM",
  availability: "7 Days a Week",
  mapDirections: "Take the primary shopping complex elevator directly to the 3rd floor. Our doors are positioned immediately where the lift stops, avoiding any confusion with neighboring retail locations.",
};

export const CLINIC_SERVICES: ServiceItem[] = [
  {
    id: "serv-gen-1",
    title: "General & Restorative Care",
    category: "General",
    snomedCode: "401910008",
    shortDesc: "Routine checkups, high-strength composite fillings, and dental extractions in a gentle, anxiety-free setting.",
    longDesc: "General dentistry forms the cornerstone of sound oral health. At The Hub, Dr. Raymond Kakonge and team use biometric digital imaging to diagnose early decay, micro-cracks, and structural instability. Extractions and composite restorations are delivered under premium sterile conditions with local comfort protocols.",
    benefits: [
      "State-of-the-art diagnostic digital radiography",
      "Mercury-free, high-strength aesthetic composite fillings",
      "Completely pain-free extraction protocols with local block anesthesia",
      "Integrated digital health records for seamless multi-visit tracking"
    ],
    duration: "30 - 60 minutes",
    priceEst: "Routine diagnostics begin at UGX 60,000"
  },
  {
    id: "serv-cos-1",
    title: "Cosmetic Dentistry & Veneers",
    category: "Cosmetic",
    snomedCode: "371510000",
    shortDesc: "Professional laser whitening, high-precision dental veneers, and custom smile redesign blueprints.",
    longDesc: "Transform your smile with advanced cosmetic procedures tailored to your facial structure. Utilizing premium porcelain veneers and modern bleaching complexes, our cosmetic division designs high-impact, natural-looking tooth enhancements.",
    benefits: [
      "Immediate 5-shade lighter laser whitening sessions",
      "Ultra-thin ceramic and premium composites veneers",
      "Digital mockups to preview your treatment before starting",
      "Custom retention guides for lasting results"
    ],
    duration: "45 - 90 minutes",
    priceEst: "Laser teeth whitening from UGX 350,000"
  },
  {
    id: "serv-em-1",
    title: "Emergency Dental Care",
    category: "Emergency",
    snomedCode: "387652009",
    shortDesc: "Immediate relief for severe tooth pain, root canal interventions, and dental trauma management. Open 7 days.",
    longDesc: "Dental emergencies don't wait, and neither do we. Our team features on-call emergency clinicians ready to treat severe pulp swelling, knocked-out teeth, abscess draining, and fractured jaw dental support. Located on Ham Shopping Mall's 3rd floor directly off the lift.",
    benefits: [
      "Same-day pain relief sessions and pulp extirpations",
      "7 Days a week availability with instant priority walk-in support",
      "Immediate root canal therapy (endodontics) for acute tooth abscess",
      "Stabilization of chipped or structurally loose teeth"
    ],
    duration: "45 - 75 minutes",
    priceEst: "Emergency triages are prioritized"
  },
  {
    id: "serv-prev-1",
    title: "Preventive Care & Therapy",
    category: "Preventive",
    snomedCode: "359671007",
    shortDesc: "Scaling & polishing, periodontal maintenance, fluoride defense coatings, and toddler dental training.",
    longDesc: "Protect your dental health from gum-destroying sub-gingival plaque and calculus. Scaling and polishing uses advanced ultrasonic instruments to blast away tough stains and hard tartar buildup that normal toothbrushes can't touch, followed by protective enamel sealing.",
    benefits: [
      "Ultrasonic tartar cavitation and precision stain polishing",
      "Periodontal gum depth screenings to proactively check gingivitis",
      "High-concentration dental fluoride enamel coatings",
      "Personalized oral microflora care plans"
    ],
    duration: "30 - 45 minutes",
    priceEst: "Ultrasonic scaling from UGX 150,000"
  },
  {
    id: "serv-rc-1",
    title: "Root Canal Treatment",
    category: "General",
    snomedCode: "52220009",
    shortDesc: "Advanced endodontic therapy to eliminate deep infection, save the natural tooth, and eliminate severe pain in a single session.",
    longDesc: "Root canal therapy at The Hub uses rotary endodontic instruments and digital apex locators to clean, shape, and seal infected root canals. The procedure is performed under maximum comfort local anesthesia, and the tooth is restored with a high-strength crown post-treatment.",
    benefits: [
      "Single-visit root canal completion in most cases",
      "Completely pain-free under precision anesthesia",
      "Natural tooth preservation — avoid extraction",
      "Post-treatment ceramic crown placement available"
    ],
    duration: "60 - 90 minutes",
    priceEst: "Root canal from UGX 250,000"
  },
  {
    id: "serv-orth-1",
    title: "Orthodontic Alignment",
    category: "Cosmetic",
    snomedCode: "276319003",
    shortDesc: "Professional dental braces and clear aligner systems to correct misaligned teeth, bite issues, and crowded dentition.",
    longDesc: "Our orthodontic program offers both traditional metal braces and modern clear aligners for teenagers and adults. Treatment begins with a comprehensive bite analysis and digital impressions to design a personalised tooth movement plan monitored over the course of treatment.",
    benefits: [
      "Digital treatment simulation before starting",
      "Ceramic and metal brace options available",
      "Regular clinical review appointments included",
      "Retainer fabrication at end of treatment"
    ],
    duration: "12 - 24 months (ongoing)",
    priceEst: "Orthodontic consultation from UGX 100,000"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    author: "Kato Ivan",
    rating: 5,
    date: "1 week ago",
    text: "The best dental team in Kampala! I went in with severe tooth throbbing on a Sunday afternoon. While other clinics were closed, The Hub was open on the 3rd floor of Ham Mall. The root canal treatment was virtually pain-free and extremely professional.",
    verified: true
  },
  {
    id: "rev-2",
    author: "Najjuma Fiona",
    rating: 5,
    date: "3 weeks ago",
    text: "Getting there is so easy—you just take the elevator from Ham Shopping Mall and it opens directly at their reception door! Beautiful view, clean teal aesthetics, and friendly staff. Scaling and polishing left my teeth feeling incredibly clean.",
    verified: true
  },
  {
    id: "rev-3",
    author: "Okot Ronald",
    rating: 5,
    date: "1 month ago",
    text: "Awesome medical tech! They actually show you your dental scans on the monitor right in front of you. Dr. Raymond took his time to explain the FHIR integration option in my patient profile, meaning my medical files are highly portable. 5 stars easily.",
    verified: true
  },
  {
    id: "rev-4",
    author: "Dr. Catherine Alalo",
    rating: 5,
    date: "2 months ago",
    text: "As a health practitioner, I am extremely particular about sterilization and clinical documentation. The Hub Dental Practice meets the highest international medical hygiene standards. Clean, compliant digital systems and expert clinical execution.",
    verified: true
  }
];
