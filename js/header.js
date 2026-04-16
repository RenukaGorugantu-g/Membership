// import { supabase } from "/js/supabaseClient.js";

// function getFirstName(fullName, email) {
//   if (fullName && fullName.trim()) {
//     return fullName.trim().split(" ")[0];
//   }
//   return email ? email.split("@")[0] : "Member";
// }

// async function getSessionUser() {
//   const { data, error } = await supabase.auth.getSession();

//   if (error) {
//     console.error("Session fetch error:", error.message);
//     return null;
//   }

//   return data?.session?.user || null;
// }

// async function getCurrentMember() {
//   const user = await getSessionUser();
//   if (!user) return null;

//   const { data, error } = await supabase
//     .from("members")
//     .select("id, full_name, email, membership_type")
//     .eq("id", user.id)
//     .maybeSingle();

//   if (error) {
//     console.error("Member fetch error:", error.message);
//   }

//   return (
//     data || {
//       id: user.id,
//       email: user.email,
//       full_name: user.user_metadata?.full_name || "",
//       membership_type: "free"
//     }
//   );
// }

// function renderDesktopAuth(member) {
//   const container = document.getElementById("site-header-auth");
//   if (!container) return;

//   if (!member) {
//     container.innerHTML = `
//       <button class="btn" onclick="window.location.href='/login.html'">Login</button>
//     `;
//     return;
//   }

//   const firstName = getFirstName(member.full_name, member.email);

//   container.innerHTML = `
//     ${member.membership_type === "free"
//       ? `<button class="btn btn-primary-member" onclick="window.location.href='/pricing.html'">Upgrade</button>`
//       : ``
//     }
//     <div class="user-menu" id="user-menu">
//       <button class="user-trigger" id="user-trigger" type="button">Hi, ${firstName} ▾</button>
//       <div class="user-dropdown" id="user-dropdown">
//         <a href="/members/dashboard.html">Dashboard</a>
//         <a href="/members/profile.html">Profile</a>
//         <a href="/tools-resources.html">Tools & Resources</a>
//         <button id="desktop-logout-btn" type="button">Logout</button>
//       </div>
//     </div>
//   `;

//   const userTrigger = document.getElementById("user-trigger");
//   const userMenu = document.getElementById("user-menu");
//   const logoutBtn = document.getElementById("desktop-logout-btn");

//   userTrigger?.addEventListener("click", () => {
//     userMenu?.classList.toggle("open");
//   });

//   document.addEventListener("click", (e) => {
//     if (userMenu && !userMenu.contains(e.target)) {
//       userMenu.classList.remove("open");
//     }
//   });

//   logoutBtn?.addEventListener("click", async () => {
//     await supabase.auth.signOut();
//     window.location.href = "/login.html";
//   });
// }

// function renderMobileAuth(member) {
//   const slot = document.getElementById("mobile-header-auth-slot");
//   if (!slot) return;

//   if (!member) {
//     slot.innerHTML = `
//       <div class="mobile-auth-block">
//         <button class="btn" onclick="window.location.href='/login.html'">Login</button>
//       </div>
//     `;
//     return;
//   }

//   slot.innerHTML = `
//     <div class="mobile-auth-block">
//       ${member.membership_type === "free"
//         ? `<button class="btn btn-primary-member" onclick="window.location.href='/pricing.html'">Upgrade</button>`
//         : ``
//       }
//       <a class="user-mobile-link" href="/members/dashboard.html">Dashboard</a>
//       <a class="user-mobile-link" href="/members/profile.html">Profile</a>
//       <a class="user-mobile-link" href="/tools-resources.html">Tools & Resources</a>
//       <button class="logout-mobile-btn" id="mobile-logout-btn" type="button">Logout</button>
//     </div>
//   `;

//   document.getElementById("mobile-logout-btn")?.addEventListener("click", async () => {
//     await supabase.auth.signOut();
//     window.location.href = "/login.html";
//   });
// }

// function initDesktopDropdowns() {
//   const dropdownTriggers = document.querySelectorAll("[data-dd]");

//   dropdownTriggers.forEach((trigger) => {
//     const parent = trigger.closest("li");

//     trigger.addEventListener("click", (e) => {
//       e.preventDefault();

//       document.querySelectorAll(".nav > li.open").forEach((openItem) => {
//         if (openItem !== parent) openItem.classList.remove("open");
//       });

//       parent?.classList.toggle("open");
//     });
//   });

//   document.addEventListener("click", (e) => {
//     document.querySelectorAll(".nav > li.open").forEach((item) => {
//       if (!item.contains(e.target)) {
//         item.classList.remove("open");
//       }
//     });
//   });
// }

// function initMobileMenu() {
//   const hamburger = document.getElementById("hamburger");
//   const mobileDrawer = document.getElementById("mobileDrawer");

//   hamburger?.addEventListener("click", () => {
//     mobileDrawer?.classList.toggle("show");
//   });

//   document.querySelectorAll("[data-mdd]").forEach((btn) => {
//     btn.addEventListener("click", () => {
//       const item = btn.closest(".m-item");
//       item?.classList.toggle("open");
//     });
//   });
// }

// async function renderHeaderNow() {
//   const member = await getCurrentMember();
//   renderDesktopAuth(member);
//   renderMobileAuth(member);
// }

// async function initHeader() {
//   initDesktopDropdowns();
//   initMobileMenu();
//   await renderHeaderNow();

//   supabase.auth.onAuthStateChange(async () => {
//     await renderHeaderNow();
//   });
// }

// document.addEventListener("DOMContentLoaded", initHeader);

// import { supabase } from "/js/supabaseClient.js";

// function getFirstName(fullName, email) {
//   if (fullName && fullName.trim()) {
//     return fullName.trim().split(" ")[0];
//   }
//   return email ? email.split("@")[0] : "Member";
// }

// function isProActive(member) {
//   if (!member) return false;
//   if (member.membership_type !== "pro") return false;
//   if (!member.pro_expires_at) return false;

//   return new Date(member.pro_expires_at).getTime() > Date.now();
// }

// async function getSessionUser() {
//   const { data, error } = await supabase.auth.getSession();

//   if (error) {
//     console.error("Session fetch error:", error.message);
//     return null;
//   }

//   return data?.session?.user || null;
// }

// async function getCurrentMember() {
//   const user = await getSessionUser();
//   if (!user) return null;

//   const { data, error } = await supabase
//     .from("members")
//     .select("id, full_name, email, membership_type, pro_expires_at")
//     .eq("id", user.id)
//     .maybeSingle();

//   if (error) {
//     console.error("Member fetch error:", error.message);
//   }

//   return (
//     data || {
//       id: user.id,
//       email: user.email,
//       full_name: user.user_metadata?.full_name || "",
//       membership_type: "free",
//       pro_expires_at: null
//     }
//   );
// }

// async function handleLogout() {
//   const { error } = await supabase.auth.signOut();

//   if (error) {
//     console.error("Logout error:", error.message);
//     alert("Logout failed. Please try again.");
//     return;
//   }

//   window.location.href = "/login.html";
// }

// function bindLogoutButtons() {
//   document.querySelectorAll("[data-logout]").forEach((btn) => {
//     btn.onclick = handleLogout;
//   });
// }

// function renderDesktopAuth(member) {
//   const container = document.getElementById("site-header-auth");
//   if (!container) return;

//   if (!member) {
//     container.innerHTML = `
//       <button class="btn" onclick="window.location.href='/login.html'">Login</button>
//     `;
//     return;
//   }

//   const firstName = getFirstName(member.full_name, member.email);
//   const proActive = isProActive(member);

//   container.innerHTML = `
//     ${!proActive
//       ? `<button class="btn btn-primary-member" onclick="window.location.href='/pricing.html'">Upgrade</button>`
//       : ``
//     }
//     <div class="user-menu" id="user-menu">
//       <button class="user-trigger" id="user-trigger" type="button">Hi, ${firstName} ▾</button>
//       <div class="user-dropdown" id="user-dropdown">
//         <a href="/members/dashboard.html">Dashboard</a>
//         <a href="/members/profile.html">Profile</a>
//         <a href="/tools-resources.html">Tools & Resources</a>
//         <button type="button" data-logout>Logout</button>
//       </div>
//     </div>
//   `;

//   const userTrigger = document.getElementById("user-trigger");
//   const userMenu = document.getElementById("user-menu");

//   userTrigger?.addEventListener("click", () => {
//     userMenu?.classList.toggle("open");
//   });

//   document.addEventListener("click", (e) => {
//     if (userMenu && !userMenu.contains(e.target)) {
//       userMenu.classList.remove("open");
//     }
//   });

//   bindLogoutButtons();
// }

// function renderMobileAuth(member) {
//   const slot = document.getElementById("mobile-header-auth-slot");
//   if (!slot) return;

//   if (!member) {
//     slot.innerHTML = `
//       <div class="mobile-auth-block">
//         <button class="btn" onclick="window.location.href='/login.html'">Login</button>
//       </div>
//     `;
//     return;
//   }

//   const proActive = isProActive(member);

//   slot.innerHTML = `
//     <div class="mobile-auth-block">
//       ${!proActive
//         ? `<button class="btn btn-primary-member" onclick="window.location.href='/pricing.html'">Upgrade</button>`
//         : ``
//       }
//       <a class="user-mobile-link" href="/members/dashboard.html">Dashboard</a>
//       <a class="user-mobile-link" href="/members/profile.html">Profile</a>
//       <a class="user-mobile-link" href="/tools-resources.html">Tools & Resources</a>
//       <button class="logout-mobile-btn" type="button" data-logout>Logout</button>
//     </div>
//   `;

//   bindLogoutButtons();
// }

// function initDesktopDropdowns() {
//   const dropdownTriggers = document.querySelectorAll("[data-dd]");

//   dropdownTriggers.forEach((trigger) => {
//     const parent = trigger.closest("li");

//     trigger.addEventListener("click", (e) => {
//       e.preventDefault();

//       document.querySelectorAll(".nav > li.open").forEach((openItem) => {
//         if (openItem !== parent) openItem.classList.remove("open");
//       });

//       parent?.classList.toggle("open");
//     });
//   });

//   document.addEventListener("click", (e) => {
//     document.querySelectorAll(".nav > li.open").forEach((item) => {
//       if (!item.contains(e.target)) {
//         item.classList.remove("open");
//       }
//     });
//   });
// }

// function initMobileMenu() {
//   const hamburger = document.getElementById("hamburger");
//   const mobileDrawer = document.getElementById("mobileDrawer");

//   hamburger?.addEventListener("click", () => {
//     mobileDrawer?.classList.toggle("show");
//   });

//   document.querySelectorAll("[data-mdd]").forEach((btn) => {
//     btn.addEventListener("click", () => {
//       const item = btn.closest(".m-item");
//       item?.classList.toggle("open");
//     });
//   });
// }

// async function renderHeaderNow() {
//   const member = await getCurrentMember();
//   renderDesktopAuth(member);
//   renderMobileAuth(member);
// }

// async function initHeader() {
//   initDesktopDropdowns();
//   initMobileMenu();
//   await renderHeaderNow();

//   supabase.auth.onAuthStateChange(async () => {
//     await renderHeaderNow();
//   });
// }

// document.addEventListener("DOMContentLoaded", initHeader);


import { supabase } from "/js/supabaseClient.js";

function getFirstName(fullName, email) {
  if (fullName && fullName.trim()) {
    return fullName.trim().split(" ")[0];
  }
  return email ? email.split("@")[0] : "Member";
}

function isProActive(member) {
  if (!member) return false;
  if (member.membership_type !== "pro") return false;
  if (!member.pro_expires_at) return false;

  return new Date(member.pro_expires_at).getTime() > Date.now();
}

async function getSessionUser() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    console.error("Session fetch error:", error.message);
    return null;
  }

  return data?.session?.user || null;
}

async function getCurrentMember() {
  const user = await getSessionUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("members")
    .select("id, full_name, email, membership_type, pro_expires_at")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Member fetch error:", error.message);
  }

  return (
    data || {
      id: user.id,
      email: user.email,
      full_name: user.user_metadata?.full_name || "",
      membership_type: "free",
      pro_expires_at: null
    }
  );
}

let logoutInProgress = false;

async function handleLogout(event) {
  if (event) event.preventDefault();
  if (logoutInProgress) return;

  logoutInProgress = true;

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      alert("Logout failed. Please try again.");
      logoutInProgress = false;
      return;
    }

    // Clear any possible local auth leftovers
    try {
      localStorage.removeItem("supabase.auth.token");
      sessionStorage.removeItem("supabase.auth.token");
    } catch (storageErr) {
      console.warn("Storage cleanup warning:", storageErr);
    }

    window.location.replace("/login.html");
  } catch (err) {
    console.error("Unexpected logout error:", err);
    alert("Logout failed. Please try again.");
    logoutInProgress = false;
  }
}

function setupGlobalLogoutDelegation() {
  document.removeEventListener("click", delegatedLogoutHandler);
  document.addEventListener("click", delegatedLogoutHandler);
}

function delegatedLogoutHandler(event) {
  const logoutBtn = event.target.closest("[data-logout]");
  if (!logoutBtn) return;

  handleLogout(event);
}

function renderDesktopAuth(member) {
  const container = document.getElementById("site-header-auth");
  if (!container) return;

  if (!member) {
    container.innerHTML = `
      <button class="btn" type="button" onclick="window.location.href='/login.html'">Login</button>
    `;
    return;
  }

  const firstName = getFirstName(member.full_name, member.email);
  const proActive = isProActive(member);

  container.innerHTML = `
    ${!proActive
      ? `<button class="btn btn-primary-member" type="button" onclick="window.location.href='/pricing.html'">Upgrade</button>`
      : ``
    }
    <div class="user-menu" id="user-menu">
      <button class="user-trigger" id="user-trigger" type="button">Hi, ${firstName} ▾</button>
      <div class="user-dropdown" id="user-dropdown">
        <a href="/members/dashboard.html">Dashboard</a>
        <a href="/members/profile.html">Profile</a>
        <a href="/tools-resources.html">Tools & Resources</a>
        <button type="button" data-logout>Logout</button>
      </div>
    </div>
  `;

  const userTrigger = document.getElementById("user-trigger");
  const userMenu = document.getElementById("user-menu");

  userTrigger?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    userMenu?.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (userMenu && !userMenu.contains(e.target)) {
      userMenu.classList.remove("open");
    }
  });
}

function renderMobileAuth(member) {
  const slot = document.getElementById("mobile-header-auth-slot");
  if (!slot) return;

  if (!member) {
    slot.innerHTML = `
      <div class="mobile-auth-block">
        <button class="btn" type="button" onclick="window.location.href='/login.html'">Login</button>
      </div>
    `;
    return;
  }

  const proActive = isProActive(member);

  slot.innerHTML = `
    <div class="mobile-auth-block">
      ${!proActive
        ? `<button class="btn btn-primary-member" type="button" onclick="window.location.href='/pricing.html'">Upgrade</button>`
        : ``
      }
      <a class="user-mobile-link" href="/members/dashboard.html">Dashboard</a>
      <a class="user-mobile-link" href="/members/profile.html">Profile</a>
      <a class="user-mobile-link" href="/tools-resources.html">Tools & Resources</a>
      <button class="logout-mobile-btn" type="button" data-logout>Logout</button>
    </div>
  `;
}

function initDesktopDropdowns() {
  const dropdownTriggers = document.querySelectorAll("[data-dd]");

  dropdownTriggers.forEach((trigger) => {
    const parent = trigger.closest("li");

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      document.querySelectorAll(".nav > li.open").forEach((openItem) => {
        if (openItem !== parent) openItem.classList.remove("open");
      });

      parent?.classList.toggle("open");
    });
  });

  document.addEventListener("click", (e) => {
    document.querySelectorAll(".nav > li.open").forEach((item) => {
      if (!item.contains(e.target)) {
        item.classList.remove("open");
      }
    });
  });
}

function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileDrawer = document.getElementById("mobileDrawer");

  hamburger?.addEventListener("click", () => {
    mobileDrawer?.classList.toggle("show");
  });

  document.querySelectorAll("[data-mdd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".m-item");
      item?.classList.toggle("open");
    });
  });
}

async function renderHeaderNow() {
  const member = await getCurrentMember();
  renderDesktopAuth(member);
  renderMobileAuth(member);
}

async function initHeader() {
  initDesktopDropdowns();
  initMobileMenu();
  setupGlobalLogoutDelegation();
  await renderHeaderNow();

  supabase.auth.onAuthStateChange(async (event) => {
    if (event === "SIGNED_OUT") return;
    await renderHeaderNow();
  });
}

document.addEventListener("DOMContentLoaded", initHeader);