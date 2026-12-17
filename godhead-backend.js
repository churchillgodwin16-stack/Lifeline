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
      window.godheadBackend.subscribeToUpdates(update=>window.dispatchEvent(new CustomEvent("godhead:realtime-update",{detail:update})));
      window.dispatchEvent(new CustomEvent("godhead:auth-ready"));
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
        email, password, options: { data: { display_name: displayName }, emailRedirectTo: window.location.origin + window.location.pathname }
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

let godheadRealtimeChannel = null;
window.godheadBackend = {
  supabase,
  subscribeToUpdates(callback) {
    if (godheadRealtimeChannel) supabase.removeChannel(godheadRealtimeChannel);
    godheadRealtimeChannel = supabase.channel("godhead-member-updates")
      .on("postgres_changes",{event:"*",schema:"public",table:"godhead_messages"},payload=>callback?.({type:"message",payload}))
      .on("postgres_changes",{event:"*",schema:"public",table:"godhead_notifications"},payload=>callback?.({type:"notification",payload}))
      .subscribe();
    return godheadRealtimeChannel;
  },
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
  },
  async findMember(displayName) {
    const { data, error } = await supabase.from("godhead_profiles")
      .select("id,display_name,avatar,city,lp_balance,is_artificial,auth_user_id")
      .eq("display_name", displayName).limit(1).maybeSingle();
    if (error) throw error;
    return data;
  },
  async listInbox() {
    const user = await this.getUser();
    if (!user) throw new Error("Sign in to use private messages.");
    const { data, error } = await supabase.from("godhead_conversations")
      .select("id,owner_user_id,target_profile_id,created_at,last_message_at,target:godhead_profiles!godhead_conversations_target_profile_id_fkey(id,display_name,avatar,is_artificial,auth_user_id)")
      .order("last_message_at", {ascending:false});
    if (error) throw error;
    const conversations = [];
    for (const conversation of data || []) {
      let other = conversation.target;
      if (conversation.owner_user_id !== user.id) {
        const { data: ownerProfile } = await supabase.from("godhead_profiles")
          .select("id,display_name,avatar,is_artificial,auth_user_id")
          .eq("auth_user_id",conversation.owner_user_id).maybeSingle();
        if (ownerProfile) other = ownerProfile;
      }
      const { data: messages, error: messageError } = await supabase.from("godhead_messages")
        .select("id,body,sender_user_id,recipient_user_id,created_at,read_at")
        .eq("conversation_id", conversation.id).order("created_at", {ascending:false}).limit(1);
      if (messageError) throw messageError;
      conversations.push({...conversation,other,lastMessage:messages?.[0] || null});
    }
    return conversations;
  },
  async openConversation(displayName) {
    const user = await this.getUser();
    if (!user) throw new Error("Sign in to send private messages.");
    const target = await this.findMember(displayName);
    if (!target) throw new Error("This member profile is not yet connected to Godhead.");
    if (target.auth_user_id === user.id) throw new Error("You cannot message your own profile.");
    const { data: existing, error: lookupError } = await supabase.from("godhead_conversations")
      .select("id,owner_user_id,target_profile_id")
      .eq("owner_user_id",user.id).eq("target_profile_id",target.id).maybeSingle();
    if (lookupError) throw lookupError;
    if (existing) return {conversation:existing,target};
    const { data: created, error } = await supabase.from("godhead_conversations")
      .insert({owner_user_id:user.id,target_profile_id:target.id})
      .select("id,owner_user_id,target_profile_id").single();
    if (error) throw error;
    return {conversation:created,target};
  },
  async getConversationMessages(conversationId) {
    const { data, error } = await supabase.from("godhead_messages")
      .select("id,body,sender_user_id,recipient_user_id,created_at,read_at")
      .eq("conversation_id",conversationId).order("created_at",{ascending:true});
    if (error) throw error;
    return data || [];
  },
  async sendMessage(conversationId, body) {
    const user = await this.getUser();
    if (!user) throw new Error("Sign in to send private messages.");
    const { data: conversation, error: cError } = await supabase.from("godhead_conversations")
      .select("id,owner_user_id,target_profile_id,target:godhead_profiles!godhead_conversations_target_profile_id_fkey(auth_user_id,is_artificial)")
      .eq("id",conversationId).single();
    if (cError) throw cError;
    const recipient = conversation.owner_user_id === user.id
      ? conversation.target?.auth_user_id || null
      : conversation.owner_user_id;
    const { data, error } = await supabase.from("godhead_messages")
      .insert({conversation_id:conversationId,sender_user_id:user.id,recipient_user_id:recipient,body:body.trim()})
      .select("id,body,sender_user_id,recipient_user_id,created_at,read_at").single();
    if (error) throw error;
    await supabase.from("godhead_conversations").update({last_message_at:new Date().toISOString()}).eq("id",conversationId);
    return data;
  },
  async markConversationRead(conversationId) {
    const user = await this.getUser();
    if (!user) return;
    const { error } = await supabase.from("godhead_messages").update({read_at:new Date().toISOString()})
      .eq("conversation_id",conversationId).eq("recipient_user_id",user.id).is("read_at",null);
    if (error) throw error;
  },
  async getUnreadCounts() {
    const user = await this.getUser();
    if (!user) return {messages:0,notifications:0};
    const [messages,notifications] = await Promise.all([
      supabase.from("godhead_messages").select("id",{count:"exact",head:true}).eq("recipient_user_id",user.id).is("read_at",null),
      supabase.from("godhead_notifications").select("id",{count:"exact",head:true}).eq("recipient_user_id",user.id).is("read_at",null)
    ]);
    if (messages.error) throw messages.error;
    if (notifications.error) throw notifications.error;
    return {messages:messages.count||0,notifications:notifications.count||0};
  },
  async listNotifications() {
    const user = await this.getUser();
    if (!user) throw new Error("Sign in to view your notifications.");
    const { data, error } = await supabase.from("godhead_notifications")
      .select("id,kind,title,body,created_at,read_at").eq("recipient_user_id",user.id)
      .order("created_at",{ascending:false}).limit(50);
    if (error) throw error;
    return data || [];
  },
  async markNotificationsRead() {
    const user = await this.getUser();
    if (!user) return;
    const { error } = await supabase.from("godhead_notifications").update({read_at:new Date().toISOString()})
      .eq("recipient_user_id",user.id).is("read_at",null);
    if (error) throw error;
  },
  async createRelationship(displayName, relationshipType) {
    const user = await this.getUser();
    if (!user) throw new Error("Sign in to connect with Godhead members.");
    const target = await this.findMember(displayName);
    if (!target) throw new Error("This member is not yet available in the Godhead directory.");
    if (target.auth_user_id === user.id) throw new Error("You cannot connect with your own profile.");
    const { data: existing, error: lookupError } = await supabase.from("godhead_relationships")
      .select("id,status").eq("requester_user_id",user.id)
      .eq("target_profile_id",target.id).eq("relationship_type",relationshipType).maybeSingle();
    if (lookupError) throw lookupError;
    if (existing) return existing;
    const { data, error } = await supabase.from("godhead_relationships")
      .insert({requester_user_id:user.id,target_profile_id:target.id,relationship_type:relationshipType,status:relationshipType==="follow"?"accepted":"pending"})
      .select("id,status").single();
    if (error) throw error;
    return data;
  },
  async getSettings() {
    const user = await this.getUser();
    if (!user) return null;
    const { data, error } = await supabase.from("godhead_settings").select("preferences").eq("user_id",user.id).maybeSingle();
    if (error) throw error;
    return data?.preferences || {};
  },
  async saveSettings(preferences) {
    const user = await this.getUser();
    if (!user) throw new Error("Sign in to sync your settings.");
    const { error } = await supabase.from("godhead_settings").upsert({
      user_id:user.id, preferences, updated_at:new Date().toISOString()
    }, {onConflict:"user_id"});
    if (error) throw error;
    return true;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", installAccountPanel, { once: true });
} else {
  installAccountPanel();
}
