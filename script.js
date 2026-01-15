const OWNER_CODE = "369369";
let tapCount = 0;

let codes = JSON.parse(localStorage.getItem("redeeverseCodes")) || [];

const container = document.getElementById("codesContainer");
const ownerPanel = document.getElementById("ownerPanel");
const adminList = document.getElementById("adminList");

function saveCodes() {
  localStorage.setItem("redeeverseCodes", JSON.stringify(codes));
}

function renderCodes() {
  container.innerHTML = "";
  codes.forEach(code => {
    if (code.status === "active") {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <h3>${code.name}</h3>
        <p>Release Date: ${code.date}</p>
        <p>Reward: ${code.pack}</p>
        <span class="badge active">ACTIVE</span>
      `;
      container.appendChild(div);
    }
  });
}

function addCode() {
  const name = codeName.value;
  const date = codeDate.value;
  const pack = codePack.value;
  const status = codeStatus.value;

  if (!name || !date || !pack) {
    alert("Fill all fields");
    return;
  }

  codes.push({ name, date, pack, status });
  saveCodes();
  renderCodes();
  renderAdmin();
}

function renderAdmin() {
  adminList.innerHTML = "";
  codes.forEach((c, i) => {
    adminList.innerHTML += `
      <p>
        ${c.name} (${c.status})
        <button onclick="toggleStatus(${i})">Toggle</button>
        <button onclick="deleteCode(${i})">Delete</button>
      </p>
    `;
  });
}

function toggleStatus(i) {
  codes[i].status = codes[i].status === "active" ? "expired" : "active";
  saveCodes();
  renderCodes();
  renderAdmin();
}

function deleteCode(i) {
  codes.splice(i, 1);
  saveCodes();
  renderCodes();
  renderAdmin();
}

function closeOwner() {
  ownerPanel.style.display = "none";
}

document.getElementById("header").addEventListener("click", () => {
  tapCount++;
  setTimeout(() => tapCount = 0, 700);

  if (tapCount === 3) {
    const input = prompt("Enter Owner Code");
    if (input === OWNER_CODE) {
      ownerPanel.style.display = "block";
      renderAdmin();
    } else {
      alert("Wrong Code");
    }
  }
});

renderCodes();