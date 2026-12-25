/*
  The Lore games, listed on the Lores page (lores/index.html).

  To add a game, copy one entry and edit it, and put the game's icon in the icons folder.
  name:    the game's name, one word ending in "Lore"
  caption: the game's caption, from its quiz.js: a little background and why it has its name
  link:    the game's address
  icon:    the game's icon, from the icons folder (the path starts with ../ because this page is in lores/)
*/
const LORE_GAMES = [
  {
    name: "PurpleLore",
    caption: "Purple is what Minnesota Vikings fans wear, and lore is what they pass down: the great teams, the heartbreaks and the stories everyone tells. The team's name isn't in the title because a fan made this, not the team.",
    link: "https://areflectionofyou.github.io/PurpleLore/",
    icon: "../icons/purple-lore.svg",
  },
];

// Build the list. You should not need to change anything below this line.
(function () {
  const list = document.getElementById("lore-list");
  if (!list) return;
  for (const g of LORE_GAMES) {
    const item = document.createElement("li");
    const card = document.createElement("a");
    card.className = "card";
    card.href = g.link;

    if (g.icon) {
      const icon = document.createElement("img");
      icon.className = "card-icon";
      icon.src = g.icon;
      icon.alt = ""; // decorative: the name is right beside it
      card.append(icon);
    }

    const title = document.createElement("h3");
    title.className = "card-name";
    title.textContent = g.name;
    card.append(title);

    const text = document.createElement("p");
    text.className = "card-text";
    text.textContent = g.caption;
    card.append(text);

    const cta = document.createElement("span");
    cta.className = "card-cta";
    cta.textContent = "Play now";
    cta.setAttribute("aria-hidden", "true");
    card.append(cta);

    item.append(card);
    list.append(item);
  }
})();
