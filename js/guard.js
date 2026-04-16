import { supabase } from "/js/supabaseClient.js";

async function requireAuth() {
  const { data } = await supabase.auth.getSession();
  const user = data?.session?.user;

  if (!user) {
    window.location.href = "/login.html";
    return null;
  }

  return user;
}

document.addEventListener("DOMContentLoaded", async () => {
  const requiresAuth = document.body.dataset.auth === "true";

  if (requiresAuth) {
    await requireAuth();
  }
});