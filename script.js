const CORRECT_PIN = "1234";
let attempts = 0;
const MAX_ATTEMPTS = 5;

// Sticky header
const header = document.querySelector(".profile-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("is-sticky", window.scrollY > 10);
});

// Remove intro screen
setTimeout(() => document.getElementById("introScreen")?.remove(), 3500);

// Open PIN
function openPinModal() {
  const pinOverlay = document.getElementById("pinOverlay");
  const pinInput = document.getElementById("pinInput");
  const pinError = document.getElementById("pinError");
  pinOverlay.style.display = "flex";
  pinInput.value = "";
  pinError.style.display = "none";
  pinError.classList.remove("locked");
  pinInput.disabled = false;
  pinInput.focus();
}

// Close PIN 
function closePinModal() {
  document.getElementById("pinOverlay").style.display = "none";
}

// Verify PIN
function verifyPin() {
  const input = document.getElementById("pinInput");
  const error = document.getElementById("pinError");
  const modal = document.querySelector(".pin-modal");

  if (attempts >= MAX_ATTEMPTS) {
    error.textContent = "Too many attempts. Access locked.";
    error.classList.add("locked");
    error.style.display = "block";
    input.disabled = true;
    return;
  }

  if (input.value === CORRECT_PIN) {
    const govSection = document.getElementById("govSection");
    govSection.classList.remove("locked");
    govSection.classList.add("unlocked", "gov-glow");

    setTimeout(() => govSection.classList.remove("gov-glow"), 1000);
    document.querySelector(".pin-btn").style.display = "none";
    showGovMessage("Government IDs are now visible");
    closePinModal();
    attempts = 0;
  } else {
    attempts++;
    error.textContent = `Incorrect PIN. Try again (${MAX_ATTEMPTS - attempts} left)`;
    error.style.display = "block";
    modal.classList.remove("shake");
    void modal.offsetWidth;
    modal.classList.add("shake");
    input.value = "";
    input.focus();
  }
}

function showGovMessage(message) {
  const msg = document.createElement("div");
  msg.className = "gov-message";
  msg.textContent = message;
  document.body.appendChild(msg);
  msg.style.opacity = 0;
  msg.style.transform = "translate(-50%, -50%) scale(0.8)";
  requestAnimationFrame(() => {
    msg.style.opacity = 1;
    msg.style.transform = "translate(-50%, -50%) scale(1)";
  });
  setTimeout(() => {
    msg.style.opacity = 0;
    msg.style.transform = "translate(-50%, -50%) scale(0.8)";
    setTimeout(() => msg.remove(), 400);
  }, 2000);
}

// Convert image to Base64
function imageToBase64(url) {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function() {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/jpeg").split(",")[1]);
    };
    img.onerror = () => resolve("");
    img.src = url;
  });
}

async function saveContact(button) {
  const fullName = document.getElementById("fullName").textContent;
  const role = document.getElementById("role").textContent;
  const mobile = document.getElementById("mobile").textContent;
  const email = document.getElementById("email").textContent;
  const facebook = document.getElementById("facebook").textContent;
  const viber = document.getElementById("viber").textContent;
  const profilePic = document.getElementById("profilePic");
  const base64Image = await imageToBase64(profilePic.src);

  const govSection = document.getElementById("govSection");
  let sss = "", tin = "", philhealth = "", pagibig = "";
  if (!govSection.classList.contains("locked")) {
    sss = document.getElementById("sss").textContent;
    tin = document.getElementById("tin").textContent;
    philhealth = document.getElementById("philhealth").textContent;
    pagibig = document.getElementById("pagibig").textContent;
  }

  const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${fullName}
N:${fullName};;;;
ORG:${role}
TEL;TYPE=CELL:${mobile}
TEL;TYPE=VIBER:${viber}
EMAIL;TYPE=INTERNET:${email}
PHOTO;ENCODING=b;TYPE=JPEG:${base64Image}
NOTE:Facebook: ${facebook}${sss ? `\\nSSS: ${sss}\\nTIN: ${tin}\\nPhilHealth: ${philhealth}\\nPag-IBIG: ${pagibig}` : ""}
END:VCARD`;

  const blob = new Blob([vCard], { type: "text/vcard" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${fullName.replace(/\s+/g,'_')}.vcf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(a.href);

  button.classList.add("saved");
  setTimeout(() => button.classList.remove("saved"), 1500);
}

// Save as Note
function saveAsNote() {
  const fullName = document.getElementById("fullName").textContent;
  const role = document.getElementById("role").textContent;
  const mobile = document.getElementById("mobile").textContent;
  const viber = document.getElementById("viber").textContent;
  const email = document.getElementById("email").textContent;
  const facebook = document.getElementById("facebook").textContent;

  const govSection = document.getElementById("govSection");
  let govInfo = "";
  if (!govSection.classList.contains("locked")) {
    const sss = document.getElementById("sss").textContent;
    const tin = document.getElementById("tin").textContent;
    const philhealth = document.getElementById("philhealth").textContent;
    const pagibig = document.getElementById("pagibig").textContent;
    govInfo = `\nSSS: ${sss}\nTIN: ${tin}\nPhilHealth: ${philhealth}\nPag-IBIG: ${pagibig}`;
  }

  const noteText = `Name: ${fullName}
Role: ${role}
Mobile: ${mobile}
Viber: ${viber}
Email: ${email}
Facebook: ${facebook}${govInfo}`;

  const blob = new Blob([noteText], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${fullName.replace(/\s+/g,'_')}_note.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(a.href);
}

  
