async function loadTemplates() {
  const response = await fetch("templates.json");
  const templates = await response.json();

  const list = document.getElementById("video-list");
  list.innerHTML = "";

  templates.forEach(t => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
      <a href="${t.link}" target="_blank">
        <button>Download</button>
      </a>
    `;
    list.appendChild(card);
  });
}

loadTemplates();
