import { supabase } from "/js/supabaseClient.js";

async function ensureMemberProfile() {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();

  if (sessionError) {
    console.error("Session error:", sessionError.message);
    return null;
  }

  const user = sessionData?.session?.user;
  if (!user) return null;

  const { data: existingMember, error: fetchError } = await supabase
    .from("members")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (fetchError) {
    console.error("Member fetch error:", fetchError.message);
  }

  if (!existingMember) {
    const payload = {
      id: user.id,
      email: user.email,
      full_name: user.user_metadata?.full_name || "",
      membership_type: "free"
    };

    const { error: upsertError } = await supabase
      .from("members")
      .upsert(payload, { onConflict: "id" });

    if (upsertError) {
      console.error("Member upsert error:", upsertError.message);
      return null;
    }

    const { data: createdMember, error: createdFetchError } = await supabase
      .from("members")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (createdFetchError) {
      console.error("Created member fetch error:", createdFetchError.message);
      return null;
    }

    return createdMember;
  }

  return existingMember;
}

async function signup(fullName, email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName
      }
    }
  });

  if (error) {
    alert(error.message);
    return;
  }

  if (!data.user) {
    alert("Signup succeeded, but no user was returned.");
    return;
  }

  await ensureMemberProfile();
  window.location.href = "/pricing.html";
}

async function login(email, password) {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert(error.message);
    return;
  }

  await ensureMemberProfile();
  window.location.href = "/pricing.html";
}

async function logout() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    alert(error.message);
    return;
  }

  window.location.href = "/login.html";
}

async function loadProfile() {
  const form = document.getElementById("profile-form");
  if (!form) return;

  const member = await ensureMemberProfile();
  if (!member) return;

  form.querySelector('[name="full_name"]').value = member.full_name || "";
  form.querySelector('[name="email"]').value = member.email || "";
  form.querySelector('[name="membership_type"]').value = member.membership_type || "free";
}

async function saveProfile(fullName) {
  const { data: sessionData } = await supabase.auth.getSession();
  const user = sessionData?.session?.user;

  if (!user) {
    alert("Please log in first.");
    return;
  }

  const { error } = await supabase
    .from("members")
    .update({ full_name: fullName })
    .eq("id", user.id);

  if (error) {
    alert(error.message);
    return;
  }

  alert("Profile updated successfully.");
}

document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signup-form");
  const loginForm = document.getElementById("login-form");
  const logoutBtn = document.getElementById("logout-btn");
  const profileForm = document.getElementById("profile-form");

  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fullName = signupForm.querySelector('[name="full_name"]').value.trim();
      const email = signupForm.querySelector('[name="email"]').value.trim();
      const password = signupForm.querySelector('[name="password"]').value;
      await signup(fullName, email, password);
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('[name="email"]').value.trim();
      const password = loginForm.querySelector('[name="password"]').value;
      await login(email, password);
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
  }

  if (profileForm) {
    loadProfile();

    profileForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fullName = profileForm.querySelector('[name="full_name"]').value.trim();
      await saveProfile(fullName);
    });
  }
});