// Hier trägst du alle Orte ein, an denen du schon warst (Texte auf Englisch).
// Danach im Terminal `node _tools/build.mjs` ausführen: das erzeugt die Seiten unter stories/,
// und sitemap.xml neu. Diese Dateien mit committen.
//
// lat / lng: Koordinaten (z.B. bei Google Maps Rechtsklick auf den Ort -> Zahlen anklicken)
// date:      frei formulierbar, z.B. "Spring 2024"
// image:     optional, Pfad zu einem Foto, z.B. "images/paris.jpg"
// thumb:     optional, kleines quadratisches Bild für die Journal-Liste, z.B. "images/journal/paris.jpg"
// text:      dein Reisebericht (Absätze mit \n\n trennen)
// marker:    optional, besonderer Pin auf der Karte: "heart" (Heimatland) oder "home" (Zuhause)
// pinned:    optional, true = bleibt auf der Startseite oben angeheftet (Rest: neueste 5 + Seite journal.html)
// highlight: optional, Zahl = Highlight-Karte oben im Journal der Startseite (1 zuerst, dann 2 …)
// recommend: optional, Liste mit Tipps: ["Walk the old town at sunrise", "…"]
// foods:     optional, deine Top 3: [{ name: "Banitsa", note: "Flaky cheese pastry for breakfast" }, …]
// instagram: optional, Links zu öffentlichen Posts oder Reels, erscheinen im Bericht:
//            instagram: ["https://www.instagram.com/p/ABC123/", "https://www.instagram.com/reel/XYZ789/"]
// type:      optional "cruise" = Reise mit mehreren Häfen (eigene animierte Seite mit Routenkarte).
//            Dazu stops: [{ name, country, lat, lng, year, icon, text, recommend, foods, instagram }, …]
//            in Reihenfolge der Reise. marker: "ship", "car" oder "bus" als Pin. Beispiel: "Caribbean Cruise".
//            Bei "roadtrip": vehicle: "car" oder "bus" (Fahrzeug im Bild, siehe vehicles.js),
//            scene: optional "nordic" = Altstadt, Herbstwald und Polarlichter statt Berge.
//            Bei einem Stopp: by: "ferry" = die Etappe dorthin geht per Fähre (Schiff auf der Karte)

const places = [
  {
    "name": "The Baltics",
    "country": "Lithuania, Latvia, Estonia & Finland",
    "type": "roadtrip",
    "vehicle": "bus",
    "scene": "nordic",
    "marker": "bus",
    "pinned": true,
    "highlight": 3,
    "lat": 56.9496,
    "lng": 24.1052,
    "date": "2026",
    "title": "Postcards from the Baltics",
    "seoTitle": "Baltic Road Trip: Vilnius, Riga, Tallinn & Helsinki – Aya Draganova",
    "text": "A Baltic road trip, four capitals in ten autumn days: first Vilnius, then Riga, Tallinn and finally Helsinki, absolutely cold and absolutely pink. Between the cities we went by bus, and for the last leg we took the ferry across the Gulf of Finland.\n\nAutumn is chilly up here, but the colours and the cosy cafés make up for every frozen finger. Our plan for every city: the postcard old town in the morning, and in the afternoon the neighbourhoods where the locals actually eat and drink.",
    "recommend": [
      "Travel by bus: the coaches between the capitals are comfortable, cheap and only take a few hours",
      "Give every city two or three nights, then it feels like a holiday and not a marathon",
      "Take the ferry from Tallinn to Helsinki, the crossing only takes about two hours",
      "Pack a proper warm jacket if you go in autumn"
    ],
    "image": "",
    "thumb": "images/journal/baltics.jpg",
    "stops": [
      {
        name: "Vilnius", country: "Lithuania",
        lat: 54.6872, lng: 25.2797,
        year: 2026, icon: "tower",
        text: "First stop: Vilnius, Lithuania's capital, with a baroque old town full of church towers, courtyards and cafés.\n\nAfter Cathedral Square, Gediminas' Tower and St Anne's Church, the best part starts away from the postcards: the Halės Market, the cafés of Naujamiestis, the old factory district of Paupys that is now all food halls and galleries, and Užupis, a tiny self-declared artists' republic with its own constitution on the wall.",
        recommend: [
          "Walk through the Old Town and the Gate of Dawn",
          "Climb Gediminas' Tower for the view over the roofs",
          "Read the Constitution of Užupis, it's written on a wall in many languages",
          "Take a half-day trip to Trakai and its island castle on the lake",
          "Try šaltibarščiai, a cold beetroot soup that is bright pink"
        ],
        foods: [
          { name: "Cepelinai", note: "Lithuania's potato dumplings, heavy and perfect after a cold day" }
        ],
        instagram: ["https://www.instagram.com/p/DgDY6gXDXX6/"]
      },
      {
        name: "Riga", country: "Latvia",
        lat: 56.9496, lng: 24.1052,
        year: 2026, icon: "heart",
        text: "In Riga the old town turned me into a fairytale character.\n\nThe House of the Blackheads on Town Hall Square looks like a gingerbread palace, but it was destroyed in the Second World War and rebuilt in the 1990s. And Riga's Central Market sits in old Zeppelin hangars, which is about as Riga as it gets.",
        recommend: [
          "Get lost in Riga's Old Town and look up, the Art Nouveau façades are unreal",
          "Graze your way through the Central Market instead of a touristy restaurant",
          "Walk along the Daugava at sunset",
          "Try grey peas with bacon and a sip of Riga Black Balsam"
        ],
        foods: [
          { name: "Rye bread", note: "Dark, sweet and served with everything in all three countries" }
        ],
        instagram: ["https://www.instagram.com/p/DgLHUZ_DTLe/"]
      },
      {
        name: "Tallinn", country: "Estonia",
        lat: 59.437, lng: 24.7536,
        year: 2026, icon: "fortress",
        text: "Tallinn's Old Town is one of the best-preserved medieval towns in Europe, and I walked through it in a puffer jacket like a modern-day princess.\n\nUp on Toompea the viewpoints show a sea of red roofs and church spires with the Baltic Sea behind them. And when the medieval vibes get too much, Telliskivi Creative City and the wooden houses of Kalamaja are just a short walk away.",
        recommend: [
          "Walk Tallinn's Old Town walls and climb up to the Toompea viewpoints",
          "Spend an evening in Telliskivi Creative City",
          "Wander through the wooden-house district of Kalamaja",
          "Visit Kadriorg Park and the Kumu art museum"
        ],
        foods: [
          { name: "Kama dessert", note: "An Estonian grain-and-yoghurt treat I'd never heard of before" }
        ],
        instagram: ["https://www.instagram.com/p/DgTRtG_DYbs/"]
      },
      {
        name: "Helsinki", country: "Finland",
        lat: 60.1699, lng: 24.9384,
        year: 2026, icon: "dome", by: "ferry",
        text: "Last stop, just across the Gulf of Finland from Tallinn: Helsinki, with its white cathedral above Senate Square, Nordic design everywhere and a sauna for every occasion.\n\nMost of our time here we spent eating salmon soup at the Old Market Hall by the harbour. Bowl after bowl, and I regret nothing. Then I went a little wild and spent 120 euros on reindeer, moose and bear salami. All of it went straight into my suitcase. I also wanted to do a caviar tasting, but in the end I didn't make it. Just looking at the price tags was an experience: a 250 g tin of beluga for 1,525 euros.\n\nBetween soup breaks we walked a lot: up the steps to the white Helsinki Cathedral on Senate Square, over to the red-brick Uspenski Cathedral with its golden domes on a rock, and along the harbour past the Ferris wheel and the sea pool. At the Market Square there were viking souvenirs with fur beards everywhere.\n\nHelsinki was absolutely worth it, but it's expensive and it was freezing. And since there was no pink beanie anywhere, I made a decision: I would rather freeze than buy a hat that isn't pink.\n\nAnd then Oodi, the central library: real trees inside, a wavy white ceiling, a view over Töölö Bay and even rooms where you can play PlayStation and Nintendo. In a library! Munich, please take notes.",
        recommend: [
          "Eat salmon soup at the Old Market Hall (Vanha Kauppahalli) by the harbour",
          "Treat yourself to a caviar tasting: one spoon costs 10 euros",
          "Climb the steps to Helsinki Cathedral on Senate Square",
          "Visit the Uspenski Cathedral, the red-brick church with golden domes",
          "Spend an afternoon at the Oodi library",
          "Pack a warm hat, ideally a pink one"
        ],
        gallery: [
          { src: "images/stops/the-baltics/helsinki/market-hall.jpg", alt: "The iron roof of the Old Market Hall" },
          { src: "images/stops/the-baltics/helsinki/salmon-soup.jpg", alt: "Salmon soup ladled from the pot" },
          { src: "images/stops/the-baltics/helsinki/reindeer-sandwich.jpg", alt: "Reindeer sandwiches at the market" },
          { src: "images/stops/the-baltics/helsinki/bear-salami.jpg", alt: "Bear salami from Lapland" },
          { src: "images/stops/the-baltics/helsinki/caviar-prices.jpg", alt: "Caviar tins with price tags up to 1,525 euros" },
          { src: "images/stops/the-baltics/helsinki/reindeer-steak.jpg", alt: "Reindeer steak with lingonberries" },
          { src: "images/stops/the-baltics/helsinki/viking-souvenirs.jpg", alt: "Viking souvenirs with fur beards at the Market Square" },
          { src: "images/stops/the-baltics/helsinki/helsinki-cathedral.jpg", alt: "Helsinki Cathedral above Senate Square" },
          { src: "images/stops/the-baltics/helsinki/uspenski-cathedral.jpg", alt: "The red-brick Uspenski Cathedral on its rock" },
          { src: "images/stops/the-baltics/helsinki/allas-skywheel.jpg", alt: "The harbour with the Ferris wheel and the sea pool" },
          { src: "images/stops/the-baltics/helsinki/oodi-library.jpg", alt: "Trees and the wavy ceiling inside the Oodi library" },
          { src: "images/stops/the-baltics/helsinki/barista-chalkboard.jpg", alt: "A pink chalkboard about baristas and bartenders" }
        ],
        foods: [
          { name: "Salmon soup", note: "Creamy lohikeitto from the Old Market Hall, our daily ritual" },
          { name: "Reindeer", note: "As a steak or sautéed, always with lingonberries" },
          { name: "Bear salami", note: "Yes, bear. Straight from Lapland" }
        ],
        instagram: ["https://www.instagram.com/p/Dgamvx9jS5t/"]
      }
    ]
  },
  {
    "name": "Italy",
    "country": "Italy",
    "lat": 42.8,
    "lng": 12.6,
    "date": "2016 · 2017 · 2024",
    "title": "Postcards from Italy",
    "text": "Italy is the country I keep coming back to: Venice in 2016, Pisa and Florence in 2017 (mostly trying to tan), and Palermo with my family in 2024.\n\nSicily surprised us, Palermo charmed us, and gelato conquered us. Family holidays in Palermo are like pasta: always better when shared.",
    "recommend": [
      "Eat your way through a Palermo street market",
      "See Florence early in the morning before the crowds",
      "Get lost in Venice on purpose, away from San Marco"
    ],
    "foods": [
      { "name": "Gelato", "note": "Daily, non-negotiable, ideally in a brioche in Sicily" },
      { "name": "Arancine", "note": "Palermo's fried rice balls, the best street food" },
      { "name": "Cannoli", "note": "Crispy shell, sweet ricotta, pure Sicily" }
    ],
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
    "text": "Crete made me happier than a seagull with a French fry. Beach days, cats everywhere and food I'm still thinking about.\n\nIt's the kind of place where the days slow down by themselves: sea in the morning, a long lunch in a taverna, sunset with a view.",
    "recommend": [
      "Spend at least one day at a wild beach like Balos or Elafonissi",
      "Stroll through Chania's old Venetian harbour in the evening",
      "Eat at small family tavernas, the further from the main street the better"
    ],
    "foods": [
      { "name": "Dakos", "note": "Barley rusk with tomato, feta and olive oil" },
      { "name": "Gyros", "note": "Classic, cheap and always a good idea" },
      { "name": "Bougatsa", "note": "Sweet custard pastry for breakfast" }
    ],
    "image": "",
    "thumb": "images/journal/crete.jpg",
    "instagram": [
      {
        "url": "https://www.instagram.com/p/DfDPLB5jdGs/",
        "place": "Crete",
        "year": 2026
      },
      {
        "url": "https://www.instagram.com/p/DffJNl5DUJ-/",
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
    "text": "An Ireland road trip diary: castles, sheep, endless rain and a questionable amount of cider. I drove through half of Ireland, got rained on approximately 400 times, met more sheep than people and somehow always ended up in a pub.\n\nAt the Cliffs of Moher and in Galway I learned to love road trips even more. I didn't end up exactly where I thought I would, but maybe I ended up right where I was meant to be.",
    "recommend": [
      "Rent a car and drive the west coast at your own pace",
      "See the Cliffs of Moher early or late in the day",
      "Spend an evening in a Galway pub with live music",
      "Always pack a rain jacket, no matter what the forecast says"
    ],
    "foods": [
      { "name": "Irish stew", "note": "Warm, hearty and exactly what you need after the rain" },
      { "name": "Seafood chowder", "note": "Creamy and served with brown bread on the west coast" },
      { "name": "A full Irish breakfast", "note": "The best way to start a long driving day" }
    ],
    "image": "",
    "thumb": "images/journal/ireland.jpg",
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
    "text": "Spain is my vitamin sea. Mallorca in 2023 was all about turquoise water and doing nothing, and Barcelona in 2026 hit different: colours, architecture and city walks that never get boring.",
    "recommend": [
      "Walk around Barcelona's Gothic Quarter and El Born",
      "Book the Sagrada Família in advance",
      "In Mallorca, rent a car and find the small coves (calas)"
    ],
    "foods": [
      { "name": "Tapas", "note": "Order lots of small plates and share everything" },
      { "name": "Paella", "note": "Best by the sea with a view" },
      { "name": "Ensaïmada", "note": "Mallorca's fluffy spiral pastry" }
    ],
    "image": "",
    "thumb": "images/journal/spain.jpg",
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
    "text": "We have nothing to lose and a world to see. Stockholm is built on islands, and every walk ends at the water.\n\nGamla Stan's colourful houses, quiet cafés and the Scandinavian calm made it a city I'd love to come back to.",
    "recommend": [
      "Wander through Gamla Stan, the old town",
      "Take a ferry to Djurgården",
      "Do fika: coffee and something sweet, at least once a day"
    ],
    "foods": [
      { "name": "Kanelbulle", "note": "The cinnamon bun, the heart of every fika" },
      { "name": "Swedish meatballs", "note": "With lingonberries and mashed potatoes" },
      { "name": "Smörgås", "note": "Open sandwiches, often with shrimp" }
    ],
    "image": "",
    "thumb": "images/journal/stockholm.jpg",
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
    "text": "Copen-hanging in winter. Nyhavn's colourful houses look even cosier when it's cold, and the whole city feels like one big hygge moment.",
    "recommend": [
      "Walk along Nyhavn and take a canal boat tour",
      "Rent a bike, it's the Copenhagen way",
      "Visit Tivoli if you're there around Christmas"
    ],
    "foods": [
      { "name": "Smørrebrød", "note": "Danish open sandwiches, a little piece of art" },
      { "name": "Danish pastries", "note": "Cinnamon snails from a proper bakery" },
      { "name": "Hot dog from a pølsevogn", "note": "A classic street snack" }
    ],
    "image": "",
    "thumb": "images/journal/copenhagen.jpg",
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
    "text": "My last days of 2024 were spent in Romania, perfecting my \"I'm not lost, just exploring\" and trying not to get hypnotised by Dracula's cousin who runs a gift shop.\n\nIn 2026 I came back for a Romanian wedding, which isn't just a party, it's a whole universe of dancing, traditions, endless food and people who somehow still have energy at 6 AM. I held hands in a giant hora circle with strangers who now call me family.",
    "recommend": [
      "Visit the castles and mountains of Transylvania",
      "If you're ever invited to a Romanian wedding, say yes and bring comfortable shoes",
      "Explore old towns like Brașov and Sibiu"
    ],
    "foods": [
      { "name": "Sarmale", "note": "Cabbage rolls, a must at every celebration" },
      { "name": "Mici", "note": "Grilled minced-meat rolls with mustard" },
      { "name": "Papanași", "note": "Fried doughnuts with sour cream and jam" }
    ],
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
    "lat": 43.2141,
    "lng": 27.9147,
    "date": "2020 · 2024 · 2025 · 2026",
    "title": "Postcards from my home country",
    "text": "Bulgaria is my home country, where I'm from.\n\nFor me, Bulgaria means the Black Sea: calm water in Varna, fresh air, friends who won't judge me for eating too much, and summers in Balchik. September by the sea is my favourite time, warm, quiet and a little bit magic.",
    "recommend": [
      "Spend a summer evening on Varna's Sea Garden promenade",
      "Visit the Balchik Palace and its botanical garden",
      "Go to the seaside in September, when it's warm and calm",
      "Visit a mehana (traditional tavern) with live folk music"
    ],
    "foods": [
      { "name": "Banitsa", "note": "Flaky cheese pastry, best with ayran for breakfast" },
      { "name": "Shopska salad", "note": "Tomatoes, cucumbers and lots of sirene cheese" },
      { "name": "Fresh fish by the sea", "note": "Fried tsatsa or mussels in Varna" }
    ],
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
    "marker": "heart",
    "pinned": true
  },
  {
    "name": "Dominican Republic",
    "country": "Dominican Republic",
    "lat": 18.7357,
    "lng": -70.1627,
    "date": "2026",
    "title": "Postcards from Dominican Republic",
    "text": "My passport had fun, now it's my laptop's turn. The Dominican Republic was turquoise water, palm trees and that slow Caribbean rhythm that's hard to leave behind.",
    "recommend": [
      "Spend a day on a beach away from the resorts",
      "Explore Santo Domingo's colonial zone",
      "Try dancing merengue or bachata at least once"
    ],
    "foods": [
      { "name": "La bandera", "note": "Rice, beans and meat, the national lunch" },
      { "name": "Mangú", "note": "Mashed plantains for breakfast" },
      { "name": "Fresh coconut", "note": "Straight from the beach" }
    ],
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
    "name": "Caribbean Cruise",
    "country": "Caribbean & Central America",
    "type": "cruise",
    "marker": "ship",
    "pinned": true,
    "highlight": 1,
    "lat": 15.2,
    "lng": -80.6,
    "date": "2025 · 2026",
    "title": "My first cruise",
    "seoTitle": "My First Caribbean Cruise: 8 Ports, Tips & Food – Aya Draganova",
    "text": "My very first cruise: 14 nights on Mein Schiff 1, from La Romana in the Dominican Republic and back, eight countries and one floating hotel that kept moving while I slept. We set sail a week before Christmas and came home in 2026: Christmas Day in Mexico, New Year's Eve at sea after a day in Cartagena, and the first morning of the year somewhere out on the Caribbean Sea.\n\nEvery morning there was a new country outside the window: reggae in Jamaica, stingrays in Grand Cayman, a pyramid in Mexico, crocodiles in Belize, a sloth called Flash in Honduras, Pura Vida in Costa Rica, the Panama Canal and, last but not least, sugar in my coffee in Cartagena.",
    "recommend": [
      "Plan every port day around the all-aboard time, not the arrival time: the ship won't wait",
      "Book the big excursions like Chichén Itzá and the Panama Canal early, they sell out",
      "Sea days are for doing nothing, so do exactly that",
      "Pack reef-safe sunscreen, water shoes and a light rain jacket",
      "Bring seasickness tablets: the boat rides on some excursions get rough"
    ],
    "image": "",
    // Häfen in der Reihenfolge der Reise. route: optionaler Punkt auf dem Wasser, über den
    // die Route auf der Karte läuft (wenn der Ort im Landesinneren oder an der anderen Küste liegt).
    // icon: palm, stingray, pyramid, boat, sloth, cocoa, canal, coffee, sun
    // date: optional, Tag(e) im Hafen als ISO-Datum, zwei Tage mit "/" (z.B. "2025-12-21/2025-12-22"); wird statt year angezeigt
    // image: optional, Foto für die Hafen-Karte (bewegt sich langsam), z.B. "images/cruise/jamaica.jpg"
    "stops": [
    {
      name: "Jamaica", country: "Jamaica",
      lat: 18.1096, lng: -77.2975, route: [18.62, -77.15],
      year: 2025, date: "2025-12-21/2025-12-22", icon: "palm",
      text: "Two days, two ports: Ocho Rios and Montego Bay. Jamaica did my soul a favour. Reggae, green mountains, turquoise water and people who make you feel welcome right away.\n\nThe highlight: we climbed a waterfall with no safety gear at all, and it flows straight into the ocean. You don't see that very often in the world. Then we jumped into the waterfalls from 5-metre bridges. And yes, Bob Marley vibes were everywhere.",
      recommend: [
        "Climb Dunn's River Falls, the waterfall that runs straight into the sea",
        "Jump from the bridges into the falls, if you dare (about 5 m)",
        "Listen to live reggae",
        "Take it easy, Jamaica runs on island time"
      ],
      foods: [
        { name: "Jerk chicken", note: "Smoky and spicy, from a roadside stand" },
        { name: "Ackee and saltfish", note: "The national dish" },
        { name: "Beef patty", note: "Perfect as a snack" }
      ],
      instagram: ["https://www.instagram.com/p/DSntlAajXXR/"]
    },
    {
      name: "Grand Cayman", country: "Cayman Islands",
      lat: 19.3133, lng: -81.2546,
      year: 2025, date: "2025-12-23", icon: "stingray",
      text: "Out of office, Cayman edition. The water was so blue it didn't look real. Sandy toes, Christmas glow and ice cream on the beach.\n\nFun fact: there are more companies registered here than people living here, so this is where all the money hides. Good to know, in case we ever need it. My favourite thing though: chickens roam free everywhere. On the beach there were little huts with big \"Grilled Chicken\" signs, and right next to them the chickens were strolling around like nothing was going on.",
      recommend: [
        "Spend a day on Seven Mile Beach",
        "Visit Stingray City to swim with the stingrays",
        "Go snorkelling, the water is crystal clear"
      ],
      foods: [
        { name: "Fresh conch", note: "Fritters or ceviche" },
        { name: "Fish tacos", note: "Caribbean style by the beach" },
        { name: "Ice cream", note: "Because it's 30 degrees at Christmas" }
      ],
      instagram: ["https://www.instagram.com/p/DSsQ270jbnQ/"]
    },
    {
      name: "Chichén Itzá", country: "Mexico",
      lat: 20.6843, lng: -88.5678, route: [21.75, -87.6],
      year: 2025, date: "2025-12-25", icon: "pyramid",
      text: "Christmas Day, Mexico edition. From Cozumel we took a boat to the mainland, and the waves were so huge I honestly thought I was going to die. The upside: I saw flying fish for the very first time.\n\nChichén Itzá is proof that people in the past had more energy, more skills and definitely fewer naps than me. The pyramid of El Castillo is even more impressive in person. And the tacos? Explosive.\n\nOn the way back a thunderstorm caught us and it poured. We were soaked to the bone, but there was a mariachi band on board, so nobody cared about the rain anymore.\n\nMexico, I love you. I love tacos and I would die for a margarita. In tacos we trust!",
      recommend: [
        "Take a seasickness tablet before the boat from Cozumel to the mainland, the crossing can be rough",
        "Get to Chichén Itzá early to beat the heat and the crowds",
        "Swim in a cenote nearby",
        "Bring water, a hat, sunscreen and a rain jacket"
      ],
      foods: [
        { name: "Tacos", note: "10/10, every single time" },
        { name: "Cochinita pibil", note: "Slow-roasted pork, the Yucatán speciality" },
        { name: "Margarita", note: "Not food, but I would die for one" }
      ],
      instagram: ["https://www.instagram.com/p/DSyCqs1iSSg/"]
    },
    {
      name: "Belize City", country: "Belize",
      lat: 17.5046, lng: -88.1962, route: [17.45, -88],
      year: 2025, date: "2025-12-26", icon: "boat",
      text: "Belize River safari vibes: crocodiles yes, birds yes, dolphins yes, iguanas yes, manatees no (they were on vacation).\n\nBelize is all about nature, and the boat ride along the river felt like a real-life documentary.",
      recommend: [
        "Do a river safari to spot crocodiles and birds",
        "Visit a Maya site like Altun Ha",
        "Go snorkelling or diving on the barrier reef"
      ],
      foods: [
        { name: "Rice and beans with stew chicken", note: "The Belizean classic" },
        { name: "Fry jacks", note: "Fried dough for breakfast" },
        { name: "Fresh conch or fish", note: "Caribbean style" }
      ],
      instagram: ["https://www.instagram.com/p/DS3RRvpDTpM/"]
    },
    {
      name: "Roatán", country: "Honduras",
      lat: 16.3239, lng: -86.53,
      year: 2025, date: "2025-12-27", icon: "sloth",
      text: "Wildlife mode: on. Real-life Zootopia unlocked in Honduras. I met Flash the sloth, who serves slow drama and is so chill he only poops once a week.\n\nNature is wild: monkeys are like criminals and parrots are definitely the fashion icons. 10/10, would survive the chaos again.",
      recommend: [
        "Visit an animal sanctuary to meet sloths, monkeys and parrots",
        "Go snorkelling, the reef around Roatán is beautiful",
        "Spend an afternoon at West Bay Beach"
      ],
      foods: [
        { name: "Baleadas", note: "Flour tortillas with beans, cheese and cream" },
        { name: "Coconut bread", note: "A Caribbean classic" },
        { name: "Fresh seafood", note: "Grilled fish right by the beach" }
      ],
      instagram: ["https://www.instagram.com/p/DTDsAeAiU-9/"]
    },
    {
      name: "Puerto Limón", country: "Costa Rica",
      lat: 9.9907, lng: -83.036,
      year: 2025, date: "2025-12-29", icon: "cocoa",
      text: "I've got 99 problems, but Costa Rica said \"Pura Vida, forget about them\". From Afro-Caribbean vibes to Bribri traditions: history, culture and rainforest, all in one day.\n\nAnd yes, I saw a sloth.",
      recommend: [
        "Do a rainforest tour and look for sloths",
        "Learn about the Bribri culture and its cocoa traditions",
        "Take it slow, Pura Vida is a lifestyle"
      ],
      foods: [
        { name: "Rice and beans", note: "The Caribbean version with coconut milk" },
        { name: "Gallo pinto", note: "Costa Rica's breakfast" },
        { name: "Fresh cocoa", note: "Tasted where it grows" }
      ],
      instagram: ["https://www.instagram.com/p/DTGtJSzCZvE/"]
    },
    {
      name: "Panama City", country: "Panama",
      lat: 8.9824, lng: -79.5199, route: [9.45, -79.9],
      year: 2025, date: "2025-12-30", icon: "canal",
      text: "The ship docked in Colón, on the Caribbean side of the canal. From the Atlantic to the Pacific: I stood at one of the Seven Wonders of Engineering and pretended I understood how it works.\n\nThe Panama Canal is impressive in person, and Panama City is a funny mix of skyscrapers and the colourful old town, Casco Viejo.",
      recommend: [
        "Watch the ships at the Miraflores Locks of the Panama Canal",
        "Walk around Casco Viejo",
        "Take a stroll along the Cinta Costera at sunset"
      ],
      foods: [
        { name: "Ceviche", note: "Fresh from the fish market" },
        { name: "Patacones", note: "Crispy fried plantains" },
        { name: "Sancocho", note: "Panama's chicken soup" }
      ],
      instagram: ["https://www.instagram.com/p/DTOeugaDQEv/"]
    },
    {
      name: "Cartagena", country: "Colombia",
      lat: 10.391, lng: -75.4794,
      year: 2025, date: "2025-12-31", icon: "coffee",
      text: "Everyone jokes about white powder in Colombia, and yes, they really sell it on the street: sugar for your coffee. Sorry Pablo, wrong business.\n\nI enjoyed Cartagena insanely much: colourful colonial streets, flowers on every balcony and a warmth that's more than just the weather.",
      recommend: [
        "Walk the old city walls at sunset",
        "Explore the colourful streets of Getsemaní",
        "Drink Colombian coffee as often as possible"
      ],
      foods: [
        { name: "Arepa de huevo", note: "Fried corn arepa with an egg inside" },
        { name: "Colombian coffee", note: "Sweet, strong and everywhere" },
        { name: "Fresh tropical fruit", note: "From the palenqueras in the old town" }
      ],
      instagram: ["https://www.instagram.com/p/DTTHeDgDS-M/"]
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
    "text": "50,000 steps under London's Christmas lights, and dinner in a church. Ho ho holy, should I confess?\n\nLondon at Christmas is pure magic: lights everywhere, markets, red buses and the London Eye glowing at night.",
    "recommend": [
      "Walk around Covent Garden, Oxford Street and Regent Street to see the Christmas lights",
      "Visit a Christmas market like Winter Wonderland in Hyde Park",
      "Wear comfortable shoes, you'll walk a lot"
    ],
    "foods": [
      { "name": "Fish and chips", "note": "A classic, preferably from a pub" },
      { "name": "Sunday roast", "note": "With Yorkshire pudding and lots of gravy" },
      { "name": "Mince pies", "note": "A must at Christmas time" }
    ],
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
    "text": "Me and the island crew living our best life. One of them was slower than my WiFi: the giant tortoises.\n\nMauritius is turquoise lagoons, sugar cane fields and the most relaxed rhythm imaginable.",
    "recommend": [
      "Meet the giant tortoises",
      "Take a catamaran trip to the islands",
      "Visit the Seven Coloured Earth in Chamarel"
    ],
    "foods": [
      { "name": "Dholl puri", "note": "Flatbread with curry, the best street food" },
      { "name": "Fish vindaye", "note": "Mauritian fish curry" },
      { "name": "Fresh tropical fruit", "note": "With chilli and salt" }
    ],
    "image": "",
    "thumb": "images/journal/mauritius.jpg",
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
    "lat": 48.1374,
    "lng": 11.5755,
    "date": "2016 · 2025",
    "title": "Postcards from my home in Germany",
    "text": "Germany has been my home since 2015. This is where I live, in Munich.\n\nMunich during Oktoberfest is something else: this is not a hangover, this is culture. If found, please return me to the beer tent.",
    "recommend": [
      "Go to the Oktoberfest at least once, ideally on a weekday",
      "Have a summer evening in a Munich beer garden",
      "Take a day trip to the lakes and the Alps"
    ],
    "foods": [
      { "name": "Brezn", "note": "A fresh Bavarian pretzel with butter" },
      { "name": "Weisswurst", "note": "Bavarian breakfast with sweet mustard, before noon" },
      { "name": "Kaiserschmarrn", "note": "Fluffy shredded pancake with apple sauce" }
    ],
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
    "marker": "home",
    "pinned": true
  },
  {
    "name": "China",
    "country": "China",
    "lat": 35.8617,
    "lng": 104.1954,
    "date": "2024 · 2025",
    "title": "Postcards from China",
    "text": "I'm back in China for the fourth time, so clearly I'm obsessed. I've fallen in love with the culture, the language and the people, and I'm learning Chinese, step by step.\n\nIn Chengdu I came for the pandas and stayed for the food. In Chongqing the hotpot was hotter than your spicy love life. In Wuxi a photographer surprised me with a Chinese poem just for me. In Qingdao I celebrated a wedding, in Xi'an my dad's dream came true at the Terracotta Army, and climbing the Great Wall in Beijing was more than a bucket-list moment: it was my dad's dream too. China feels less like a destination now and more like a part of me.",
    "recommend": [
      "See the pandas in Chengdu, go early in the morning",
      "Visit the Terracotta Army in Xi'an",
      "Climb the Great Wall at a quieter section like Mutianyu",
      "Learn a few words of Chinese, people really appreciate it"
    ],
    "foods": [
      { "name": "Chongqing hotpot", "note": "Spicy, numbing and unforgettable" },
      { "name": "Ròujiāmó", "note": "Xi'an's 'Chinese burger', 10/10" },
      { "name": "Dumplings", "note": "Everywhere, always, without flying them off the chopsticks" }
    ],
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
    "text": "France and I go way back. In 2015 I travelled through the south: Arles, the Roman aqueduct at Pont du Gard, Lyon and Provence. Paris has been calling me again and again ever since: 2015, 2016, 2023 and 2025.\n\nIf not now, when? Pardon my French, Paris is calling and I must go. La vie en rose.",
    "recommend": [
      "Walk along the Seine at sunset",
      "See the Pont du Gard in Provence",
      "Eat in Lyon, France's food capital",
      "Skip the queues and explore quieter neighbourhoods like Le Marais"
    ],
    "foods": [
      { "name": "Croissant", "note": "Fresh from a Paris bakery in the morning" },
      { "name": "Cheese", "note": "Lots of it, with a good baguette" },
      { "name": "Crêpes", "note": "Sweet or salty, from a street stand" }
    ],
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
    "name": "Balkan Road Trip",
    "country": "Romania, Hungary, Croatia, Bosnia & Serbia",
    "type": "roadtrip",
    "vehicle": "car",
    "marker": "car",
    "pinned": true,
    "highlight": 2,
    "loop": true,
    "lat": 43.6,
    "lng": 17.4,
    "date": "2025",
    "title": "My Balkan road trip",
    "seoTitle": "My Balkan Road Trip: Cluj to Dubrovnik and Back – Aya Draganova",
    "text": "One car, five countries and a big loop that started and ended in Cluj-Napoca. Budapest stole my heart first, then came Croatia: Zagreb, the waterfalls of Plitvice, Split and Dubrovnik, where I celebrated my birthday. From there I drove into Bosnia and Herzegovina for Sarajevo, on to Belgrade and finally back home to Cluj.\n\nThree countries in, my passport was blushing. By the end it was five, and the car had earned a very long nap.",
    "recommend": [
      "Sort out tolls before you go: Hungary and Romania use e-vignettes, Croatia and Serbia have toll booths",
      "Check that your car insurance covers Bosnia and Herzegovina and Serbia (green card)",
      "Plan extra time at the non-EU borders",
      "Take the Croatian coast slowly, the views are worth every stop"
    ],
    "image": "",
    // Reise mit dem Auto: wie die Kreuzfahrt, aber mit Straße und Auto. loop: true = die Route
    // führt am Ende zurück zum ersten Stopp. story: optional, Slug einer eigenen Story zum Ort (Link).
    // icon: flag, bridge, heart, waterfall, column, tower, cezve, fortress (und alle der Kreuzfahrt)
    "stops": [
      {
        name: "Cluj-Napoca", country: "Romania",
        lat: 46.7712, lng: 23.6236,
        year: 2025, icon: "flag",
        text: "Start and finish line. I packed the car in Cluj-Napoca, pointed it west, and eight stops and five countries later the road brought me right back here."
      },
      {
        name: "Budapest", country: "Hungary",
        lat: 47.4979, lng: 19.0402,
        year: 2025, icon: "bridge",
        text: "I kicked off my grand Balkan adventure in the vibrant heart of Budapest, where the food is so good you'll consider applying for citizenship after one goulash.\n\nI spent my days wandering between stunning sights and my nights in a passionate love affair with lángos and paprika everything.",
        recommend: [
          "Relax in one of the thermal baths, like Széchenyi",
          "Walk along the Danube at night, when the Parliament is lit up",
          "Visit the ruin bars in the Jewish Quarter"
        ],
        foods: [
          { name: "Goulash", note: "The reason to apply for citizenship" },
          { name: "Lángos", note: "Fried dough with sour cream and cheese" },
          { name: "Chimney cake", note: "Kürtőskalács, sweet and warm" }
        ],
        instagram: ["https://www.instagram.com/p/DI9X5s6s5yK/"]
      },
      {
        name: "Zagreb", country: "Croatia",
        lat: 45.815, lng: 15.9819,
        year: 2025, icon: "heart",
        text: "First stop in Croatia: Zagreb, an easy-going capital with a pretty Upper Town, red licitar hearts in every souvenir shop and a coffee culture that is taken very seriously.",
        recommend: [
          "Ride the tiny funicular up to the Upper Town",
          "Look for the tiled roof of St. Mark's Church",
          "Browse Dolac market in the morning"
        ],
        foods: [
          { name: "Štrukli", note: "Dough filled with cottage cheese, baked or boiled" },
          { name: "Zagreb schnitzel", note: "Filled with ham and cheese, very generous" },
          { name: "Kremšnita", note: "Custard cream slice, a classic dessert" }
        ]
      },
      {
        name: "Plitvice Lakes", country: "Croatia",
        lat: 44.8654, lng: 15.582,
        year: 2025, icon: "waterfall",
        text: "Plitvice looks like someone turned up the saturation: turquoise lakes stepping down into each other, connected by waterfalls and wooden boardwalks right above the water.",
        recommend: [
          "Arrive at opening time, the boardwalks get busy later",
          "Walk to Veliki slap, the biggest waterfall",
          "Wear proper shoes, the paths can be wet"
        ],
        foods: [
          { name: "Grilled trout", note: "Fresh from the region" },
          { name: "Spit-roasted lamb", note: "A roadside classic on the way to the coast" }
        ]
      },
      {
        name: "Split", country: "Croatia",
        lat: 43.5081, lng: 16.4402,
        year: 2025, icon: "column",
        text: "Split is a city living inside a Roman emperor's palace: cafés, shops and homes squeezed between ancient walls, and the Riva promenade right on the sea.",
        recommend: [
          "Get lost in the alleys of Diocletian's Palace",
          "Climb the bell tower of St. Domnius for the view",
          "Walk up Marjan hill for sunset"
        ],
        foods: [
          { name: "Pašticada", note: "Slow-cooked Dalmatian beef stew" },
          { name: "Soparnik", note: "Thin pie filled with Swiss chard" },
          { name: "Grilled fish", note: "Simple, with olive oil and blitva" }
        ]
      },
      {
        name: "Dubrovnik", country: "Croatia",
        lat: 42.6507, lng: 18.0944,
        year: 2025, icon: "tower",
        text: "I celebrated my birthday in Dubrovnik in the middle of this road trip. Another year older, seeing life with wonder, laughter and just the right amount of glitter.\n\nDon't worry, I've still got my pink glasses on.",
        recommend: [
          "Walk the city walls early in the morning or late afternoon",
          "Take a boat to the island of Lokrum",
          "Ride the cable car up to Mount Srđ for the view at sunset"
        ],
        foods: [
          { name: "Black risotto", note: "Made with squid ink, Dalmatian style" },
          { name: "Fresh seafood", note: "Grilled, by the Adriatic" },
          { name: "Rožata", note: "Dubrovnik's custard pudding" }
        ],
        instagram: ["https://www.instagram.com/p/DJrub_jMyy3/"]
      },
      {
        name: "Sarajevo", country: "Bosnia and Herzegovina",
        lat: 43.8563, lng: 18.4131,
        year: 2025, icon: "cezve",
        text: "After Budapest stole my heart, I rolled my way into Croatia, where the Adriatic sparkled, the seafood sizzled and I somehow convinced myself that burek counts as a cultural experience.\n\nFrom there I dove into Bosnia and Herzegovina, where the coffee is strong, the ćevapi stronger and the history so rich it should be paying taxes. Three countries in and my passport is blushing.",
        recommend: [
          "Wander through Baščaršija, Sarajevo's old bazaar",
          "Drink Bosnian coffee the traditional way",
          "Learn about the city's history, it's moving and important"
        ],
        foods: [
          { name: "Ćevapi", note: "Grilled meat in somun bread with onions" },
          { name: "Burek", note: "Flaky meat pie, a cultural experience" },
          { name: "Bosnian coffee", note: "Strong, served with a sugar cube and lokum" }
        ],
        instagram: ["https://www.instagram.com/p/DJHqueNMnn6/"]
      },
      {
        name: "Belgrade", country: "Serbia",
        lat: 44.7866, lng: 20.4489,
        year: 2025, icon: "fortress", story: "belgrade",
        text: "The last big stop before heading home, and a reunion: back in Belgrade, where the Sava flows into the Danube right below Kalemegdan fortress.",
        recommend: [
          "Walk around Kalemegdan Fortress at sunset",
          "Stroll down Knez Mihailova Street"
        ],
        foods: [
          { name: "Pljeskavica", note: "The Serbian burger" },
          { name: "Kajmak", note: "Creamy, salty and on everything" }
        ]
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
    "text": "South Africa is where the wildlife is wild, the people are friendly and the barbecues are legendary, even if the elephants sometimes forget to use deodorant.\n\nAt the southwest tip of Africa, the Cape of Good Hope rocks: penguins waddle, ostriches prance and monkeys play. It's not just a trip, it's an ostrich-sized adventure.",
    "recommend": [
      "Drive the Garden Route at your own pace",
      "Visit the penguins at Boulders Beach",
      "Go to the Cape of Good Hope and Cape Point",
      "Join a braai, the South African barbecue"
    ],
    "foods": [
      { "name": "Braai", "note": "Legendary barbecue with friends" },
      { "name": "Bobotie", "note": "Spiced minced meat with an egg topping" },
      { "name": "Biltong", "note": "Dried meat, perfect for road trips" }
    ],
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
    "text": "I tried to waltz through Austria but ended up more like a lost tourist in Slovakia. Getting lost turned out to be the best part: cobblestone streets, castles and very relaxed vibes.",
    "recommend": [
      "Walk around Bratislava's old town",
      "Go up to the castle for the view over the Danube",
      "Combine it with Vienna, it's only an hour away"
    ],
    "foods": [
      { "name": "Bryndzové halušky", "note": "Potato dumplings with sheep cheese" },
      { "name": "Kofola", "note": "The Slovak cola" },
      { "name": "Trdelník", "note": "Sweet rolled pastry" }
    ],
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
    "text": "I explored Prague one cobblestone at a time, and by \"exploring\" I mean eating my way through this fairytale city.\n\nThe old town, the castle and the bridges look like they're straight out of a storybook.",
    "recommend": [
      "Cross Charles Bridge early in the morning",
      "Visit Prague Castle and the Lesser Town",
      "Go to a traditional Czech pub"
    ],
    "foods": [
      { "name": "Svíčková", "note": "Beef in a creamy sauce with dumplings" },
      { "name": "Czech beer", "note": "Fresh from the tap" },
      { "name": "Trdelník", "note": "Sweet pastry, ideally with ice cream" }
    ],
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
    "text": "My motto that year was \"just do it\", and Tunisia was the perfect place for it. Sidi Bou Said's blue and white houses, the desert and the sweetest desserts.",
    "recommend": [
      "Walk through the blue and white streets of Sidi Bou Said",
      "Visit the ruins of Carthage",
      "Explore the medina in Tunis"
    ],
    "foods": [
      { "name": "Brik", "note": "Crispy pastry with egg and tuna" },
      { "name": "Couscous", "note": "Fluffy and served with lots of vegetables" },
      { "name": "Mint tea with pine nuts", "note": "Sweet, in a café overlooking the sea" }
    ],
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
    "text": "Wherever you go becomes a part of you somehow. Be prepared for an adventure when coming here, and be willing to let go of what you believe to be \"right\" or \"normal\" and just accept India for what it is.\n\nThe Taj Mahal, the colours, the saris: India was an overwhelming and beautiful experience.",
    "recommend": [
      "See the Taj Mahal at sunrise",
      "Go with an open mind and a lot of patience",
      "Wear a sari at least once"
    ],
    "foods": [
      { "name": "Butter chicken", "note": "Creamy and comforting" },
      { "name": "Masala chai", "note": "Spiced tea, everywhere and all day" },
      { "name": "Naan", "note": "Fresh from the tandoor" }
    ],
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
    "text": "Pyramids, camels and ancient treasures, just another day in Egypt! The pyramids are even more impressive in person, and a trip on the Nile feels like travelling back in time.",
    "recommend": [
      "See the pyramids of Giza, early in the morning",
      "Take a cruise or felucca ride on the Nile",
      "Visit the temples of Luxor and Karnak"
    ],
    "foods": [
      { "name": "Koshari", "note": "Rice, lentils and pasta, the national dish" },
      { "name": "Falafel (ta'meya)", "note": "Made with fava beans" },
      { "name": "Fresh mango juice", "note": "So sweet and so good" }
    ],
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
    "text": "I celebrated my 22nd birthday in Dubai: sunshine, luxury and pure happiness. In Abu Dhabi we went on a desert safari: camels, sand dunes and the endless desert.",
    "recommend": [
      "Go on a desert safari with dune bashing",
      "See the Sheikh Zayed Mosque in Abu Dhabi",
      "Watch the sunset from a rooftop in Dubai"
    ],
    "foods": [
      { "name": "Shawarma", "note": "Cheap, quick and perfect" },
      { "name": "Dates", "note": "In every variation" },
      { "name": "Luqaimat", "note": "Sweet dumplings with date syrup" }
    ],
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
    "text": "Pink is my favourite colour, and Lisbon's Pink Street was my favourite place to be. I just loved it!\n\nLisbon is hills, trams, tiles and views over the river.",
    "recommend": [
      "Visit Pink Street (Rua Nova do Carvalho)",
      "Ride the historic Tram 28",
      "Watch the sunset from a miradouro (viewpoint)"
    ],
    "foods": [
      { "name": "Pastel de nata", "note": "Ideally still warm, with cinnamon" },
      { "name": "Grilled sardines", "note": "Especially in summer" },
      { "name": "Bifana", "note": "Pork sandwich, a simple classic" }
    ],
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
    "text": "It must be pink day! Belgrade was all about parties and good vibes, and I took my mom's shoes.",
    "recommend": [
      "Walk around Kalemegdan Fortress at sunset",
      "Experience the nightlife on the river (splavovi)",
      "Stroll down Knez Mihailova Street"
    ],
    "foods": [
      { "name": "Pljeskavica", "note": "The Serbian burger" },
      { "name": "Ćevapi", "note": "Grilled with onions and kajmak" },
      { "name": "Burek", "note": "Best for breakfast with yoghurt" }
    ],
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
    "text": "Family isn't an important thing, it's everything. Amsterdam with my family: canals, bikes, narrow houses and lots of smiles.",
    "recommend": [
      "Take a canal boat tour",
      "Rent a bike, but watch out for the locals",
      "Visit the Rijksmuseum or the Van Gogh Museum"
    ],
    "foods": [
      { "name": "Stroopwafel", "note": "Fresh and warm from the market" },
      { "name": "Poffertjes", "note": "Mini pancakes with powdered sugar" },
      { "name": "Bitterballen", "note": "Fried snacks, best with a drink" }
    ],
    "image": "",
    "thumb": "images/journal/amsterdam.jpg",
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
    "text": "Switzerland is snow, mountains and lots of chocolate. Snowboarding in Arosa, chocolate (again) in Zermatt and the Rhine Falls in summer.",
    "recommend": [
      "Go snowboarding or skiing in the Alps",
      "See the Matterhorn in Zermatt",
      "Visit the Rhine Falls, the largest waterfall in Europe"
    ],
    "foods": [
      { "name": "Swiss chocolate", "note": "Again and again" },
      { "name": "Cheese fondue", "note": "Perfect after a day in the snow" },
      { "name": "Rösti", "note": "Crispy grated potatoes" }
    ],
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
    "text": "Turkey with my family: Istanbul, where East meets West, and the ancient city of Ephesus, surrounded by green.",
    "recommend": [
      "Explore Istanbul's Grand Bazaar",
      "Take a ferry across the Bosphorus",
      "Visit the ruins of Ephesus"
    ],
    "foods": [
      { "name": "Turkish breakfast", "note": "A huge spread with cheese, olives and tea" },
      { "name": "Baklava", "note": "Sweet and full of pistachios" },
      { "name": "Simit", "note": "Sesame bread ring from a street stand" }
    ],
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
    "text": "Bali, back in 2016: rice terraces, temples, beaches and a lush green island that's impossible to forget.",
    "recommend": [
      "Visit the rice terraces of Tegallalang",
      "See a temple at sunset, like Uluwatu",
      "Spend some time in Ubud"
    ],
    "foods": [
      { "name": "Nasi goreng", "note": "Indonesian fried rice" },
      { "name": "Satay", "note": "Grilled skewers with peanut sauce" },
      { "name": "Fresh smoothie bowls", "note": "Colourful and full of fruit" }
    ],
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
    "text": "Hong Kong, back in 2016: skyscrapers, neon lights and a city that never stops.",
    "recommend": [
      "Ride the Peak Tram up to Victoria Peak",
      "Take the Star Ferry across the harbour",
      "Watch the Symphony of Lights in the evening"
    ],
    "foods": [
      { "name": "Dim sum", "note": "Ideally for brunch" },
      { "name": "Egg tarts", "note": "Sweet and warm" },
      { "name": "Pineapple bun", "note": "With a slice of butter" }
    ],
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
  "Austria", "Croatia", "Estonia", "Finland", "Hong Kong", "Lithuania", "Monaco", "Morocco",
  "North Macedonia", "Norway", "Poland", "Slovenia", "Vatican"
];
