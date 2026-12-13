const FETCH_URL = "/info";
const SKELETON_COUNT = 12;

const usersGrid = document.getElementById("usersGrid");
const reloadBtn = document.getElementById("reloadBtn");
const sourceBadge = document.getElementById("sourceBadge");

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderSkeletons(count = SKELETON_COUNT) {
  sourceBadge.style.display = "none";
  const skeletons = Array.from({ length: count }, () => `
    <div class="skeleton-card" aria-hidden="true">
      <div class="card-top">
        <div class="skeleton skeleton-avatar"></div>
        <div class="skeleton-stack">
          <div class="skeleton skeleton-line medium"></div>
          <div class="skeleton skeleton-line short"></div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="skeleton-stack">
        <div class="skeleton skeleton-line"></div>
        <div class="skeleton skeleton-line medium"></div>
        <div class="skeleton skeleton-line short"></div>
      </div>
    </div>
  `).join("");

  usersGrid.innerHTML = skeletons;
}

function renderUsers(users) {
  if (!Array.isArray(users) || users.length === 0) {
    usersGrid.innerHTML = `<div class="error-box">কোনো ইউজার ডেটা পাওয়া যায়নি।</div>`;
    return;
  }

  const cardsHTML = users.map((user) => {
    const fullName = [user.name?.title, user.name?.first, user.name?.last]
      .filter(Boolean)
      .join(" ");
    const age = user.dob?.age ?? "N/A";
    const gender = user.gender ?? "N/A";
    const country = user.location?.country ?? "N/A";
    const email = user.email ?? "N/A";
    const avatar = user.picture?.large || user.picture?.medium || "";

    return `
      <article class="profile-card">
        <div class="card-top">
          <img
            class="avatar"
            src="${escapeHTML(avatar)}"
            alt="${escapeHTML(fullName)}"
            loading="lazy"
          />
          <div>
            <h2 class="user-name">${escapeHTML(fullName)}</h2>
            <p class="user-meta">${escapeHTML(gender)} • ${escapeHTML(age)} বছর</p>
          </div>
        </div>

        <div class="divider"></div>

        <div class="info-list">
          <div class="info-row">
            <span class="info-label">Country</span>
            <span class="info-value">${escapeHTML(country)}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Email</span>
            <span class="info-value">${escapeHTML(email)}</span>
          </div>
        </div>
      </article>
    `;
  }).join("");

  usersGrid.innerHTML = cardsHTML;
}

async function loadUsers() {
  reloadBtn.disabled = true;
  renderSkeletons();

  try {
    const res = await fetch(FETCH_URL);
    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }

    const data = await res.json();
    const users = Array.isArray(data.Userdata) ? data.Userdata : [];

    if (data.source) {
      sourceBadge.textContent = `Source: ${data.source}`;
      sourceBadge.style.display = "inline-block";
    }

    renderUsers(users);
  } catch (err) {
    console.error("Error loading users:", err);
    usersGrid.innerHTML = `
      <div class="error-box">
        ডেটা লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করো।
      </div>
    `;
  } finally {
    reloadBtn.disabled = false;
  }
}

reloadBtn.addEventListener("click", loadUsers);
loadUsers();