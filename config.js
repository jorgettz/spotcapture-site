/* Οι ρυθμίσεις όλου του site. Οδηγίες: README.md */
window.SITE = {
  // Πού σου γράφουν οι μαθητές, π.χ. "https://t.me/..." ή "mailto:..."
  // Όσο είναι κενό, δεν εμφανίζεται κουμπί επικοινωνίας.
  contact: "",

  // Link για το SpotCapture-Setup.exe. Κενό = η σελίδα ευχαριστίας λέει ότι το link θα σταλεί με email.
  download: "",

  // Φαίνονται στην πολιτική απορρήτου.
  owner: "",
  email: "",

  // Screenshots από το πρόγραμμα, μέσα στο assets/. Κενό = το section δεν εμφανίζεται.
  // π.χ. { src: "assets/library.png", el: "Η library", en: "The library" }
  screens: [],


  // Τα μαθήματα στο Coaching
  lessons: [
    {
      access: "free",                     // "free" ή "locked"
      url: "flop-study/index.html",
      boards: ["As8h3d", "QsQh6d", "Jh7h4h", "Kh7d5d", "9d8h7s", "6s5h3d"],
      el: {
        title: "C-bet στο flop: BTN εναντίον BB",
        text: "Πότε ποντάρω, με τι size, και τι αλλάζει απέναντι σε station, nit και maniac. Έξι flop στα 48bb, με πλέγμα χεριών και εξάσκηση."
      },
      en: {
        title: "Flop c-bet: BTN versus BB",
        text: "When I bet, what size I use, and what changes against a station, a nit and a maniac. Six flops at 48bb, with a hand grid and a trainer."
      }
    }
    /* Κλειστό μάθημα: μόνο τίτλος και περιγραφή, ΠΟΤΕ το αρχείο.
    ,{
      access: "locked",
      el: { title: "Τίτλος", text: "Τι μαθαίνει ο μαθητής." },
      en: { title: "Title", text: "What the student learns." }
    }
    */
  ]
};
