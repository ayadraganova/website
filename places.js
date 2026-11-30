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
    "name": "Italy",
    "country": "Italy",
    "lat": 42.8,
    "lng": 12.6,
    "date": "2016 · 2017 · 2024 · 2026",
    "title": "Postcards from Italy",
    "text": "Moments from Italy: Venice (2016), Pisa (2017), Florence (2017), Palermo (2024), Camogli (2026). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BG96Zu2Jr6f/",
      "https://www.instagram.com/p/BT1pxYeDVTk/",
      "https://www.instagram.com/p/BTSM__Jjl40/",
      "https://www.instagram.com/p/C63notBs62h/",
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
    "name": "Ireland",
    "country": "Ireland",
    "lat": 53.1,
    "lng": -8.0,
    "date": "2026",
    "title": "Postcards from Ireland",
    "text": "Moments from Ireland: Cliffs of Moher & Galway (2026), Dublin (2026). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DewvAlAjYfm/",
      "https://www.instagram.com/p/DetemBJDeBw/"
    ]
  },
  {
    "name": "Spain",
    "country": "Spain",
    "lat": 40.4168,
    "lng": -3.7038,
    "date": "2023 · 2026",
    "title": "Postcards from Spain",
    "text": "Moments from Spain: Mallorca (2023), Barcelona (2026). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/CxEYM3JtZLR/",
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
    "text": "Moments from Romania (2025, 2026), shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DEuZZeWMgBO/",
      "https://www.instagram.com/p/DYC0sPEDb8-/"
    ]
  },
  {
    "name": "Bulgaria",
    "country": "Bulgaria",
    "lat": 42.7339,
    "lng": 25.4858,
    "date": "2020 · 2024 · 2025 · 2026",
    "title": "Postcards from Bulgaria",
    "text": "Moments from Bulgaria: Varna (2024, 2025), Balchik (2026), plus moments from other trips (2020). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/CGF1c1ZljZO/",
      "https://www.instagram.com/p/C2aWWXDsCQt/",
      "https://www.instagram.com/p/DFbA21lswSZ/",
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
    "name": "Germany",
    "country": "Germany",
    "lat": 51.1657,
    "lng": 10.4515,
    "date": "2016 · 2025",
    "title": "Postcards from Germany",
    "text": "Moments from Germany: Garching (2016), Munich (2025), plus moments from other trips (2025). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BNzvwMMBJY-/",
      "https://www.instagram.com/p/DPF5cklCe63/",
      "https://www.instagram.com/p/DM8YKUmsSFm/"
    ]
  },
  {
    "name": "China",
    "country": "China",
    "lat": 35.8617,
    "lng": 104.1954,
    "date": "2024 · 2025",
    "title": "Postcards from China",
    "text": "Moments from China: Qingdao (2024, 2025), Wuxi (2024), Chongqing (2024), Chengdu (2024), Xi'an (2025), Beijing (2025). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DB3woJDNsaG/",
      "https://www.instagram.com/p/DBRfQjwtrJg/",
      "https://www.instagram.com/p/DBD-VMgtRls/",
      "https://www.instagram.com/p/DA5WhqqtCL5/",
      "https://www.instagram.com/p/DMtClxmsNfm/",
      "https://www.instagram.com/p/DK4yryQNtUm/",
      "https://www.instagram.com/p/DK0Ccc8TNEM/"
    ]
  },
  {
    "name": "France",
    "country": "France",
    "lat": 46.6034,
    "lng": 2.5,
    "date": "2015 · 2016 · 2023 · 2025",
    "title": "Postcards from France",
    "text": "Moments from France: Paris (2015, 2016, 2023, 2025), Arles (2015), Pont du Gard (2015), Lyon (2015), Provence (2015). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/7ph0S-Jr6G/",
      "https://www.instagram.com/p/54lk_xpr2R/",
      "https://www.instagram.com/p/5l5uztpr-H/",
      "https://www.instagram.com/p/5EoSdNpr2C/",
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
    "name": "South Africa",
    "country": "South Africa",
    "lat": -30.5595,
    "lng": 22.9375,
    "date": "2024",
    "title": "Postcards from South Africa",
    "text": "Moments from South Africa: Garden Route (2024), Cape Town (2024). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/DDmFG3AtVrf/",
      "https://www.instagram.com/p/DDiHcPtOv_d/"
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
    "name": "United Arab Emirates",
    "country": "United Arab Emirates",
    "lat": 24.4539,
    "lng": 54.3773,
    "date": "2018",
    "title": "Postcards from the United Arab Emirates",
    "text": "Moments from the United Arab Emirates: Dubai (2018), Abu Dhabi (2018). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BoJdVEnHAZO/",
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
    "name": "Switzerland",
    "country": "Switzerland",
    "lat": 46.8182,
    "lng": 8.2275,
    "date": "2016 · 2017",
    "title": "Postcards from Switzerland",
    "text": "Moments from Switzerland: Arosa (2016), Zermatt (2017), Rhine Falls (2017). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BCkwaOiJrwr/",
      "https://www.instagram.com/p/BVrsdODjfjb/",
      "https://www.instagram.com/p/BSyo0WtDbFi/"
    ]
  },
  {
    "name": "Turkey",
    "country": "Turkey",
    "lat": 39.0,
    "lng": 35.2,
    "date": "2017",
    "title": "Postcards from Turkey",
    "text": "Moments from Turkey: Istanbul (2017), Ephesus (2017). All shared on Instagram, oldest first.",
    "image": "",
    "instagram": [
      "https://www.instagram.com/p/BPKeI60h5bC/",
      "https://www.instagram.com/p/BO2Lm6KhtLI/"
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
  }
];

// Länder, in denen du warst, aber (noch) ohne Bericht. Sie werden auf der Karte pink
// und zählen zum Fortschritt. Englische Namen, z.B. "Italy", "Spain", "Greece", "USA".
const visitedCountries = [
  "Austria", "Croatia", "Finland", "Hong Kong", "Monaco", "Morocco",
  "North Macedonia", "Norway", "Poland", "Slovenia", "Vatican"
];
