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
    name: "Paris",
    country: "France",
    lat: 48.8566,
    lng: 2.3522,
    date: "Spring 2024",
    title: "Croissants by the Seine",
    text: "This is sample text. Tell the story of what you experienced, what you loved most, and the tips you'd pass on to others.\n\nAnd here's a second paragraph.",
    image: "",
    instagram: []
  },
  {
    name: "Tokyo",
    country: "Japan",
    lat: 35.6762,
    lng: 139.6503,
    date: "Autumn 2023",
    title: "Neon, ramen and cherry blossom dreams",
    text: "Sample text: write about your trip to Tokyo here.",
    image: ""
  },
  {
    name: "New York",
    country: "USA",
    lat: 40.7128,
    lng: -74.006,
    date: "Summer 2022",
    title: "The city that never sleeps",
    text: "Sample text: write about your trip to New York here.",
    image: ""
  },
  {
    name: "Lisbon",
    country: "Portugal",
    lat: 38.7223,
    lng: -9.1393,
    date: "Winter 2023",
    title: "Pastéis de nata and old yellow trams",
    text: "Sample text: write about your trip to Lisbon here.",
    image: ""
  }
];

// Länder, in denen du warst, aber (noch) ohne Bericht. Sie werden auf der Karte pink
// und zählen zum Fortschritt. Englische Namen, z.B. "Italy", "Spain", "Greece", "USA".
const visitedCountries = [
];
