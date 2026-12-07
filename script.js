document.addEventListener("DOMContentLoaded", () => {
  // Sidebar Collapse (240px <-> 72px)
  const sidebar = document.getElementById("sidebar");
  const sidebarCollapseBtn = document.getElementById("sidebarCollapseBtn");

  sidebarCollapseBtn?.addEventListener("click", () => {
    const isCollapsed = sidebar.classList.toggle("collapsed");
    sidebarCollapseBtn.setAttribute("aria-expanded", String(!isCollapsed));
  });

  // View Switching (Dashboard <-> Campaigns <-> Leads <-> Inbox)
  const navItems = document.querySelectorAll(".nav-item[data-view]");
  const pageViews = document.querySelectorAll(".page-view");
  const dashboardContainer = document.querySelector(".dashboard-container");

  function switchView(viewName) {
    navItems.forEach((item) => {
      const isMatch = item.getAttribute("data-view") === viewName;
      item.classList.toggle("active", isMatch);
      if (isMatch) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });

    pageViews.forEach((view) => {
      view.classList.toggle("active", view.id === `view-${viewName}`);
    });

    dashboardContainer?.classList.toggle("full-bleed", viewName === "inbox");
  }

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const targetView = item.getAttribute("data-view");
      if (targetView) switchView(targetView);
    });
  });

  document.getElementById("goToCampaignsBtn")?.addEventListener("click", () => {
    switchView("campaigns");
  });

  document.getElementById("inboxGoToCampaignsBtn")?.addEventListener("click", () => {
    switchView("campaigns");
  });

  const inboxTabs = document.querySelectorAll(".inbox-tab:not(.inbox-tab-more)");
  inboxTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      inboxTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });

  // Engagement Funnel Sample Data Toggle
  const toggleFunnelSampleBtn = document.getElementById("toggleFunnelSampleBtn");
  const toggleFunnelBtnText = document.getElementById("toggleFunnelBtnText");
  const funnelStatusPill = document.getElementById("funnelStatusPill");
  const funnelValues = document.querySelectorAll(".funnel-stage-value");
  const funnelNotes = document.querySelectorAll(".funnel-stage-note");
  const funnelBars = document.querySelectorAll(".funnel-bar-fill");
  let showingFunnelSample = true;

  toggleFunnelSampleBtn?.addEventListener("click", () => {
    showingFunnelSample = !showingFunnelSample;
    toggleFunnelSampleBtn.classList.toggle("is-active", showingFunnelSample);
    toggleFunnelSampleBtn.setAttribute("aria-pressed", String(showingFunnelSample));

    if (toggleFunnelBtnText) {
      toggleFunnelBtnText.textContent = showingFunnelSample ? "Hide sample data" : "Preview sample data";
    }
    if (funnelStatusPill) {
      funnelStatusPill.textContent = showingFunnelSample ? "Sample Preview" : "Awaiting Campaign #1";
    }

    funnelValues.forEach((el) => {
      el.textContent = el.getAttribute(showingFunnelSample ? "data-sample" : "data-empty") || "—";
    });

    funnelNotes.forEach((el) => {
      el.textContent = el.getAttribute(showingFunnelSample ? "data-sample" : "data-empty") || "";
    });

    funnelBars.forEach((bar) => {
      bar.style.width = showingFunnelSample ? bar.getAttribute("data-width") || "0%" : "0%";
    });
  });

  // Templates Catalog (29 Ampliflow templates) & Filtering
  const tplIcons = {
    calendarCheck: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 16l2 2 4-4"/></svg>`,
    refresh: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
    mail: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>`,
    ticket: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>`,
    calendarPlus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="12" y1="14" x2="12" y2="18"/><line x1="10" y1="16" x2="14" y2="16"/></svg>`,
    briefcase: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    handshake: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 17a2 2 0 0 1-2-2l4-4a2 2 0 0 1 2.83 0l3 3a2 2 0 0 1 0 2.83l-2.5 2.5a2 2 0 0 1-2.83 0z"/><path d="M2 12l5-5 4 4-5 5z"/></svg>`,
    trendingUp: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
    message: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    heart: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    network: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><line x1="10.5" y1="7" x2="6.5" y2="16.8"/><line x1="13.5" y1="7" x2="17.5" y2="16.8"/><line x1="7.5" y1="19" x2="16.5" y2="19"/></svg>`,
    userPlus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
    sparkles: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/></svg>`,
    banknote: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>`,
    users: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    thumbsUp: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>`,
    swap: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
    building: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><path d="M9 22v-4h6v4"/></svg>`,
    megaphone: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
    target: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    send: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/></svg>`,
    helpCircle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    sprout: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
    smile: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`
  };

  const ampliflowTemplates = [
    { title: "Book sales calls", category: "Sales", tone: "indigo", icon: "calendarCheck", desc: "Open with a question, share one useful result, then ask for a short call.", msgs: "3 messages", days: "13 days", invite: "Invite" },
    { title: "Revive quiet conversations", category: "Sales", tone: "amber", icon: "refresh", desc: "Restart conversations and deals that went quiet, with something new to say.", msgs: "2 messages", days: "6 days", invite: "Connections" },
    { title: "Reach senior leaders by InMail", category: "Sales", tone: "blue", icon: "mail", desc: "Skip the invite and send one short, specific InMail.", msgs: "1 InMail", days: "1 day", invite: "No invite" },
    { title: "Follow up after an event", category: "Events", tone: "teal", icon: "ticket", desc: "Connect while the event is fresh, ask what they took from it, then suggest a call.", msgs: "2 messages", days: "7 days", invite: "Invite" },
    { title: "Invite people to your event", category: "Events", tone: "purple", icon: "calendarPlus", desc: "Offer an invite once they connect, then send the link while seats are left.", msgs: "2 messages", days: "7 days", invite: "Invite" },
    { title: "Hire for an open role", category: "Recruiting", tone: "green", icon: "briefcase", desc: "A personal note about the role and why they stood out, not a job ad.", msgs: "2 messages", days: "10 days", invite: "Invite" },
    { title: "Find partners", category: "Partnerships", tone: "amber", icon: "handshake", desc: "Open referral, reseller or integration partnerships, starting small.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Meet investors", category: "Fundraising", tone: "purple", icon: "trendingUp", desc: "Warm up first, then ask for a short intro call and follow with real progress.", msgs: "2 messages", days: "13 days", invite: "Invite" },
    { title: "Book customer interviews", category: "Customers", tone: "teal", icon: "message", desc: "Ask for 20 minutes of their view, with nothing to sell and something in return.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Ask happy customers for referrals", category: "Customers", tone: "green", icon: "heart", desc: "Say thank you, ask who else has the same problem, and make it easy to pass on.", msgs: "2 messages", days: "5 days", invite: "Connections" },
    { title: "Grow your network", category: "Network", tone: "indigo", icon: "network", desc: "Warm up with a visit and a like, connect, then start a real conversation.", msgs: "1 message", days: "6 days", invite: "Invite" },
    { title: "Welcome new connections", category: "Network", tone: "indigo", icon: "userPlus", desc: "A friendly note when they join your network, then something useful a week later.", msgs: "2 messages", days: "6 days", invite: "Connections" },
    { title: "Congratulate leaders in a new role", category: "Sales", tone: "purple", icon: "sparkles", desc: "New leaders review how things are done. Congratulate them, ask what is top of their mind.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Reach companies that just raised", category: "Sales", tone: "green", icon: "banknote", desc: "Congratulate them on the raise, name the growing pain that comes next, and show how you help.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Reach teams that are hiring", category: "Sales", tone: "teal", icon: "users", desc: "Hiring is a buying signal. Point to what gets harder as the team grows, and how you help.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Follow up with post engagers", category: "Sales", tone: "blue", icon: "thumbsUp", desc: "Start from the topic they already showed interest in, then offer something deeper.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Win users of another tool", category: "Sales", tone: "amber", icon: "swap", desc: "Ask how their current tool is working, then share the one difference that matters.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Rebook missed meetings", category: "Sales", tone: "teal", icon: "calendarCheck", desc: "A friendly note with two new times, then a short reason to rebook.", msgs: "2 messages", days: "3 days", invite: "Connections" },
    { title: "Win clients for your agency", category: "Sales", tone: "purple", icon: "building", desc: "Lead with one useful idea for their business, then show work you are proud of.", msgs: "2 messages", days: "10 days", invite: "Invite" },
    { title: "Approach passive candidates", category: "Recruiting", tone: "green", icon: "megaphone", desc: "Respect that they are not looking, say why you want to meet them, and keep the door open.", msgs: "2 messages", days: "12 days", invite: "Invite" },
    { title: "Find supporters for your cause", category: "Fundraising", tone: "teal", icon: "heart", desc: "Share the mission and one real result, then offer an easy way to help.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Reach hiring managers", category: "Job search", tone: "indigo", icon: "target", desc: "Go past the application form with a short note on why you fit.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Ask for a referral", category: "Job search", tone: "green", icon: "send", desc: "Learn about the team first, then ask for a referral with a summary ready to forward.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Ask for career advice", category: "Job search", tone: "amber", icon: "helpCircle", desc: "Ask for a short conversation, with an easier option if they are busy.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Get on recruiters' radar", category: "Job search", tone: "blue", icon: "target", desc: "Tell recruiters what you do and what you want, so they think of you first.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Reconnect with alumni", category: "Network", tone: "amber", icon: "building", desc: "Open with what you share, then offer help before asking for anything.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Find a mentor", category: "Network", tone: "green", icon: "sprout", desc: "A specific, respectful ask with your questions ready, so it is easy to say yes.", msgs: "2 messages", days: "8 days", invite: "Invite" },
    { title: "Keep in touch with your network", category: "Network", tone: "teal", icon: "smile", desc: "Like a recent post, then send a short personal catch up.", msgs: "1 message", days: "1 day", invite: "Connections" },
    { title: "Invite people to your community", category: "Network", tone: "purple", icon: "users", desc: "Describe the group in one line, then share what is coming up next.", msgs: "2 messages", days: "7 days", invite: "Invite" }
  ];

  const ampliflowTemplatesGrid = document.getElementById("ampliflowTemplatesGrid");
  const ampliflowSection = document.getElementById("ampliflowTemplatesSection");
  const communitySection = document.getElementById("communityTemplatesSection");
  const templatesSearchInput = document.getElementById("templatesSearchInput");
  const sourceButtons = document.querySelectorAll(".tpl-source-btn");
  const sortButtons = document.querySelectorAll(".tpl-sort-btn");
  const goalPills = document.querySelectorAll(".goal-pill");

  let activeSource = "all";
  let activeGoal = "All";
  let tplSearchQuery = "";

  function renderTemplates() {
    if (!ampliflowTemplatesGrid) return;

    const showAmpliflow = activeSource === "all" || activeSource === "ampliflow";
    const showCommunity = activeSource === "all" || activeSource === "community" || activeSource === "yours";

    ampliflowSection?.classList.toggle("hidden", !showAmpliflow);
    communitySection?.classList.toggle("hidden", !showCommunity);

    const q = tplSearchQuery.trim().toLowerCase();
    const filtered = ampliflowTemplates.filter((tpl) => {
      const matchesGoal = activeGoal === "All" || tpl.category === activeGoal;
      const matchesSearch =
        !q ||
        tpl.title.toLowerCase().includes(q) ||
        tpl.desc.toLowerCase().includes(q) ||
        tpl.category.toLowerCase().includes(q);
      return matchesGoal && matchesSearch;
    });

    ampliflowTemplatesGrid.innerHTML = filtered
      .map(
        (tpl) => `
      <article class="template-card">
        <div>
          <div class="template-card-top">
            <span class="template-icon-badge tpl-tone-${tpl.tone}">
              ${tplIcons[tpl.icon] || tplIcons.calendarCheck}
            </span>
            <span class="template-category">${tpl.category}</span>
          </div>
          <h3 class="template-title">${tpl.title}</h3>
          <p class="template-desc">${tpl.desc}</p>
        </div>
        <div>
          <div class="template-meta">
            <span class="template-meta-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              ${tpl.msgs}
            </span>
            <span class="template-meta-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15 14" />
              </svg>
              ${tpl.days}
            </span>
            <span class="template-meta-item">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
              ${tpl.invite}
            </span>
          </div>
          <div class="template-footer">
            <span class="template-author-badge" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="10" width="2.8" height="8" rx="1.4" fill="white" />
                <rect x="8.8" y="6" width="2.8" height="12" rx="1.4" fill="white" />
                <rect x="13.6" y="4" width="2.8" height="14" rx="1.4" fill="white" />
                <rect x="18.4" y="8" width="2.8" height="10" rx="1.4" fill="white" />
              </svg>
            </span>
            <span>Ampliflow</span>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  sourceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      sourceButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeSource = btn.getAttribute("data-source") || "all";
      renderTemplates();
    });
  });

  sortButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      sortButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  goalPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      goalPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeGoal = pill.getAttribute("data-goal") || "All";
      renderTemplates();
    });
  });

  templatesSearchInput?.addEventListener("input", (e) => {
    tplSearchQuery = e.target.value;
    renderTemplates();
  });

  renderTemplates();

  const leadTabs = document.querySelectorAll(".lead-tab");
  leadTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      leadTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });

  const leadsSearchInput = document.getElementById("leadsSearchInput");
  document.addEventListener("keydown", (e) => {
    const leadsView = document.getElementById("view-leads");
    if (
      e.key === "/" &&
      leadsView?.classList.contains("active") &&
      document.activeElement !== leadsSearchInput
    ) {
      e.preventDefault();
      leadsSearchInput?.focus();
    }
  });

  // Dark Mode Toggle
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  themeToggleBtn?.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    document.documentElement.style.backgroundColor = isDark ? "#0F172A" : "";
  });

  // 2. Interactive "Connect LinkedIn" Onboarding Flow
  const step1Item = document.getElementById("setupStep1");
  const step1Icon = document.getElementById("step1Icon");
  const step1ActionBtn = document.getElementById("step1ActionBtn");
  const step2Item = document.getElementById("setupStep2");
  const step2Icon = document.getElementById("step2Icon");
  const step2ActionBtn = document.getElementById("step2ActionBtn");
  const setupCounter = document.getElementById("setupCounter");
  const setupProgressFill = document.getElementById("setupProgressFill");

  const sidebarConnectBtn = document.getElementById("sidebarConnectBtn");
  const sidebarStatusDot = document.getElementById("sidebarStatusDot");
  const sidebarStatusText = document.getElementById("sidebarStatusText");
  const topLinkedinBanner = document.getElementById("topLinkedinBanner");
  const topBannerConnectBtn = document.getElementById("topBannerConnectBtn");
  const closeTopBannerBtn = document.getElementById("closeTopBannerBtn");

  let linkedinConnected = false;

  function connectLinkedIn() {
    if (linkedinConnected) return;
    linkedinConnected = true;

    // Update Onboarding Step 1 -> Done
    step1Item?.classList.remove("is-active");
    step1Item?.classList.add("is-complete");
    if (step1Icon) {
      step1Icon.className = "setup-icon setup-icon-done";
      step1Icon.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      `;
    }
    if (step1ActionBtn) {
      const doneBadge = document.createElement("span");
      doneBadge.className = "step-done-badge";
      doneBadge.textContent = "Connected";
      step1ActionBtn.replaceWith(doneBadge);
    }

    // Unlock Step 2
    step2Item?.classList.remove("is-locked");
    step2Item?.classList.add("is-active");
    if (step2Icon) {
      step2Icon.className = "setup-icon setup-icon-accent";
    }
    if (step2ActionBtn) {
      step2ActionBtn.disabled = false;
      step2ActionBtn.className = "btn-primary-sm";
    }

    // Update Progress Counter & Bar
    if (setupCounter) setupCounter.textContent = "1 of 3";
    if (setupProgressFill) setupProgressFill.style.width = "33.3%";

    // Flip Sidebar Status to Green "Connected"
    sidebarStatusDot?.classList.add("connected");
    if (sidebarStatusText) sidebarStatusText.textContent = "Connected";
    if (sidebarConnectBtn) {
      sidebarConnectBtn.textContent = "Connected";
      sidebarConnectBtn.classList.add("is-connected");
    }
    if (topLinkedinBanner) {
      topLinkedinBanner.hidden = true;
    }

    // Sync Settings LinkedIn state
    document.getElementById("settingsSubnavDot")?.classList.add("connected");
    document.getElementById("settingsStatusDot")?.classList.add("connected");
    document.getElementById("settingsStatusPill")?.classList.add("is-connected");
    const settingsStatusText = document.getElementById("settingsStatusText");
    if (settingsStatusText) settingsStatusText.textContent = "Connected";
    const settingsAccountTitle = document.getElementById("settingsAccountTitle");
    if (settingsAccountTitle) settingsAccountTitle.textContent = "Sayan's LinkedIn";
    const settingsAccountSub = document.getElementById("settingsAccountSub");
    if (settingsAccountSub) settingsAccountSub.textContent = "Connected and ready for scheduled outreach.";
    const settingsConnectBtn = document.getElementById("settingsConnectBtn");
    if (settingsConnectBtn) {
      settingsConnectBtn.textContent = "Connected";
      settingsConnectBtn.className = "btn-outline";
    }
  }

  step1ActionBtn?.addEventListener("click", connectLinkedIn);
  sidebarConnectBtn?.addEventListener("click", connectLinkedIn);
  topBannerConnectBtn?.addEventListener("click", connectLinkedIn);
  document.getElementById("settingsConnectBtn")?.addEventListener("click", connectLinkedIn);
  closeTopBannerBtn?.addEventListener("click", () => {
    if (topLinkedinBanner) topLinkedinBanner.hidden = true;
  });

  // Full-Screen "New campaign" Modal Overlay
  const newCampaignOverlay = document.getElementById("newCampaignOverlay");
  const closeNewCampaignBtn = document.getElementById("closeNewCampaignBtn");
  const newCampaignHeaderBtn = document.getElementById("newCampaignHeaderBtn");
  const ncPromptTextarea = document.getElementById("ncPromptTextarea");
  const ncDraftBtn = document.getElementById("ncDraftBtn");
  const ncChips = document.querySelectorAll(".nc-chip");
  const ncStageDescribe = document.getElementById("ncStageDescribe");
  const ncStageReview = document.getElementById("ncStageReview");
  const ncReviewBadge = document.getElementById("ncReviewBadge");
  const ncReviewTitle = document.getElementById("ncReviewTitle");
  const ncReviewDesc = document.getElementById("ncReviewDesc");
  const ncBackToDescribeBtn = document.getElementById("ncBackToDescribeBtn");
  const ncSteps = document.querySelectorAll(".nc-step");

  function setCampaignStep(stepNum) {
    ncSteps.forEach((step) => {
      const s = Number(step.getAttribute("data-step"));
      step.classList.toggle("is-active", s === stepNum);
      step.classList.toggle("is-done", s < stepNum);
    });
    if (ncStageDescribe) ncStageDescribe.hidden = stepNum !== 1;
    if (ncStageReview) ncStageReview.hidden = stepNum === 1;
  }

  const ncDraftPill = document.getElementById("ncDraftPill");

  function openNewCampaignOverlay() {
    if (!newCampaignOverlay) return;
    setCampaignStep(1);
    if (ncDraftPill) ncDraftPill.hidden = linkedinConnected;
    newCampaignOverlay.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeNewCampaignOverlay() {
    if (!newCampaignOverlay) return;
    newCampaignOverlay.hidden = true;
    document.body.style.overflow = "";
  }

  newCampaignHeaderBtn?.addEventListener("click", openNewCampaignOverlay);
  document.getElementById("emptyNewCampaignBtn")?.addEventListener("click", openNewCampaignOverlay);
  document.querySelectorAll(".js-open-new-campaign").forEach((btn) => {
    btn.addEventListener("click", openNewCampaignOverlay);
  });
  step2ActionBtn?.addEventListener("click", () => {
    if (!step2ActionBtn.disabled) openNewCampaignOverlay();
  });
  closeNewCampaignBtn?.addEventListener("click", closeNewCampaignOverlay);

  function syncDraftButtonState() {
    if (!ncPromptTextarea || !ncDraftBtn) return;
    ncDraftBtn.disabled = ncPromptTextarea.value.trim().length === 0;
  }

  ncChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      ncChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const prompt = chip.getAttribute("data-prompt") || "";
      if (ncPromptTextarea) {
        ncPromptTextarea.value = prompt;
        ncPromptTextarea.focus();
      }
      syncDraftButtonState();
    });
  });

  ncPromptTextarea?.addEventListener("input", () => {
    ncChips.forEach((c) => c.classList.remove("active"));
    syncDraftButtonState();
  });

  function goToReview(badge, title, desc) {
    if (ncReviewBadge) ncReviewBadge.textContent = badge;
    if (ncReviewTitle) ncReviewTitle.textContent = title;
    if (ncReviewDesc) ncReviewDesc.textContent = desc;
    setCampaignStep(2);
  }

  ncDraftBtn?.addEventListener("click", () => {
    const promptVal = ncPromptTextarea?.value.trim() || "Custom LinkedIn outreach campaign";
    goToReview("AI Draft Ready", "Generated Campaign Sequence", promptVal);
  });

  document.getElementById("ncProvenSeqBtn")?.addEventListener("click", () => {
    goToReview(
      "Recommended Sequence",
      "Visit Profile → Connect → Message",
      "Ready-made 2-step warm-up sequence with safe LinkedIn pacing."
    );
  });

  document.getElementById("ncStartBlankBtn")?.addEventListener("click", () => {
    goToReview(
      "Visual Builder",
      "Blank Campaign Draft",
      "Start adding audience filters and custom outreach steps."
    );
  });

  ncBackToDescribeBtn?.addEventListener("click", () => {
    setCampaignStep(1);
  });

  // 3. AI Spotlight Interactive Prompt Chips
  const promptResponses = {
    replies:
      "<strong>2 replies need attention</strong> — <strong>Elena Rostova</strong> (VP Growth at Acme) asked for Thursday times, and <strong>Marcus Chen</strong> (Head of Ops) requested pricing details. Want me to draft both replies?",
    acceptance:
      "<strong>Weekly Acceptance Summary:</strong> Once your first campaign launches, I'll track invite acceptance by title and industry. Campaigns using personalized first lines average <strong>38–44% acceptance</strong> within 7 days."
  };

  const promptChips = document.querySelectorAll(".prompt-chip");
  const promptPreview = document.getElementById("promptPreview");
  const promptPreviewBody = document.getElementById("promptPreviewBody");
  const closePromptPreview = document.getElementById("closePromptPreview");

  promptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-prompt");
      const isAlreadyActive = chip.classList.contains("active");

      promptChips.forEach((c) => c.classList.remove("active"));

      if (isAlreadyActive) {
        if (promptPreview) promptPreview.hidden = true;
        return;
      }

      chip.classList.add("active");
      if (promptPreview && promptPreviewBody && key && promptResponses[key]) {
        promptPreviewBody.innerHTML = promptResponses[key];
        promptPreview.hidden = false;
      }
    });
  });

  closePromptPreview?.addEventListener("click", () => {
    promptChips.forEach((c) => c.classList.remove("active"));
    if (promptPreview) promptPreview.hidden = true;
  });

  // 4. Connect MCP Modal & One-Click Copy
  const mcpModalBackdrop = document.getElementById("mcpModalBackdrop");
  const openMcpModalBtn = document.getElementById("openMcpModalBtn");
  const closeMcpModalBtn = document.getElementById("closeMcpModalBtn");
  const cancelMcpModalBtn = document.getElementById("cancelMcpModalBtn");
  const copyMcpConfigBtn = document.getElementById("copyMcpConfigBtn");
  const mcpConfigCode = document.getElementById("mcpConfigCode");

  function closeMcpModal() {
    if (mcpModalBackdrop) mcpModalBackdrop.hidden = true;
  }

  openMcpModalBtn?.addEventListener("click", () => {
    if (mcpModalBackdrop) mcpModalBackdrop.hidden = false;
  });

  closeMcpModalBtn?.addEventListener("click", closeMcpModal);
  cancelMcpModalBtn?.addEventListener("click", closeMcpModal);

  mcpModalBackdrop?.addEventListener("click", (e) => {
    if (e.target === mcpModalBackdrop) closeMcpModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (newCampaignOverlay && !newCampaignOverlay.hidden) {
        closeNewCampaignOverlay();
      } else if (mcpModalBackdrop && !mcpModalBackdrop.hidden) {
        closeMcpModal();
      }
    }
  });

  copyMcpConfigBtn?.addEventListener("click", async () => {
    const text = mcpConfigCode?.textContent || "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for file:// contexts if clipboard API is restricted
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    const original = copyMcpConfigBtn.textContent;
    copyMcpConfigBtn.textContent = "Copied!";
    setTimeout(() => {
      copyMcpConfigBtn.textContent = original;
    }, 1800);
  });
});
