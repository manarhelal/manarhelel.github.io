// Add your details between the quotes. Each button appears once filled in.
const EMAIL = "";   // e.g. "name@example.com"
const GITHUB = "";  // e.g. "https://github.com/your-username"

// Images in assets/images, as ["file name", "description"].
const IMAGES = {
  profile: [["profile.jpg", "Portrait of Manar Mahmoud Helal"]],
  about: [["profile-about.jpg", "Manar Mahmoud Helal wearing a beige headscarf and olive top"]],
  logo: [],
  vlc: [["vlc-project.jpg", "VLC demonstration built into two model houses"]],
  scamshield: [["scamshield-dashboard.jpg", "ScamShield AI dashboard with model status and scan counts"], ["scamshield-message-scanner.jpg", "ScamShield AI message scanner screen"], ["scamshield-url-analyzer.jpg", "ScamShield AI URL threat analyzer screen"], ["scamshield-qr-scanner.jpg", "ScamShield AI QR code security scanner screen"]],
  arm: [["robotic-arm-1.jpg", "Side view of the robotic arm with its servo motors and base wiring"], ["robotic-arm-2.jpg", "Front view of the robotic arm gripper with gears and linkages"]],
  twoport: [["two-port-unit-buttons.jpg", "Front panel with T-Network, Z-Parameter and BJT buttons and a display"], ["two-port-unit-circuit.jpg", "Breadboard circuit with an Arduino Nano inside the unit"], ["two-port-unit-ports.jpg", "Port 1, Port 2 and ground sockets"], ["two-port-unit-terminals.jpg", "Input, output, ground and 9 volt sockets"]],
  hcia: [["certificate-hcia-nti.jpg", "NTI certificate for the HCIA-Security track"], ["certificate-hcia-huawei.jpg", "Huawei ICT Academy certificate for the HCIA-Security V4.0 course"]],
  ccna: [["certificate-ccna-networks.jpg", "CCNA Introduction to Networks certificate"], ["certificate-ccna-switching.jpg", "CCNA Switching, Routing and Wireless Essentials certificate"], ["certificate-ccna-enterprise.jpg", "CCNA Enterprise Networking, Security and Automation certificate"]]
};

document.documentElement.classList.add("js");
const $ = s => document.querySelector(s);

function show(id, href) {
  const el = $(id);
  if (el && href) { el.href = href; el.hidden = false; }
}
show("#email", EMAIL && "mailto:" + EMAIL);
show("#github", GITHUB);

function picture([file, alt]) {
  const link = document.createElement("a"), img = document.createElement("img");
  link.href = img.src = "assets/images/" + file;
  link.target = "_blank";
  img.alt = alt;
  link.append(img);
  return link;
}
document.querySelectorAll("[data-img], [data-gallery]").forEach(el => {
  IMAGES[el.dataset.img || el.dataset.gallery].forEach(item => el.append(picture(item)));
});

// Square wave: the bits of "MANAR"
const signal = $("#signal path");
if (signal) {
  const bits = [..."MANAR"].map(c => c.charCodeAt(0).toString(2).padStart(8, "0")).join("");
  const w = 800 / bits.length;
  signal.setAttribute("d", [...bits].map((b, i) => `${i ? "V" : "M0 "}${b === "1" ? 10 : 60}H${(i + 1) * w}`).join(""));
}

const menu = $(".menu"), nav = $("#links");
if (menu) {
  const toggle = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
  menu.onclick = () => toggle(!nav.classList.contains("open"));
  nav.onclick = e => { if (e.target.closest("a")) toggle(false); };
  addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
}

if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll(".cards article, .detail, .split").forEach(el => { el.classList.add("reveal"); reveal.observe(el); });

  const spy = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) document.querySelectorAll("#links a").forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
  }), { rootMargin: "-40% 0px -55%" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));
}
