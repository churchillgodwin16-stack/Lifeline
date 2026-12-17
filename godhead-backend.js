import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.1";

const SUPABASE_URL = "https://afgtsehcpwhlfcluigrn.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ufwOyI9JRXU1kt6_r-fMqQ_tY5TxIKV";
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

const $ = (selector, root = document) => root.querySelector(selector);
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const style = document.createElement("style");
style.textContent = `
.godhead-auth-panel{margin:14px 0;padding:14px;border:1px solid #83d9bd55;border-radius:15px;background:linear-gradient(145deg,#102f36,#0a202a);text-align:left}
.godhead-auth-panel h3{margin:0 0 5px;color:#c6f5e3;font-size:11px;letter-spacing:.14em}
.godhead-auth-panel p{margin:5px 0 10px;color:#a9c4bb;font-size:10px;line-height:1.5}
.godhead-auth-panel input{display:block;width:100%;margin:8px 0;padding:12px;border:1px solid #83d9bd55;border-radius:10px;background:#071922;color:#f0f8f2;font:inherit;font-size:13px}
.godhead-auth-actions{display:flex;gap:8px;flex-wrap:wrap}
.godhead-auth-actions button{flex:1;min-width:105px;padding:11px 9px;border:1px solid #a2e9ce;border-radius:10px;background:#a2e9ce;color:#08251f;font-size:10px;font-weight:850}
.godhead-auth-actions button.secondary{background:#173740;color:#d9f5e8;border-color:#6dbba5}
.godhead-auth-actions button:disabled{opacity:.55}
.godhead-auth-status{min-height:18px;margin-top:8px;color:#f3d28e;font-size:10px;line-height:1.4}
.godhead-auth-status.success{color:#a9efd2}
.godhead-auth-account{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.godhead-auth-account strong{display:block;color:#e6f7ed;font-size:12px;overflow-wrap:anywhere}
.godhead-auth-account small{display:block;color:#9bb9b2;font-size:9px;margin-top:3px}
`;
document.head.appendChild(style);

const profileSyncJobs = new Map();

function installAccountPanel() {
  const profile = $("#ownLifelineProfile");
  const card = $(".own-profile-card", profile);
  const kicker = $(".own-profile-kicker", card);
  if (!profile || !card || !kicker || $(".godhead-auth-panel", card)) return;
  const panel = document.createElement("section");
  panel.className = "godhead-auth-panel";
  panel.innerHTML = `
    <h3>GODHEAD ACCOUNT</h3>
    <p>Sign in to save your profile online and use private messaging across devices. This project also powers Area Connect, so its email login directory is shared; Godhead's new profile and social records remain separate.</p>
    <form class="godhead-auth-form">
      <input name="email" type="email" autocomplete="email" placeholder="Email address" required>
      <input name="password" type="password" autocomplete="current-password" minlength="6" placeholder="Password (at least 6 characters)" required>
      <div class="godhead-auth-actions">
        <button type="submit" data-auth-action="signin">SIGN IN</button>
        <button type="button" class="secondary" data-auth-action="signup">CREATE ACCOUNT</button>
      </div>
    </form>
    <div class="godhead-auth-account" hidden><div><strong class="godhead-auth-email"></strong><small>GODHEAD ACCOUNT CONNECTED</small></div><button type="button" class="secondary" data-auth-action="signout">SIGN OUT</button></div>
    <div class="godhead-auth-status" role="status" aria-live="polite">Not connected yet. Your profile is currently saved on this device.</div>
  `;
  kicker.insertAdjacentElement("afterend", panel);

  const form = $(".godhead-auth-form", panel);
  const status = $(".godhead-auth-status", panel);
  const account = $(".godhead-auth-account", panel);
  const emailLabel = $(".godhead-auth-email", panel);
  const setStatus = (message, success = false) => {
    status.textContent = message;
    status.classList.toggle("success", success);
  };
  const setBusy = (busy) => panel.querySelectorAll("button").forEach((button) => button.disabled = busy);

  async function ensureGodheadProfile(user) {
    if (profileSyncJobs.has(user.id)) return profileSyncJobs.get(user.id);
    const job = (async () => {
    const { data: existing, error: readError } = await supabase
      .from("godhead_profiles")
      .select("id,display_name,avatar,city,lp_balance")
      .eq("auth_user_id", user.id)
      .maybeSingle();
    if (readError) throw readError;
    if (existing) {
      try {
        if (existing.display_name) localStorage.setItem("lifeline-profile-display-name", existing.display_name);
        if (existing.avatar) localStorage.setItem("lifeline-profile-avatar", existing.avatar);
      } catch {}
      return existing;
    }
    let journey = {};
    try { journey = window.getLifelineJourneyRecord?.() || {}; } catch {}
    const displayName = (() => {
      try { return localStorage.getItem("lifeline-profile-display-name") || user.user_metadata?.display_name || user.email?.split("@")[0] || "Godhead member"; }
      catch { return user.user_metadata?.display_name || "Godhead member"; }
    })();
    let avatar = "🧑🏽";
    try { avatar = localStorage.getItem("lifeline-profile-avatar") || avatar; } catch {}
    const { data: created, error: insertError } = await supabase
      .from("godhead_profiles")
      .insert({
        auth_user_id: user.id,
        display_name: displayName,
        avatar,
        city: journey.city || "Haven City",
        lp_balance: Math.max(0, Number(journey.lp || 0))
      })
      .select("id,display_name,avatar,city,lp_balance")
      .single();
    if (insertError) throw insertError;
    return created;
    })();
    profileSyncJobs.set(user.id, job);
    try { return await job; }
    catch (error) { profileSyncJobs.delete(user.id); throw error; }
  }

  async function showSession(session) {
    if (!session?.user) {
      form.hidden = false;
      account.hidden = true;
      setStatus("Not connected yet. Your profile is currently saved on this device.");
      return;
    }
    form.hidden = true;
    account.hidden = false;
    emailLabel.textContent = session.user.email || "Signed-in member";
    try {
      const profile = await ensureGodheadProfile(session.user);
      setStatus("Connected. Your Godhead profile is now saved in Supabase.", true);
      const ownName = $(".own-profile-name");
      if (ownName && profile.display_name) ownName.textContent = profile.display_name;
      const avatarButton = $(".own-avatar-large");
      if (avatarButton && profile.avatar) avatarButton.textContent = profile.avatar;
    } catch (error) {
      setStatus("Account connected, but profile sync needs attention: " + (error.message || "Unknown error"));
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    setBusy(true);
    setStatus("Signing in…");
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await showSession(data.session);
    } catch (error) {
      setStatus(error.message || "Unable to sign in.");
    } finally { setBusy(false); }
  });

  panel.querySelector('[data-auth-action="signup"]').addEventListener("click", async () => {
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    if (!email || password.length < 6) {
      setStatus("Enter your email and a password of at least 6 characters.");
      return;
    }
    setBusy(true);
    setStatus("Creating your Godhead account…");
    try {
      const displayName = (() => {
        try { return localStorage.getItem("lifeline-profile-display-name") || "Godhead member"; }
        catch { return "Godhead member"; }
      })();
      const { data, error } = await supabase.auth.signUp({
        email, password, options: { data: { display_name: displayName } }
      });
      if (error) throw error;
      if (data.session) {
        await showSession(data.session);
      } else {
        setStatus("Account created. Check your email for the confirmation link, then return here and sign in.", true);
      }
    } catch (error) {
      setStatus(error.message || "Unable to create account.");
    } finally { setBusy(false); }
  });

  panel.querySelector('[data-auth-action="signout"]').addEventListener("click", async () => {
    setBusy(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      await showSession(null);
    } catch (error) {
      setStatus(error.message || "Unable to sign out.");
    } finally { setBusy(false); }
  });

  const saveButton = $(".own-profile-done", card);
  saveButton?.addEventListener("click", () => {
    window.setTimeout(async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        setStatus("Saved on this device. Sign in above to sync this profile across devices.");
        return;
      }
      const displayName = $("#ownDisplayName", card)?.value.trim() || "Godhead member";
      const avatar = $(".own-avatar-large", card)?.textContent || "🧑🏽";
      let journey = {};
      try { journey = window.getLifelineJourneyRecord?.() || {}; } catch {}
      const { error } = await supabase.from("godhead_profiles").update({
        display_name: displayName,
        avatar,
        city: journey.city || "Haven City",
        lp_balance: Math.max(0, Number(journey.lp || 0)),
        updated_at: new Date().toISOString()
      }).eq("auth_user_id", session.user.id);
      if (error) setStatus("Profile saved on this device, but cloud sync failed: " + error.message);
      else setStatus("Your profile changes are saved to Godhead.", true);
    }, 0);
  });

  supabase.auth.getSession().then(({ data }) => showSession(data.session));
  supabase.auth.onAuthStateChange((_event, session) => {
    window.setTimeout(() => showSession(session), 0);
  });
}

window.godheadBackend = {
  supabase,
  async getUser() {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw error;
    return data.user;
  },
  async getProfile() {
    const user = await this.getUser();
    if (!user) return null;
    const { data, error } = await supabase.from("godhead_profiles").select("*").eq("auth_user_id", user.id).maybeSingle();
    if (error) throw error;
    return data;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", installAccountPanel, { once: true });
} else {
  installAccountPanel();
}
