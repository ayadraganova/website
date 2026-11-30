// Hier trägst du alle Orte ein, an denen du schon warst (Texte auf Englisch).
// Die Einträge unten sind nur BEISPIELE – ersetze sie durch deine echten Reisen.
//
// lat / lng: Koordinaten (z.B. bei Google Maps Rechtsklick auf den Ort -> Zahlen anklicken)
// date:      frei formulierbar, z.B. "Spring 2024"
// image:     optional, Pfad zu einem Foto, z.B. "images/paris.jpg"
// text:      dein Reisebericht (Absätze mit \n\n trennen)
// instagram: optional, Links zu öffentlichen Posts oder Reels, erscheinen im Bericht:
//            instagram: ["https://www.instagram.com/p/ABC123/", "https://www.instagram.com/reel/XYZ789/"]

const places = [
  {
    "name": "Tallinn",
    "country": "Estonia",
    "lat": 59.437,
    "lng": 24.7536,
    "date": "2026",
    "title": "Postcards from Tallinn",
    "text": "Tallinn, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DgTRtG_DYbs/"
    ]
  },
  {
    "name": "Riga",
    "country": "Latvia",
    "lat": 56.9496,
    "lng": 24.1052,
    "date": "2026",
    "title": "Postcards from Riga",
    "text": "Riga, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DgLHUZ_DTLe/"
    ]
  },
  {
    "name": "Vilnius",
    "country": "Lithuania",
    "lat": 54.6872,
    "lng": 25.2797,
    "date": "2026",
    "title": "Postcards from Vilnius",
    "text": "Vilnius, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DgDY6gXDXX6/"
    ]
  },
  {
    "name": "Camogli",
    "country": "Italy",
    "lat": 44.35,
    "lng": 9.15,
    "date": "2026",
    "title": "Postcards from Camogli",
    "text": "Camogli, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DffJNl5DUJ-/"
    ]
  },
  {
    "name": "Crete",
    "country": "Greece",
    "lat": 35.2401,
    "lng": 24.8093,
    "date": "2026",
    "title": "Postcards from Crete",
    "text": "Crete, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DfDPLB5jdGs/"
    ]
  },
  {
    "name": "Cliffs of Moher & Galway",
    "country": "Ireland",
    "lat": 52.9715,
    "lng": -9.4309,
    "date": "2026",
    "title": "Postcards from Cliffs of Moher & Galway",
    "text": "Cliffs of Moher & Galway, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DewvAlAjYfm/"
    ]
  },
  {
    "name": "Dublin",
    "country": "Ireland",
    "lat": 53.3498,
    "lng": -6.2603,
    "date": "2026",
    "title": "Postcards from Dublin",
    "text": "Dublin, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DetemBJDeBw/"
    ]
  },
  {
    "name": "Barcelona",
    "country": "Spain",
    "lat": 41.3874,
    "lng": 2.1686,
    "date": "2026",
    "title": "Postcards from Barcelona",
    "text": "Barcelona, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DcjqV1VjbSx/"
    ]
  },
  {
    "name": "Stockholm",
    "country": "Sweden",
    "lat": 59.3293,
    "lng": 18.0686,
    "date": "2026",
    "title": "Postcards from Stockholm",
    "text": "Stockholm, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DYxW9JijR6M/"
    ]
  },
  {
    "name": "Copenhagen",
    "country": "Denmark",
    "lat": 55.6761,
    "lng": 12.5683,
    "date": "2026",
    "title": "Postcards from Copenhagen",
    "text": "Copenhagen, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DYkWuHzDWru/"
    ]
  },
  {
    "name": "Romania",
    "country": "Romania",
    "lat": 45.9432,
    "lng": 24.9668,
    "date": "2025 · 2026",
    "title": "Postcards from Romania",
    "text": "I've been to Romania more than once (2025, 2026). These are the moments I shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DEuZZeWMgBO/",
      "https://www.instagram.com/p/DYC0sPEDb8-/"
    ]
  },
  {
    "name": "Balchik",
    "country": "Bulgaria",
    "lat": 43.4258,
    "lng": 28.1667,
    "date": "2026",
    "title": "Postcards from Balchik",
    "text": "Balchik, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DX6-pTgDe7R/"
    ]
  },
  {
    "name": "Dominican Republic",
    "country": "Dominican Republic",
    "lat": 18.7357,
    "lng": -70.1627,
    "date": "2026",
    "title": "Postcards from Dominican Republic",
    "text": "Dominican Republic, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DTdbdMUjXIB/"
    ]
  },
  {
    "name": "Cartagena",
    "country": "Colombia",
    "lat": 10.391,
    "lng": -75.4794,
    "date": "2026",
    "title": "Postcards from Cartagena",
    "text": "Cartagena, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DTTHeDgDS-M/"
    ]
  },
  {
    "name": "Panama City",
    "country": "Panama",
    "lat": 8.9824,
    "lng": -79.5199,
    "date": "2026",
    "title": "Postcards from Panama City",
    "text": "Panama City, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DTOeugaDQEv/"
    ]
  },
  {
    "name": "Puerto Limón",
    "country": "Costa Rica",
    "lat": 9.9907,
    "lng": -83.036,
    "date": "2026",
    "title": "Postcards from Puerto Limón",
    "text": "Puerto Limón, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DTGtJSzCZvE/"
    ]
  },
  {
    "name": "Roatán",
    "country": "Honduras",
    "lat": 16.3239,
    "lng": -86.53,
    "date": "2026",
    "title": "Postcards from Roatán",
    "text": "Roatán, 2026. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DTDsAeAiU-9/"
    ]
  },
  {
    "name": "Belize City",
    "country": "Belize",
    "lat": 17.5046,
    "lng": -88.1962,
    "date": "2025",
    "title": "Postcards from Belize City",
    "text": "Belize City, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DS3RRvpDTpM/"
    ]
  },
  {
    "name": "Chichén Itzá",
    "country": "Mexico",
    "lat": 20.6843,
    "lng": -88.5678,
    "date": "2025",
    "title": "Postcards from Chichén Itzá",
    "text": "Chichén Itzá, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DSyCqs1iSSg/"
    ]
  },
  {
    "name": "Grand Cayman",
    "country": "Cayman Islands",
    "lat": 19.3133,
    "lng": -81.2546,
    "date": "2025",
    "title": "Postcards from Grand Cayman",
    "text": "Grand Cayman, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DSsQ270jbnQ/"
    ]
  },
  {
    "name": "Jamaica",
    "country": "Jamaica",
    "lat": 18.1096,
    "lng": -77.2975,
    "date": "2025",
    "title": "Postcards from Jamaica",
    "text": "Jamaica, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DSntlAajXXR/"
    ]
  },
  {
    "name": "London",
    "country": "United Kingdom",
    "lat": 51.5074,
    "lng": -0.1278,
    "date": "2025",
    "title": "Postcards from London",
    "text": "London, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DSZ0OXcDZHd/"
    ]
  },
  {
    "name": "Mauritius",
    "country": "Mauritius",
    "lat": -20.3484,
    "lng": 57.5522,
    "date": "2025",
    "title": "Postcards from Mauritius",
    "text": "Mauritius, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DRkdGbXDUJe/"
    ]
  },
  {
    "name": "Munich",
    "country": "Germany",
    "lat": 48.1351,
    "lng": 11.582,
    "date": "2025",
    "title": "Postcards from Munich",
    "text": "Munich, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DPF5cklCe63/"
    ]
  },
  {
    "name": "Germany",
    "country": "Germany",
    "lat": 51.1657,
    "lng": 10.4515,
    "date": "2025",
    "title": "Postcards from Germany",
    "text": "Germany, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DM8YKUmsSFm/"
    ]
  },
  {
    "name": "Qingdao",
    "country": "China",
    "lat": 36.0671,
    "lng": 120.3826,
    "date": "2024 · 2025",
    "title": "Postcards from Qingdao",
    "text": "I've been to Qingdao more than once (2024, 2025). These are the moments I shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DB3woJDNsaG/",
      "https://www.instagram.com/p/DMtClxmsNfm/"
    ]
  },
  {
    "name": "Xi'an",
    "country": "China",
    "lat": 34.3416,
    "lng": 108.9398,
    "date": "2025",
    "title": "Postcards from Xi'an",
    "text": "Xi'an, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DK4yryQNtUm/"
    ]
  },
  {
    "name": "Beijing",
    "country": "China",
    "lat": 39.9042,
    "lng": 116.4074,
    "date": "2025",
    "title": "Postcards from Beijing",
    "text": "Beijing, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DK0Ccc8TNEM/"
    ]
  },
  {
    "name": "Paris",
    "country": "France",
    "lat": 48.8566,
    "lng": 2.3522,
    "date": "2015 · 2016 · 2023 · 2025",
    "title": "Postcards from Paris",
    "text": "I've been to Paris more than once (2015, 2016, 2023, 2025). These are the moments I shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/zupNMdpr0n/",
      "https://www.instagram.com/p/BCIaJxQJr8o/",
      "https://www.instagram.com/p/C1Zj98Tt1mI/",
      "https://www.instagram.com/p/DKKdew7M8F-/"
    ]
  },
  {
    "name": "Dubrovnik",
    "country": "Croatia",
    "lat": 42.6507,
    "lng": 18.0944,
    "date": "2025",
    "title": "Postcards from Dubrovnik",
    "text": "Dubrovnik, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DJrub_jMyy3/"
    ]
  },
  {
    "name": "Sarajevo",
    "country": "Bosnia and Herzegovina",
    "lat": 43.8563,
    "lng": 18.4131,
    "date": "2025",
    "title": "Postcards from Sarajevo",
    "text": "Sarajevo, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DJHqueNMnn6/"
    ]
  },
  {
    "name": "Budapest",
    "country": "Hungary",
    "lat": 47.4979,
    "lng": 19.0402,
    "date": "2025",
    "title": "Postcards from Budapest",
    "text": "Budapest, 2025. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DI9X5s6s5yK/"
    ]
  },
  {
    "name": "Varna",
    "country": "Bulgaria",
    "lat": 43.2141,
    "lng": 27.9147,
    "date": "2024 · 2025",
    "title": "Postcards from Varna",
    "text": "I've been to Varna more than once (2024, 2025). These are the moments I shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/C2aWWXDsCQt/",
      "https://www.instagram.com/p/DFbA21lswSZ/"
    ]
  },
  {
    "name": "Garden Route",
    "country": "South Africa",
    "lat": -34.0,
    "lng": 22.8,
    "date": "2024",
    "title": "Postcards from Garden Route",
    "text": "Garden Route, 2024. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DDmFG3AtVrf/"
    ]
  },
  {
    "name": "Cape Town",
    "country": "South Africa",
    "lat": -33.9249,
    "lng": 18.4241,
    "date": "2024",
    "title": "Postcards from Cape Town",
    "text": "Cape Town, 2024. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DDiHcPtOv_d/"
    ]
  },
  {
    "name": "Wuxi",
    "country": "China",
    "lat": 31.4912,
    "lng": 120.3119,
    "date": "2024",
    "title": "Postcards from Wuxi",
    "text": "Wuxi, 2024. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DBRfQjwtrJg/"
    ]
  },
  {
    "name": "Chongqing",
    "country": "China",
    "lat": 29.563,
    "lng": 106.5516,
    "date": "2024",
    "title": "Postcards from Chongqing",
    "text": "Chongqing, 2024. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DBD-VMgtRls/"
    ]
  },
  {
    "name": "Chengdu",
    "country": "China",
    "lat": 30.5728,
    "lng": 104.0668,
    "date": "2024",
    "title": "Postcards from Chengdu",
    "text": "Chengdu, 2024. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DA5WhqqtCL5/"
    ]
  },
  {
    "name": "Slovakia",
    "country": "Slovakia",
    "lat": 48.669,
    "lng": 19.699,
    "date": "2024",
    "title": "Postcards from Slovakia",
    "text": "Slovakia, 2024. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/C8cekywt0Ty/"
    ]
  },
  {
    "name": "Prague",
    "country": "Czechia",
    "lat": 50.0755,
    "lng": 14.4378,
    "date": "2024",
    "title": "Postcards from Prague",
    "text": "Prague, 2024. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/C7kJUdnMrtR/"
    ]
  },
  {
    "name": "Palermo",
    "country": "Italy",
    "lat": 38.1157,
    "lng": 13.3615,
    "date": "2024",
    "title": "Postcards from Palermo",
    "text": "Palermo, 2024. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/C63notBs62h/"
    ]
  },
  {
    "name": "Tunisia",
    "country": "Tunisia",
    "lat": 33.8869,
    "lng": 9.5375,
    "date": "2024",
    "title": "Postcards from Tunisia",
    "text": "Tunisia, 2024. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/C2CZ-EJMlwt/"
    ]
  },
  {
    "name": "India",
    "country": "India",
    "lat": 20.5937,
    "lng": 78.9629,
    "date": "2023",
    "title": "Postcards from India",
    "text": "India, 2023. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/C031pruMrhb/"
    ]
  },
  {
    "name": "Mallorca",
    "country": "Spain",
    "lat": 39.6953,
    "lng": 3.0176,
    "date": "2023",
    "title": "Postcards from Mallorca",
    "text": "Mallorca, 2023. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/CxEYM3JtZLR/"
    ]
  },
  {
    "name": "Egypt",
    "country": "Egypt",
    "lat": 26.8206,
    "lng": 30.8025,
    "date": "2023",
    "title": "Postcards from Egypt",
    "text": "Egypt, 2023. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/CwDETaxs2QU/"
    ]
  },
  {
    "name": "Bulgaria",
    "country": "Bulgaria",
    "lat": 42.7339,
    "lng": 25.4858,
    "date": "2020",
    "title": "Postcards from Bulgaria",
    "text": "Bulgaria, 2020. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/CGF1c1ZljZO/"
    ]
  },
  {
    "name": "Dubai",
    "country": "United Arab Emirates",
    "lat": 25.1124,
    "lng": 55.139,
    "date": "2018",
    "title": "Postcards from Dubai",
    "text": "Dubai, 2018. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BoJdVEnHAZO/"
    ]
  },
  {
    "name": "Abu Dhabi",
    "country": "United Arab Emirates",
    "lat": 24.4539,
    "lng": 54.3773,
    "date": "2018",
    "title": "Postcards from Abu Dhabi",
    "text": "Abu Dhabi, 2018. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BiW6pEYAhyn/"
    ]
  },
  {
    "name": "Lisbon",
    "country": "Portugal",
    "lat": 38.7223,
    "lng": -9.1393,
    "date": "2018",
    "title": "Postcards from Lisbon",
    "text": "Lisbon, 2018. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BhZ1OUUgaj9/"
    ]
  },
  {
    "name": "Belgrade",
    "country": "Serbia",
    "lat": 44.7866,
    "lng": 20.4489,
    "date": "2018",
    "title": "Postcards from Belgrade",
    "text": "Belgrade, 2018. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/Bfu3WBxg2VM/"
    ]
  },
  {
    "name": "Amsterdam",
    "country": "Netherlands",
    "lat": 52.3676,
    "lng": 4.9041,
    "date": "2017",
    "title": "Postcards from Amsterdam",
    "text": "Amsterdam, 2017. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BYP1uy8HIC3/"
    ]
  },
  {
    "name": "Zermatt",
    "country": "Switzerland",
    "lat": 46.0207,
    "lng": 7.7491,
    "date": "2017",
    "title": "Postcards from Zermatt",
    "text": "Zermatt, 2017. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BVrsdODjfjb/"
    ]
  },
  {
    "name": "Pisa",
    "country": "Italy",
    "lat": 43.7228,
    "lng": 10.4017,
    "date": "2017",
    "title": "Postcards from Pisa",
    "text": "Pisa, 2017. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BT1pxYeDVTk/"
    ]
  },
  {
    "name": "Florence",
    "country": "Italy",
    "lat": 43.7696,
    "lng": 11.2558,
    "date": "2017",
    "title": "Postcards from Florence",
    "text": "Florence, 2017. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BTSM__Jjl40/"
    ]
  },
  {
    "name": "Rhine Falls",
    "country": "Switzerland",
    "lat": 47.6779,
    "lng": 8.615,
    "date": "2017",
    "title": "Postcards from Rhine Falls",
    "text": "Rhine Falls, 2017. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BSyo0WtDbFi/"
    ]
  },
  {
    "name": "Istanbul",
    "country": "Turkey",
    "lat": 41.0082,
    "lng": 28.9784,
    "date": "2017",
    "title": "Postcards from Istanbul",
    "text": "Istanbul, 2017. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BPKeI60h5bC/"
    ]
  },
  {
    "name": "Ephesus",
    "country": "Turkey",
    "lat": 37.9495,
    "lng": 27.3639,
    "date": "2017",
    "title": "Postcards from Ephesus",
    "text": "Ephesus, 2017. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BO2Lm6KhtLI/"
    ]
  },
  {
    "name": "Garching",
    "country": "Germany",
    "lat": 48.249,
    "lng": 11.651,
    "date": "2016",
    "title": "Postcards from Garching",
    "text": "Garching, 2016. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BNzvwMMBJY-/"
    ]
  },
  {
    "name": "Bali",
    "country": "Indonesia",
    "lat": -8.4095,
    "lng": 115.1889,
    "date": "2016",
    "title": "Postcards from Bali",
    "text": "Bali, 2016. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BJS9fIOhcaD/"
    ]
  },
  {
    "name": "Hong Kong",
    "country": "Hong Kong",
    "lat": 22.3193,
    "lng": 114.1694,
    "date": "2016",
    "title": "Postcards from Hong Kong",
    "text": "Hong Kong, 2016. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BI82lFthNx_/"
    ]
  },
  {
    "name": "Venice",
    "country": "Italy",
    "lat": 45.4408,
    "lng": 12.3155,
    "date": "2016",
    "title": "Postcards from Venice",
    "text": "Venice, 2016. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BG96Zu2Jr6f/"
    ]
  },
  {
    "name": "Arosa",
    "country": "Switzerland",
    "lat": 46.7822,
    "lng": 9.6773,
    "date": "2016",
    "title": "Postcards from Arosa",
    "text": "Arosa, 2016. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BCkwaOiJrwr/"
    ]
  },
  {
    "name": "Arles",
    "country": "France",
    "lat": 43.6767,
    "lng": 4.6278,
    "date": "2015",
    "title": "Postcards from Arles",
    "text": "Arles, 2015. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/7ph0S-Jr6G/"
    ]
  },
  {
    "name": "Pont du Gard",
    "country": "France",
    "lat": 43.9475,
    "lng": 4.5354,
    "date": "2015",
    "title": "Postcards from Pont du Gard",
    "text": "Pont du Gard, 2015. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/54lk_xpr2R/"
    ]
  },
  {
    "name": "Lyon",
    "country": "France",
    "lat": 45.764,
    "lng": 4.8357,
    "date": "2015",
    "title": "Postcards from Lyon",
    "text": "Lyon, 2015. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/5l5uztpr-H/"
    ]
  },
  {
    "name": "Provence",
    "country": "France",
    "lat": 43.9,
    "lng": 5.5,
    "date": "2015",
    "title": "Postcards from Provence",
    "text": "Provence, 2015. This is the moment I shared on Instagram.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/5EoSdNpr2C/"
    ]
  }
];

// Länder, in denen du warst, aber (noch) ohne Bericht. Sie werden auf der Karte pink
// und zählen zum Fortschritt. Englische Namen, z.B. "Italy", "Spain", "Greece", "USA".
const visitedCountries = [
  "Austria", "Croatia", "Finland", "Hong Kong", "Monaco", "Morocco",
  "North Macedonia", "Norway", "Poland", "Slovenia", "Vatican"
];
