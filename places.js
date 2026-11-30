// Hier trägst du alle Orte ein, an denen du schon warst (Texte auf Englisch).
// Die Einträge unten sind nur BEISPIELE – ersetze sie durch deine echten Reisen.
//
// lat / lng: Koordinaten (z.B. bei Google Maps Rechtsklick auf den Ort -> Zahlen anklicken)
// date:      frei formulierbar, z.B. "Spring 2024"
// image:     optional, Pfad zu einem Foto, z.B. "images/paris.jpg"
// thumb:     optional, kleines quadratisches Bild für die Journal-Liste, z.B. "images/journal/paris.jpg"
// text:      dein Reisebericht (Absätze mit \n\n trennen)
// marker:    optional, ein Emoji, das statt des normalen Pins auf der Karte erscheint, z.B. marker: "❤️"
// pinned:    optional, true = bleibt auf der Startseite oben angeheftet (Rest: neueste 5 + Seite journal.html)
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
      {
        "url": "https://www.instagram.com/p/DgTRtG_DYbs/",
        "place": "Tallinn",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DgLHUZ_DTLe/",
        "place": "Riga",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DgDY6gXDXX6/",
        "place": "Vilnius",
        "year": 2026
      }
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
    "thumb": "images/journal/italy.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/BG96Zu2Jr6f/",
        "place": "Venice",
        "year": 2016
      },
      {
        "url": "https://www.instagram.com/p/BT1pxYeDVTk/",
        "place": "Pisa",
        "year": 2017
      },
      {
        "url": "https://www.instagram.com/p/BTSM__Jjl40/",
        "place": "Florence",
        "year": 2017
      },
      {
        "url": "https://www.instagram.com/p/C63notBs62h/",
        "place": "Palermo",
        "year": 2024
      },
      {
        "url": "https://www.instagram.com/p/DffJNl5DUJ-/",
        "place": "Camogli",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DfDPLB5jdGs/",
        "place": "Crete",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DewvAlAjYfm/",
        "place": "Cliffs of Moher & Galway",
        "year": 2026
      },
      {
        "url": "https://www.instagram.com/p/DetemBJDeBw/",
        "place": "Dublin",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/CxEYM3JtZLR/",
        "place": "Mallorca",
        "year": 2023
      },
      {
        "url": "https://www.instagram.com/p/DcjqV1VjbSx/",
        "place": "Barcelona",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DYxW9JijR6M/",
        "place": "Stockholm",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DYkWuHzDWru/",
        "place": "Copenhagen",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DEuZZeWMgBO/",
        "place": "Romania",
        "year": 2025
      },
      {
        "url": "https://www.instagram.com/p/DYC0sPEDb8-/",
        "place": "Romania",
        "year": 2026
      }
    ]
  },
  {
    "name": "Bulgaria",
    "country": "Bulgaria",
    "lat": 42.7339,
    "lng": 25.4858,
    "date": "2020 · 2024 · 2025 · 2026",
    "title": "Postcards from my home country",
    "text": "Bulgaria is my home country, where I'm from.\n\nMoments from Bulgaria: Varna (2024, 2025), Balchik (2026), plus moments from other trips (2020). All shared on Instagram, oldest first.",
    "image": "",
    "thumb": "images/journal/bulgaria.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/CGF1c1ZljZO/",
        "place": "Other moments",
        "year": 2020
      },
      {
        "url": "https://www.instagram.com/p/C2aWWXDsCQt/",
        "place": "Varna",
        "year": 2024
      },
      {
        "url": "https://www.instagram.com/p/DFbA21lswSZ/",
        "place": "Varna",
        "year": 2025
      },
      {
        "url": "https://www.instagram.com/p/DX6-pTgDe7R/",
        "place": "Balchik",
        "year": 2026
      }
    ],
    "marker": "❤️",
    "pinned": true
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
      {
        "url": "https://www.instagram.com/p/DTdbdMUjXIB/",
        "place": "Dominican Republic",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DTTHeDgDS-M/",
        "place": "Cartagena",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DTOeugaDQEv/",
        "place": "Panama City",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DTGtJSzCZvE/",
        "place": "Puerto Limón",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DTDsAeAiU-9/",
        "place": "Roatán",
        "year": 2026
      }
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
      {
        "url": "https://www.instagram.com/p/DS3RRvpDTpM/",
        "place": "Belize City",
        "year": 2025
      }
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
      {
        "url": "https://www.instagram.com/p/DSyCqs1iSSg/",
        "place": "Chichén Itzá",
        "year": 2025
      }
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
      {
        "url": "https://www.instagram.com/p/DSsQ270jbnQ/",
        "place": "Grand Cayman",
        "year": 2025
      }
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
      {
        "url": "https://www.instagram.com/p/DSntlAajXXR/",
        "place": "Jamaica",
        "year": 2025
      }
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
      {
        "url": "https://www.instagram.com/p/DSZ0OXcDZHd/",
        "place": "London",
        "year": 2025
      }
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
      {
        "url": "https://www.instagram.com/p/DRkdGbXDUJe/",
        "place": "Mauritius",
        "year": 2025
      }
    ]
  },
  {
    "name": "Germany",
    "country": "Germany",
    "lat": 51.1657,
    "lng": 10.4515,
    "date": "2016 · 2025",
    "title": "Postcards from my home in Germany",
    "text": "Germany has been my home since 2015. This is where I live.\n\nMoments from Germany: Garching (2016), Munich (2025), plus moments from other trips (2025). All shared on Instagram, oldest first.",
    "image": "",
    "thumb": "images/journal/germany.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/BNzvwMMBJY-/",
        "place": "Garching",
        "year": 2016
      },
      {
        "url": "https://www.instagram.com/p/DPF5cklCe63/",
        "place": "Munich",
        "year": 2025
      },
      {
        "url": "https://www.instagram.com/p/DM8YKUmsSFm/",
        "place": "Other moments",
        "year": 2025
      }
    ],
    "marker": "🏡",
    "pinned": true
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
    "thumb": "images/journal/china.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/DB3woJDNsaG/",
        "place": "Qingdao",
        "year": 2024
      },
      {
        "url": "https://www.instagram.com/p/DBRfQjwtrJg/",
        "place": "Wuxi",
        "year": 2024
      },
      {
        "url": "https://www.instagram.com/p/DBD-VMgtRls/",
        "place": "Chongqing",
        "year": 2024
      },
      {
        "url": "https://www.instagram.com/p/DA5WhqqtCL5/",
        "place": "Chengdu",
        "year": 2024
      },
      {
        "url": "https://www.instagram.com/p/DMtClxmsNfm/",
        "place": "Qingdao",
        "year": 2025
      },
      {
        "url": "https://www.instagram.com/p/DK4yryQNtUm/",
        "place": "Xi'an",
        "year": 2025
      },
      {
        "url": "https://www.instagram.com/p/DK0Ccc8TNEM/",
        "place": "Beijing",
        "year": 2025
      }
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
      {
        "url": "https://www.instagram.com/p/7ph0S-Jr6G/",
        "place": "Arles",
        "year": 2015
      },
      {
        "url": "https://www.instagram.com/p/54lk_xpr2R/",
        "place": "Pont du Gard",
        "year": 2015
      },
      {
        "url": "https://www.instagram.com/p/5l5uztpr-H/",
        "place": "Lyon",
        "year": 2015
      },
      {
        "url": "https://www.instagram.com/p/5EoSdNpr2C/",
        "place": "Provence",
        "year": 2015
      },
      {
        "url": "https://www.instagram.com/p/zupNMdpr0n/",
        "place": "Paris",
        "year": 2015
      },
      {
        "url": "https://www.instagram.com/p/BCIaJxQJr8o/",
        "place": "Paris",
        "year": 2016
      },
      {
        "url": "https://www.instagram.com/p/C1Zj98Tt1mI/",
        "place": "Paris",
        "year": 2023
      },
      {
        "url": "https://www.instagram.com/p/DKKdew7M8F-/",
        "place": "Paris",
        "year": 2025
      }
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
      {
        "url": "https://www.instagram.com/p/DJrub_jMyy3/",
        "place": "Dubrovnik",
        "year": 2025
      }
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
      {
        "url": "https://www.instagram.com/p/DJHqueNMnn6/",
        "place": "Sarajevo",
        "year": 2025
      }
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
      {
        "url": "https://www.instagram.com/p/DI9X5s6s5yK/",
        "place": "Budapest",
        "year": 2025
      }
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
    "thumb": "images/journal/south-africa.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/DDmFG3AtVrf/",
        "place": "Garden Route",
        "year": 2024
      },
      {
        "url": "https://www.instagram.com/p/DDiHcPtOv_d/",
        "place": "Cape Town",
        "year": 2024
      }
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
    "thumb": "images/journal/slovakia.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/C8cekywt0Ty/",
        "place": "Slovakia",
        "year": 2024
      }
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
    "thumb": "images/journal/czechia.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/C7kJUdnMrtR/",
        "place": "Prague",
        "year": 2024
      }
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
    "thumb": "images/journal/tunisia.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/C2CZ-EJMlwt/",
        "place": "Tunisia",
        "year": 2024
      }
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
    "thumb": "images/journal/india.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/C031pruMrhb/",
        "place": "India",
        "year": 2023
      }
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
    "thumb": "images/journal/egypt.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/CwDETaxs2QU/",
        "place": "Egypt",
        "year": 2023
      }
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
      {
        "url": "https://www.instagram.com/p/BoJdVEnHAZO/",
        "place": "Dubai",
        "year": 2018
      },
      {
        "url": "https://www.instagram.com/p/BiW6pEYAhyn/",
        "place": "Abu Dhabi",
        "year": 2018
      }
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
      {
        "url": "https://www.instagram.com/p/BhZ1OUUgaj9/",
        "place": "Lisbon",
        "year": 2018
      }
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
      {
        "url": "https://www.instagram.com/p/Bfu3WBxg2VM/",
        "place": "Belgrade",
        "year": 2018
      }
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
      {
        "url": "https://www.instagram.com/p/BYP1uy8HIC3/",
        "place": "Amsterdam",
        "year": 2017
      }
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
      {
        "url": "https://www.instagram.com/p/BCkwaOiJrwr/",
        "place": "Arosa",
        "year": 2016
      },
      {
        "url": "https://www.instagram.com/p/BVrsdODjfjb/",
        "place": "Zermatt",
        "year": 2017
      },
      {
        "url": "https://www.instagram.com/p/BSyo0WtDbFi/",
        "place": "Rhine Falls",
        "year": 2017
      }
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
      {
        "url": "https://www.instagram.com/p/BPKeI60h5bC/",
        "place": "Istanbul",
        "year": 2017
      },
      {
        "url": "https://www.instagram.com/p/BO2Lm6KhtLI/",
        "place": "Ephesus",
        "year": 2017
      }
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
      {
        "url": "https://www.instagram.com/p/BJS9fIOhcaD/",
        "place": "Bali",
        "year": 2016
      }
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
      {
        "url": "https://www.instagram.com/p/BI82lFthNx_/",
        "place": "Hong Kong",
        "year": 2016
      }
    ]
  }
];

// Länder, in denen du warst, aber (noch) ohne Bericht. Sie werden auf der Karte pink
// und zählen zum Fortschritt. Englische Namen, z.B. "Italy", "Spain", "Greece", "USA".
const visitedCountries = [
  "Austria", "Croatia", "Finland", "Hong Kong", "Monaco", "Morocco",
  "North Macedonia", "Norway", "Poland", "Slovenia", "Vatican"
];
