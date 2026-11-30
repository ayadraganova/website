// =====================================================================
// Alles über dich – diese Datei steuert den Bereich "About".
// Texte auf Englisch. Leere Felder ("") werden automatisch ausgeblendet,
// so gibt es nie tote Links oder leere Zeilen.
// =====================================================================

const profile = {
  name: "Aya Draganova",
  email: "ayadraganova@gmail.com",

  // Porträtfoto, z.B. "images/aya.jpg" (Hochformat 4:5 sieht am besten aus).
  // Solange leer, erscheinen deine Initialen.
  photo: "images/aya.jpg",

  // Kurzer Einstiegssatz, groß dargestellt. *Wort* wird rosa hervorgehoben.
  intro: "Bulgarian at heart, based in *Munich*.",

  // Ein paar Absätze über dich
  bio: [
    "I grew up in Bulgaria and have called Germany home since 2015. These days I live in Munich and work as a consultant, and most of my free time goes into planning the next trip.",
    "This journal is my map of every place I've been so far: the beaches, the food and the small moments that made each one stick. Every story ends with what I'd tell a friend: what to do, and the three things you have to eat."
  ],

  // Steckbrief – leere Werte werden ausgeblendet
  facts: [
    { label: "Home", value: "Munich, Germany" },
    { label: "Work", value: "Consultant" },
    { label: "Languages", value: "Bulgarian, German, English, some Chinese" },
    { label: "Favourite place", value: "" },
    { label: "Next destination", value: "" }
  ],

  // Social Media – network bestimmt das Icon:
  // instagram, facebook, tiktok, linkedin, github, youtube, x, pinterest
  socials: [
    { network: "instagram", label: "Instagram", handle: "@_ayaa22_", url: "https://www.instagram.com/_ayaa22_/" },
    { network: "facebook",  label: "Facebook",  handle: "", url: "" },
    { network: "tiktok",    label: "TikTok",    handle: "", url: "" },
    { network: "linkedin",  label: "LinkedIn",  handle: "Aya Draganova", url: "https://www.linkedin.com/in/aya-draganova" },
    { network: "github",    label: "GitHub",    handle: "@ayadraganova", url: "https://github.com/ayadraganova" }
  ]
};
