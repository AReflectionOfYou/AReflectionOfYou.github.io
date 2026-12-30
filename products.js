/*
  The product list. The home page builds its cards from this file.

  To rename a product, change its "name".
  To add a product, copy one line and edit it.
  To move a product to another panel, change "panel" to "instant" (Make Memories, no setup),
  "setup" (Make Memories, some setup), "keep" (Keep Memories) or "understand" (Understanding Each Other).

  The Lores panel ("lores") has one card, which opens the Lores page (lores/). Lore games are
  not listed here: to add one, add an entry to lores/games.js and put its icon in icons/.

  status: "live", "construction" (under construction), or "soon" (coming soon)
  link:   the page or repo to open, or "" for no link yet
  icon:   optional picture shown on the card, from the icons folder
  cta:    optional button text, instead of "Play now" / "Take a look"
  note:   optional heads-up shown on the card, for anything unusual about getting started
  labId:  optional U Lab app id. When that app is "graduated" in U Lab's apps.json, the card shows
          "Shaped in U Lab" and its contributors. A graduated lab app with a "panel" in apps.json
          and no card here gets a card added automatically.
*/
const PRODUCTS = [
  // Make Memories, instant play: games that need no setup
  { panel: "instant", name: "Swing Time",       status: "live",         description: "Swing your phone to ring virtual handbells and play music together.", link: "https://areflectionofyou.github.io/SwingTimeGame/", icon: "icons/swing-time.svg",
    note: "Best started on a shared tablet or laptop screen. Phones join by scanning a QR code." },
  { panel: "instant", name: "Two of You",       status: "live",         description: "A memory game to play together.", link: "https://areflectionofyou.github.io/TwoOfYouGame/", icon: "icons/two-of-you.png",
    note: "Played on a single device. A tablet or phone is best." },

  // Make Memories, some setup needed
  { panel: "setup", name: "Quartets of You",  status: "live",         description: "Find the hidden groups of four in this word game.", link: "https://areflectionofyou.github.io/QuartetsOfYouGame/", icon: "icons/quartets-of-you.svg" },
  { panel: "setup", name: "Quartets of You Puzzle Packs", status: "live", description: "Write your own Quartets of You puzzles, host them for free, and share a link to play them.", link: "https://github.com/AReflectionOfYou/quartets-puzzle-pack-template", icon: "icons/quartets-of-you.svg",
    cta: "Use the template", note: "For people comfortable with GitHub: it's a template repository with sample packs and a check that catches mistakes." },
  { panel: "setup", name: "Hidden Gift Sheets", status: "live", description: "Make printable wrapping-paper sheets with a hidden 3D picture of the gift. Relax your eyes and the surprise rises out of the paper.", link: "https://areflectionofyou.github.io/HiddenGifts/", icon: "icons/hidden-gifts.svg",
    cta: "Make a sheet", note: "Needs a printer. Print at 100% (\"Actual size\"), double-sided." },
  { panel: "setup", name: "A Glimpse of You", status: "live",         description: "Figure out who is in the photo with yes/no questions, played together on your home network.", link: "https://github.com/AReflectionOfYou/AGlimpseOfYouGame", icon: "icons/a-glimpse-of-you.svg",
    cta: "Set it up", note: "Needs some computer setup: you install it on a Mac or PC and start it from Terminal. Phones then join over your home WiFi." },

  // Keep Memories: tools that hold on to the memories you already have
  { panel: "keep", name: "Photo Stories Desktop", status: "live", description: "Tell the stories behind your special photos, name the people in them, and keep it all in a permanent archive. For Mac, Windows and Linux.", link: "https://github.com/AReflectionOfYou/PhotoStoriesDesktop/releases/latest",
    cta: "Download", note: "In alpha testing: the app is still being tested, so expect some rough edges." },
  { panel: "keep", name: "Photo Stories Mobile",  status: "soon", description: "Capture photos and the stories behind them on your phone.", link: "" },
  { panel: "keep", name: "Biographies",      status: "soon",         description: "Life stories drawn from interviews, from first questions to finished keepsake.", link: "" },

  // Understanding Each Other: short activities about how someone else may experience the world
  { panel: "understand", name: "In Their Shoes", status: "soon", description: "A few minutes a week to see the world the way someone else might, starting with ADHD and dyslexia. No score, no accounts.", link: "" },

  // Lores: one card for the page that lists every Lore game (the games themselves are in lores/games.js)
  { panel: "lores", name: "The Lore games", status: "live", description: "15 questions on one topic, from easy to really hard, with a score to share. Play alone or read them aloud to a group.", link: "lores/", cta: "See the games" },
];

const PANELS = ["instant", "setup", "keep", "understand", "lores"];

const STATUS_LABELS = {
  live: "",
  construction: "Under construction",
  soon: "Coming soon",
};

// Build the cards. You should not need to change anything below this line.
function renderProducts() {
  for (const panel of PANELS) {
    const list = document.getElementById(panel + "-list");
    if (!list) continue;
    list.textContent = "";

    for (const p of PRODUCTS.filter((item) => item.panel === panel)) {
      const item = document.createElement("li");
      const card = document.createElement(p.link ? "a" : "div");
      card.className = "card" + (p.status === "live" ? "" : " card-muted");
      if (p.link) card.href = p.link;

      if (p.icon) {
        const icon = document.createElement("img");
        icon.className = "card-icon";
        icon.src = p.icon;
        icon.alt = ""; // decorative: the name is right beside it
        card.append(icon);
      }

      const title = document.createElement("h3");
      title.className = "card-name";
      title.textContent = p.name;
      card.append(title);

      const label = STATUS_LABELS[p.status];
      if (label) {
        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = label;
        card.append(badge);
      }

      const text = document.createElement("p");
      text.className = "card-text";
      text.textContent = p.description;
      card.append(text);

      if (p.note) {
        const note = document.createElement("p");
        note.className = "card-note";
        note.textContent = p.note;
        card.append(note);
      }

      if (p.lab) {
        const lab = document.createElement("p");
        lab.className = "card-lab";
        lab.textContent = p.lab;
        card.append(lab);
      }

      if (p.link) {
        const cta = document.createElement("span");
        cta.className = "card-cta";
        cta.textContent = p.cta || (p.status === "live" ? "Play now" : "Take a look");
        cta.setAttribute("aria-hidden", "true");
        card.append(cta);
      }

      item.append(card);
      list.append(item);
    }
  }
}

renderProducts();

// Apps that graduated from U Lab (https://areflectionofyou.github.io/ULab/). U Lab's apps.json is the
// source: graduating an app there is enough, with no change here.
async function addLabGraduates() {
  try {
    const res = await fetch("/ULab/apps.json", { cache: "no-cache" });
    if (!res.ok) return;
    const apps = (await res.json()).apps || [];
    showInLab(apps.filter((a) => a.status === "in-lab" && a.name));
    let changed = false;
    for (const a of apps) {
      if (a.status !== "graduated") continue;
      const names = (a.contributors || []).map((c) => (typeof c === "string" ? c : c && c.name)).filter(Boolean);
      const lab = "Shaped in U Lab" + (names.length ? ", with thanks to " + names.join(", ") : "") + ".";
      const existing = PRODUCTS.find((p) => p.labId === a.id);
      if (existing) existing.lab = lab;
      else if (PANELS.includes(a.panel) && a.panel !== "lores") PRODUCTS.push({ panel: a.panel, name: a.name, status: "live", description: a.description || "", link: a.url, icon: a.icon, cta: a.cta, lab, labId: a.id });
      else {
        // Lore games are listed on the Lores page (lores/games.js), never as home page cards.
        if (a.panel) console.warn(`U Lab app ${a.id}: panel "${a.panel}" can't take a card here`);
        continue;
      }
      changed = true;
    }
    if (changed) renderProducts();
  } catch (e) {
    // U Lab unreachable (or opened from a local file): the page works without it.
  }
}

// Name the apps in U Lab right now on the U Lab line below the panels: "In the lab now: Ensemble of You."
function showInLab(apps) {
  const line = document.querySelector(".lab-link");
  if (!line || !apps.length) return;
  const span = document.createElement("span");
  span.className = "lab-now";
  span.append("In the lab now: ");
  apps.forEach((a, i) => {
    if (i) span.append(i === apps.length - 1 ? " and " : ", ");
    const link = document.createElement("a");
    link.href = a.url || "ULab/";
    link.textContent = a.name;
    span.append(link);
  });
  span.append(".");
  line.append(" ", span);
}

addLabGraduates();
