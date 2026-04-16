// import { supabase } from "/js/supabaseClient.js";

// async function getCurrentMember() {
//   const { data: sessionData } = await supabase.auth.getSession();
//   const user = sessionData?.session?.user;

//   if (!user) return null;

//   const { data, error } = await supabase
//     .from("members")
//     .select("*")
//     .eq("id", user.id)
//     .maybeSingle();

//   if (error) {
//     console.error(error.message);
//     return null;
//   }

//   return data;
// }

// async function getResources() {
//   const { data, error } = await supabase
//     .from("resources")
//     .select("*")
//     .eq("is_active", true)
//     .order("sort_order", { ascending: true });

//   if (error) {
//     console.error(error.message);
//     return [];
//   }

//   return data;
// }

// function canAccessResource(member, resource) {
//   if (!member) return false;
//   if (member.membership_type === "pro") return true;
//   return resource.access_type === "free";
// }

// function renderResources(resources, member) {
//   const grid = document.getElementById("resources-grid");
//   if (!grid) return;

//   grid.innerHTML = resources.map((resource) => {
//     const allowed = canAccessResource(member, resource);

//     return `
//       <article class="resource-card ${allowed ? "" : "locked"}">
//         <img src="${resource.thumbnail_url || 'https://placehold.co/600x400'}" alt="${resource.title}">
//         <div class="resource-card-body">
//           <span class="resource-badge ${resource.access_type}">${resource.access_type.toUpperCase()}</span>
//           <h3>${resource.title}</h3>
//           <p>${resource.category || ""}</p>
//           ${
//             allowed
//               ? `<a href="${resource.file_url}" class="resource-download" target="_blank" rel="noopener">Download</a>`
//               : `<a href="/pricing.html" class="resource-locked-btn">Upgrade to Unlock</a>`
//           }
//         </div>
//       </article>
//     `;
//   }).join("");
// }

// document.addEventListener("DOMContentLoaded", async () => {
//   const member = await getCurrentMember();
//   const resources = await getResources();
//   renderResources(resources, member);
// });

// import { supabase } from "/js/supabaseClient.js";

// let resources = [];
// let currentUser = null;
// let currentMember = null;
// let selectedCategory = "all";

// const CATEGORY_ORDER = [
//   "Talent Strategy and Management",
//   "My Career",
//   "Training Delivery and Facilitation",
//   "Technology Application",
//   "Managing the Learning Function",
//   "Instructional Design",
//   "Career and Leadership Development",
//   "Sales Enablement",
//   "Organization Development and Culture",
//   "Learning Sciences",
//   "Management Development",
//   "Cultural Awareness and Inclusion",
//   "Communication & Evaluating Impact",
//   "Collaboration,Leadership & Business Insight",
//   "Coaching",
//   "Performance Improvement",
//   "Consulting and Business Partnering",
//   "Free Resource"
// ];

// async function loadUserAndMember() {
//   const { data: sessionData, error: sessionError } = await supabase.auth.getSession();

//   if (sessionError) {
//     console.error("Session error:", sessionError.message);
//     return;
//   }

//   currentUser = sessionData?.session?.user || null;

//   if (!currentUser) {
//     currentMember = null;
//     return;
//   }

//   const { data, error } = await supabase
//     .from("members")
//     .select("*")
//     .eq("id", currentUser.id)
//     .maybeSingle();

//   if (error) {
//     console.error("Member fetch error:", error.message);
//     currentMember = null;
//     return;
//   }

//   currentMember = data || null;
// }

// async function loadResources() {
//   const { data, error } = await supabase
//     .from("resources")
//     .select("*")
//     .eq("is_active", true)
//     .order("sort_order", { ascending: true });

//   if (error) {
//     console.error("Resources fetch error:", error.message);
//     resources = [];
//     return;
//   }

//   resources = data || [];
// }

// function canAccessResource(resource) {
//   if (!currentMember) return resource.access_type === "free";
//   if (currentMember.membership_type === "pro") return true;
//   return resource.access_type === "free";
// }

// function getCategoryCounts() {
//   const counts = {};
//   resources.forEach((resource) => {
//     const category = (resource.category || "").trim();
//     if (!category) return;
//     counts[category] = (counts[category] || 0) + 1;
//   });
//   return counts;
// }

// function buildSidebar() {
//   const categoryList = document.getElementById("categoryList");
//   if (!categoryList) return;

//   const counts = getCategoryCounts();
//   const visibleCategories = CATEGORY_ORDER.filter((category) => (counts[category] || 0) > 0);

//   categoryList.innerHTML = `
//     <div class="category-item ${selectedCategory === "all" ? "active" : ""}" data-cat="all">
//       <span>All</span>
//       <strong>${resources.length}</strong>
//     </div>
//     ${visibleCategories.map((category) => `
//       <div class="category-item ${selectedCategory === category ? "active" : ""}" data-cat="${escapeHtml(category)}">
//         <span>${escapeHtml(category)}</span>
//         <strong>${counts[category]}</strong>
//       </div>
//     `).join("")}
//   `;

//   categoryList.querySelectorAll(".category-item").forEach((item) => {
//     item.addEventListener("click", () => {
//       selectedCategory = item.dataset.cat || "all";
//       buildSidebar();
//       renderResources();
//     });
//   });
// }

// function getSearchValue() {
//   const searchInput = document.getElementById("searchInput");
//   return searchInput ? searchInput.value.trim().toLowerCase() : "";
// }

// function getFilteredResources() {
//   const searchValue = getSearchValue();

//   return resources.filter((resource) => {
//     const resourceCategory = (resource.category || "").trim();

//     const matchesCategory =
//       selectedCategory === "all" || resourceCategory === selectedCategory;

//     const searchableText = [
//       resource.title || "",
//       resource.description || "",
//       resource.category || "",
//       resource.search_text || "",
//       Array.isArray(resource.tags) ? resource.tags.join(" ") : ""
//     ].join(" ").toLowerCase();

//     const matchesSearch = !searchValue || searchableText.includes(searchValue);

//     return matchesCategory && matchesSearch;
//   });
// }

// function renderResources() {
//   const resourceList = document.getElementById("resourceList");
//   const emptyState = document.getElementById("emptyState");
//   const categoryTitle = document.getElementById("categoryTitle");
//   const countText = document.getElementById("countText");

//   if (!resourceList) return;

//   const filteredResources = getFilteredResources();

//   if (categoryTitle) {
//     categoryTitle.textContent =
//       selectedCategory === "all" ? "All Resources" : selectedCategory;
//   }

//   if (countText) {
//     countText.textContent = `${filteredResources.length} item${filteredResources.length === 1 ? "" : "s"}`;
//   }

//   if (!filteredResources.length) {
//     resourceList.innerHTML = "";
//     if (emptyState) emptyState.style.display = "block";
//     return;
//   }

//   if (emptyState) emptyState.style.display = "none";

//   resourceList.innerHTML = filteredResources.map((resource) => {
//     const allowed = canAccessResource(resource);
//     const imageUrl = resource.thumbnail_url || "https://lxdguild.com/img/z-1.webp";
//     const actionUrl = allowed ? resource.file_url : "/pricing.html";
//     const actionLabel = allowed ? "Download" : "Access Paid Content";
//     const actionClass = allowed ? "download" : "locked";
//     const badgeLabel = resource.access_type === "free" ? "Free Resource" : "Premium Resource";

//     return `
//       <div class="resource-row">
//         <img src="${imageUrl}" alt="${escapeHtml(resource.title || "Resource")}" />

//         <div class="resource-content">
//           <h3>${escapeHtml(resource.title || "Untitled Resource")}</h3>

//           <a
//             href="${actionUrl}"
//             class="${actionClass}"
//             ${allowed ? 'target="_blank" rel="noopener"' : ""}
//           >
//             ${actionLabel}
//           </a>

//           <div class="badge">
//             ${badgeLabel}
//           </div>
//         </div>
//       </div>
//     `;
//   }).join("");
// }

// function setupSearchAndClear() {
//   const searchInput = document.getElementById("searchInput");
//   const clearButton = document.getElementById("clearFilter");

//   if (searchInput) {
//     searchInput.addEventListener("input", () => {
//       renderResources();
//     });
//   }

//   if (clearButton) {
//     clearButton.addEventListener("click", () => {
//       selectedCategory = "all";
//       if (searchInput) searchInput.value = "";
//       buildSidebar();
//       renderResources();
//     });
//   }
// }

// function escapeHtml(value) {
//   return String(value)
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");
// }

// async function init() {
//   await loadUserAndMember();
//   await loadResources();
//   buildSidebar();
//   setupSearchAndClear();
//   renderResources();
// }

// document.addEventListener("DOMContentLoaded", init);


import { supabase } from "/js/supabaseClient.js";

let resources = [];
let currentUser = null;
let currentMember = null;
let selectedCategory = "all";

const CATEGORY_ORDER = [
  "Talent Strategy and Management",
  "My Career",
  "Training Delivery and Facilitation",
  "Technology Application",
  "Managing the Learning Function",
  "Instructional Design",
  "Career and Leadership Development",
  "Sales Enablement",
  "Organization Development and Culture",
  "Learning Sciences",
  "Management Development",
  "Cultural Awareness and Inclusion",
  "Communication & Evaluating Impact",
  "Collaboration,Leadership & Business Insight",
  "Coaching",
  "Performance Improvement",
  "Consulting and Business Partnering",
  "Free Resource"
];

function isProActive(member) {
  if (!member) return false;
  if (member.membership_type !== "pro") return false;
  if (!member.pro_expires_at) return false;

  return new Date(member.pro_expires_at).getTime() > Date.now();
}

async function loadUserAndMember() {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();

  if (sessionError) {
    console.error("Session error:", sessionError.message);
    return;
  }

  currentUser = sessionData?.session?.user || null;

  if (!currentUser) {
    currentMember = null;
    return;
  }

  const { data, error } = await supabase
    .from("members")
    .select("*")
    .eq("id", currentUser.id)
    .maybeSingle();

  if (error) {
    console.error("Member fetch error:", error.message);
    currentMember = null;
    return;
  }

  currentMember = data || null;
}

async function loadResources() {
  const { data, error } = await supabase
    .from("resources")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Resources fetch error:", error.message);
    resources = [];
    return;
  }

  resources = data || [];
}

function canAccessResource(resource) {
  if (!currentMember) return resource.access_type === "free";
  if (isProActive(currentMember)) return true;
  return resource.access_type === "free";
}

function getCategoryCounts() {
  const counts = {};
  resources.forEach((resource) => {
    const category = (resource.category || "").trim();
    if (!category) return;
    counts[category] = (counts[category] || 0) + 1;
  });
  return counts;
}

function buildSidebar() {
  const categoryList = document.getElementById("categoryList");
  if (!categoryList) return;

  const counts = getCategoryCounts();
  const visibleCategories = CATEGORY_ORDER.filter((category) => (counts[category] || 0) > 0);

  categoryList.innerHTML = `
    <div class="category-item ${selectedCategory === "all" ? "active" : ""}" data-cat="all">
      <span>All</span>
      <strong>${resources.length}</strong>
    </div>
    ${visibleCategories.map((category) => `
      <div class="category-item ${selectedCategory === category ? "active" : ""}" data-cat="${escapeHtml(category)}">
        <span>${escapeHtml(category)}</span>
        <strong>${counts[category]}</strong>
      </div>
    `).join("")}
  `;

  categoryList.querySelectorAll(".category-item").forEach((item) => {
    item.addEventListener("click", () => {
      selectedCategory = item.dataset.cat || "all";
      buildSidebar();
      renderResources();
    });
  });
}

function getSearchValue() {
  const searchInput = document.getElementById("searchInput");
  return searchInput ? searchInput.value.trim().toLowerCase() : "";
}

function getFilteredResources() {
  const searchValue = getSearchValue();

  return resources.filter((resource) => {
    const resourceCategory = (resource.category || "").trim();

    const matchesCategory =
      selectedCategory === "all" || resourceCategory === selectedCategory;

    const searchableText = [
      resource.title || "",
      resource.description || "",
      resource.category || "",
      resource.search_text || "",
      Array.isArray(resource.tags) ? resource.tags.join(" ") : ""
    ].join(" ").toLowerCase();

    const matchesSearch = !searchValue || searchableText.includes(searchValue);

    return matchesCategory && matchesSearch;
  });
}

function renderResources() {
  const resourceList = document.getElementById("resourceList");
  const emptyState = document.getElementById("emptyState");
  const categoryTitle = document.getElementById("categoryTitle");
  const countText = document.getElementById("countText");

  if (!resourceList) return;

  const filteredResources = getFilteredResources();

  if (categoryTitle) {
    categoryTitle.textContent =
      selectedCategory === "all" ? "All Resources" : selectedCategory;
  }

  if (countText) {
    countText.textContent = `${filteredResources.length} item${filteredResources.length === 1 ? "" : "s"}`;
  }

  if (!filteredResources.length) {
    resourceList.innerHTML = "";
    if (emptyState) emptyState.style.display = "block";
    return;
  }

  if (emptyState) emptyState.style.display = "none";

  resourceList.innerHTML = filteredResources.map((resource) => {
    const allowed = canAccessResource(resource);
    const imageUrl = resource.thumbnail_url || "https://lxdguild.com/img/z-1.webp";
    const actionUrl = allowed ? resource.file_url : "/pricing.html";
    const actionLabel = allowed ? "Download" : "Access Paid Content";
    const actionClass = allowed ? "download" : "locked";
    const badgeLabel = resource.access_type === "free" ? "Free Resource" : "Premium Resource";

    return `
      <div class="resource-row">
        <img src="${imageUrl}" alt="${escapeHtml(resource.title || "Resource")}" />

        <div class="resource-content">
          <h3>${escapeHtml(resource.title || "Untitled Resource")}</h3>

          <a
            href="${actionUrl}"
            class="${actionClass}"
            ${allowed ? 'target="_blank" rel="noopener"' : ""}
          >
            ${actionLabel}
          </a>

          <div class="badge">
            ${badgeLabel}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function setupSearchAndClear() {
  const searchInput = document.getElementById("searchInput");
  const clearButton = document.getElementById("clearFilter");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderResources();
    });
  }

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      selectedCategory = "all";
      if (searchInput) searchInput.value = "";
      buildSidebar();
      renderResources();
    });
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function init() {
  await loadUserAndMember();
  await loadResources();
  buildSidebar();
  setupSearchAndClear();
  renderResources();
}

document.addEventListener("DOMContentLoaded", init);