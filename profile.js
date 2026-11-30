// =====================================================================
// Alles über dich – diese Datei steuert den Bereich "Über mich".
// Leere Felder ("") werden auf der Seite automatisch ausgeblendet,
// so gibt es nie tote Links oder leere Zeilen.
// =====================================================================

const profile = {
  name: "Aya Draganova",
  email: "ayadraganova@gmail.com",

  // Porträtfoto, z.B. "images/aya.jpg" (Hochformat 4:5 sieht am besten aus).
  // Solange leer, erscheinen deine Initialen.
  photo: "",

  // Kurzer Einstiegssatz, groß dargestellt
  intro: "Platzhalter: Ein Satz, der zeigt, wer du bist und warum du reist.",

  // Ein paar Absätze über dich
  bio: [
    "Platzhalter: Erzähl hier, was du machst, wo du lebst und wie du zum Reisen gekommen bist.",
    "Platzhalter: Was suchst du an einem neuen Ort? Was nimmst du mit nach Hause? Was erwartet Leserinnen und Leser in deinem Journal?"
  ],

  // Steckbrief – leere Werte werden ausgeblendet
  facts: [
    { label: "Zuhause", value: "" },
    { label: "Beruf", value: "" },
    { label: "Sprachen", value: "" },
    { label: "Lieblingsort", value: "" },
    { label: "Nächstes Ziel", value: "" }
  ],

  // Social Media – network bestimmt das Icon:
  // instagram, facebook, tiktok, linkedin, github, youtube, x, pinterest
  socials: [
    { network: "instagram", label: "Instagram", handle: "", url: "" },
    { network: "facebook",  label: "Facebook",  handle: "", url: "" },
    { network: "tiktok",    label: "TikTok",    handle: "", url: "" },
    { network: "linkedin",  label: "LinkedIn",  handle: "", url: "" },
    { network: "github",    label: "GitHub",    handle: "@ayadraganova", url: "https://github.com/ayadraganova" }
  ]
};
