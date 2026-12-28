# SpotCapture site

Στατικό site, χωρίς build.

- `index.html`: το πρόγραμμα και η εγγραφή στο beta
- `coaching/`: το section Coaching με τα μαθήματα
- `config.js`: **όλες οι ρυθμίσεις**

## Ανέβασμα

1. Φτιάξε public repo στο GitHub και ανέβασε τα **περιεχόμενα** αυτού του φακέλου.
2. Στο Netlify: **Add new project → Import from GitHub**, διάλεξε το repo, χωρίς build command, publish directory `.`
3. Netlify → **Forms → Enable form detection**, και μετά ξανά deploy. Τα emails φαίνονται εκεί.

Στο GitHub Pages το site ανοίγει κανονικά, αλλά **η φόρμα εγγραφής δεν δουλεύει**.

## Πριν βγει δημόσια, συμπλήρωσε στο `config.js`

`owner`, `email` (πολιτική απορρήτου), `contact` (κουμπί στο Coaching), `download` (link του .exe), `screens` (screenshots).

## Μαθήματα

Ανοιχτό: βάλε το στο `coaching/ονομα/index.html` και πρόσθεσε εγγραφή στα `lessons`.

Κλειστό: `access: "locked"`, μόνο τίτλος και περιγραφή. **Μην ανεβάσεις το αρχείο του**: σε public repo το βλέπουν όλοι, και μένει στο ιστορικό ακόμα κι αν το σβήσεις.
