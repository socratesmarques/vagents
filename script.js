"use strict";
const groups = {
  Duelista: ["Jett","Phoenix","Raze","Reyna","Yoru","Neon","Iso","Waylay"],
  Controlador: ["Brimstone","Viper","Omen","Astra","Harbor","Clove"],
  Iniciador: ["Sova","Breach","Skye","KAY/O","Fade","Gekko","Tejo"],
  Sentinela: ["Sage","Cypher","Killjoy","Chamber","Deadlock","Vyse"]
};
const agents = Object.entries(groups).flatMap(([role,names]) => names.map(name => ({name,role})));
const role = document.getElementById("role");
const history = [];
const list = document.getElementById("history");
const empty = document.getElementById("empty");
let last = null;
function renderHistory() {
  list.replaceChildren();
  for (const item of history) {
    const li = document.createElement("li");
    li.textContent = item.name + " — " + item.role;
    list.append(li);
  }
  empty.hidden = history.length > 0;
}
document.getElementById("draw").addEventListener("click", () => {
  let pool = agents.filter(a => role.value === "Todos" || a.role === role.value);
  if (!pool.length) return;
  if (pool.length > 1 && last) pool = pool.filter(a => a.name !== last.name);
  last = pool[Math.floor(Math.random() * pool.length)];
  document.getElementById("agent").textContent = last.name;
  document.getElementById("agent-role").textContent = last.role;
  history.unshift(last);
  if (history.length > 10) history.pop();
  renderHistory();
});
document.getElementById("clear").addEventListener("click", () => {
  history.length = 0;
  renderHistory();
});