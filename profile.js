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
  intro: "CEO of *pink* things.",

  // Ein paar Absätze über dich
  bio: [
    "Placeholder: tell people what you do, where you live, and how you got into travelling.",
    "Placeholder: what do you look for in a new place? What do you bring home with you? What can readers expect from your journal?"
  ],

  // Steckbrief – leere Werte werden ausgeblendet
  facts: [
    { label: "Home", value: "Munich, Germany" },
    { label: "Work", value: "" },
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
