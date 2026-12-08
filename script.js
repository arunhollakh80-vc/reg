const form = document.getElementById("regForm");
const dob = document.getElementById("dob");
const error = document.getElementById("error");

// Allow only people aged 18 or above
const d = new Date();
d.setFullYear(d.getFullYear() - 18);
const pad = n => String(n).padStart(2, "0");
dob.max = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());

// Load the saved member count
let total = 0;
try { total = Number(localStorage.getItem("atcCount")) || 0; } catch (e) {}
document.getElementById("count").textContent = total;

// Switch between the form page and the success page
function showPage(success) {
  document.getElementById("formPage").hidden = success;
  document.getElementById("successPage").hidden = !success;
  window.scrollTo(0, 0);
}

function register() {
  // Show the first field that is empty or wrong
  const bad = [...form.querySelectorAll("input, select")].find(el => !el.checkValidity());
  if (bad) {
    const label = bad.type === "checkbox" ? "the rules checkbox" : bad.labels[0].textContent;
    error.textContent = "Please check: " + label;
    bad.focus();
    return;
  }
  error.textContent = "";
  const val = id => document.getElementById(id).value.trim();

  total++;
  document.getElementById("count").textContent = total;
  try { localStorage.setItem("atcCount", total); } catch (e) {}

  document.getElementById("code").textContent =
    "ATC-" + Math.floor(100000 + Math.random() * 900000);

  const rows = [
    ["Member Number", total],
    ["Name", val("name")],
    ["Email", val("email")],
    ["Contact", val("phone")],
    ["City", val("city")],
    ["Category", val("category")],
    ["Level", val("level")],
    ["Style", val("style")],
    ["Capital", val("capital")],
    ["Nickname", val("team")]
  ];
  const details = document.getElementById("details");
  details.textContent = "";
  rows.forEach(([label, value]) => {
    const line = document.createElement("div");
    const b = document.createElement("b");
    b.textContent = label + ": ";
    line.append(b, String(value));
    details.appendChild(line);
  });

  form.reset();
  showPage(true);
}

document.getElementById("regBtn").addEventListener("click", register);
document.getElementById("backBtn").addEventListener("click", () => showPage(false));

// Reset button clears the fields (built in) and the error message
form.addEventListener("reset", () => { error.textContent = ""; });

// Enter key registers, except when a button is focused
form.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    register();
  }
});