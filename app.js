const icons = {
  home: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10.8 12 3l9 7.8v9.1a1.1 1.1 0 0 1-1.1 1.1H4.1A1.1 1.1 0 0 1 3 19.9z"/><path d="M9 21v-7h6v7"/></svg>`,
  nearby: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="11" r="3"/><path d="M20 11c0 5-8 10-8 10S4 16 4 11a8 8 0 1 1 16 0Z"/></svg>`,
  plus: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`,
  groups: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  services: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a4 4 0 0 0-5-5l2.1 2.1-8.4 8.4-2.1-2.1a4 4 0 0 0 5 5l8.4-8.4Z"/><path d="m13 11 8 8-2 2-8-8"/></svg>`,
  search: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>`,
  bell: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>`,
  heart: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>`,
  message: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>`,
  bookmark: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18l-6-4-6 4z"/></svg>`,
  share: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg>`,
  filter: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`,
  arrow: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m9 18 6-6-6-6"/></svg>`,
  check: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>`,
  clock: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  star: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8-6.1-3.2-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1z"/></svg>`,
  phone: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>`,
  lock: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`,
  mail: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
  user: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>`,
  logout: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 17l5-5-5-5M15 12H3"/><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/></svg>`,
};

const storedSession = JSON.parse(localStorage.getItem("localloop_session") || "null");

const state = {
  route: "landing",
  user: storedSession,
  authError: "",
  filter: "All",
  search: "",
  saved: new Set(),
  joined: new Set(),
  posts: [
    {
      id: 1,
      author: "Aman Shah",
      initials: "AS",
      time: "12 min ago · Carter Road",
      category: "Activity",
      badge: "",
      title: "Need a pickleball partner today",
      body: "Looking for one player, intermediate level. 6–7 PM at the Carter Road court.",
    },
    {
      id: 2,
      author: "Riya Mehta",
      initials: "RM",
      time: "28 min ago · Bandra West",
      category: "Help",
      badge: "green",
      title: "Looking for a trusted home cook",
      body: "Need a full-time cook for a family of four. Local recommendations would be wonderful.",
    },
    {
      id: 3,
      author: "Cafe Bloom",
      initials: "CB",
      time: "1 hr ago · Pali Hill",
      category: "Nearby",
      badge: "amber",
      title: "We just opened around the corner!",
      body: "Drop in this week for 20% off your first order. Coffee, breakfast and good neighborhood energy.",
    },
    {
      id: 4,
      author: "Nikhil Rao",
      initials: "NR",
      time: "2 hr ago · Linking Road",
      category: "Update",
      badge: "red",
      title: "Road blocked near the market",
      body: "Utility work is causing a jam. Avoid Linking Road for the next 30 minutes if you can.",
    },
    {
      id: 5,
      author: "Maya D'Souza",
      initials: "MD",
      time: "3 hr ago · Turner Road",
      category: "Events",
      badge: "green",
      title: "Sunday book swap at the park",
      body: "Bring a book, take a book. We’ll meet by the east gate from 9:30 AM onwards.",
    },
    {
      id: 6,
      author: "Green Heights",
      initials: "GH",
      time: "4 hr ago · Bandra West",
      category: "Services",
      badge: "",
      title: "Great electrician recommendation",
      body: "Rakesh fixed our building wiring quickly and was very transparent about the cost.",
    },
  ],
};

const nearbyBusinesses = [
  { name: "Cafe Bloom", type: "Cafe", offer: "20% off this week", place: "Pali Hill", distance: "0.4 km", badge: "amber" },
  { name: "FitZone Studio", type: "Fitness", offer: "Free trial session", place: "Linking Road", distance: "0.8 km", badge: "" },
  { name: "Moss & Marigold", type: "Shop", offer: "New summer collection", place: "Turner Road", distance: "1.1 km", badge: "green" },
  { name: "Paws & Care", type: "Clinic", offer: "Walk-ins available today", place: "Bandra West", distance: "1.4 km", badge: "" },
];

const groups = [
  { name: "Green Heights Society", privacy: "Private", members: 128, detail: "Updates and conversations for Green Heights residents.", badge: "amber" },
  { name: "Bandra Pickleball Club", privacy: "Public", members: 42, detail: "Games, courts, partners and local meetups.", badge: "green" },
  { name: "Pet Parents Bandra", privacy: "Public", members: 86, detail: "Advice, meetups and neighborhood pet support.", badge: "green" },
  { name: "Bandra Book Circle", privacy: "Public", members: 64, detail: "Monthly reads and relaxed Sunday discussions.", badge: "green" },
];

const services = [
  { name: "Ramesh Plumbing", type: "Plumber", area: "Bandra West", rating: "4.9", locals: 24 },
  { name: "Anita's Kitchen", type: "Cook", area: "North Indian food", rating: "4.8", locals: 18 },
  { name: "Meena Tutorials", type: "Tutor", area: "Maths & Science", rating: "4.9", locals: 15 },
  { name: "Rakesh Electricals", type: "Electrician", area: "24-hour service", rating: "4.7", locals: 31 },
];

function brand() {
  return `<button class="brand" data-route="landing" aria-label="LocalLoop home"><span class="brand-mark"></span>LocalLoop</button>`;
}

function landingView() {
  return `
    <div class="landing">
      <nav class="landing-nav">
        ${brand()}
        <div class="nav-links">
          <button class="nav-link" data-scroll="features">Features</button>
          <button class="nav-link" data-scroll="community">Community</button>
          <button class="btn btn-outline" data-route="login">Log in</button>
          <button class="btn" data-route="signup">Get started</button>
        </div>
      </nav>
      <main class="landing-main">
        <section class="hero" id="community">
          <div>
            <div class="eyebrow"><span class="eyebrow-dot"></span> Made for real neighborhoods</div>
            <h1>Your locality, <span>in the loop.</span></h1>
            <p class="hero-copy">Find helpful neighbors, discover places nearby, join trusted groups, and get recommendations that actually come from your community.</p>
            <div class="hero-actions">
              <button class="btn" data-route="signup">Explore your neighborhood ${icons.arrow}</button>
              <button class="btn btn-outline" data-demo="tour">See how it works</button>
            </div>
            <div class="trust-row">
              <div class="avatar-stack">
                <span class="mini-avatar" style="background:#3b70cb">AS</span>
                <span class="mini-avatar" style="background:#1d9a61">RM</span>
                <span class="mini-avatar" style="background:#dc7b31">MD</span>
                <span class="mini-avatar" style="background:#8d62c4">NR</span>
              </div>
              <span>Join 2,400+ neighbors already in Bandra</span>
            </div>
          </div>
          <div class="hero-visual" aria-label="Local community activity preview">
            <div class="map-shape"></div>
            <div class="location-pin"></div>
            <article class="hero-card card-one">
              <div class="card-icon" style="background:var(--blue-100);color:var(--blue-700)">${icons.groups}</div>
              <h4>Pickleball partner?</h4>
              <p>Aman is looking for a player near Carter Road today.</p>
            </article>
            <article class="hero-card card-two">
              <div class="card-icon" style="background:var(--green-100);color:var(--green-700)">${icons.nearby}</div>
              <h4>New around the corner</h4>
              <p>Cafe Bloom just opened with a neighborhood welcome offer.</p>
            </article>
            <article class="hero-card card-three">
              <div class="card-icon" style="background:var(--amber-100);color:var(--amber-700)">${icons.services}</div>
              <h4>Trusted by 24 locals</h4>
              <p>Ramesh Plumbing is highly recommended nearby.</p>
            </article>
          </div>
        </section>
        <section class="features" id="features">
          <div class="section-heading">
            <div><h2>Everything nearby, one place</h2><p>LocalLoop keeps the useful parts of community life easy to find.</p></div>
          </div>
          <div class="feature-grid">
            ${featureCard(icons.message, "Local feed", "Ask for help, share an update, find an activity, or tell neighbors what’s happening.")}
            ${featureCard(icons.nearby, "New nearby", "Discover fresh cafés, shops, studios and offers within your neighborhood.")}
            ${featureCard(icons.groups, "Private groups", "Create trusted spaces for societies, clubs and communities with invite codes.")}
            ${featureCard(icons.services, "Trusted services", "Find plumbers, cooks, tutors and more—recommended by people who live nearby.")}
          </div>
        </section>
      </main>
    </div>`;
}

function featureCard(icon, title, copy) {
  return `<article class="feature-card"><div class="feature-icon">${icon}</div><h3>${title}</h3><p>${copy}</p></article>`;
}

function authView(mode = "login") {
  const isLogin = mode === "login";
  return `
    <div class="auth-page">
      <div class="auth-brand">${brand()}</div>
      <div class="auth-layout">
        <section class="auth-story">
          <div class="eyebrow"><span class="eyebrow-dot"></span> Your trusted local network</div>
          <h1>${isLogin ? "Welcome back to your neighborhood." : "A better way to belong locally."}</h1>
          <p>${isLogin ? "Catch up on what matters nearby—without the noise of the whole internet." : "Join neighbors who share useful updates, recommendations, and a little everyday generosity."}</p>
          <div class="auth-proof">
            <div class="auth-proof-icon">${icons.check}</div>
            <div><strong>Verified locality</strong><span>Your feed stays relevant to where you live.</span></div>
          </div>
          <div class="auth-proof">
            <div class="auth-proof-icon">${icons.lock}</div>
            <div><strong>Privacy by design</strong><span>You control what your community can see.</span></div>
          </div>
        </section>
        <section class="auth-card">
          <div class="auth-card-heading">
            <h2>${isLogin ? "Log in to LocalLoop" : "Create your account"}</h2>
            <p>${isLogin ? "Good to see you again." : "It only takes a minute to join your locality."}</p>
          </div>
          <form id="auth-form" data-mode="${mode}" novalidate>
            ${isLogin ? "" : `
              <div class="form-group"><label for="auth-name">Full name</label><div class="auth-input">${icons.user}<input class="field" id="auth-name" name="name" autocomplete="name" placeholder="Your full name" required></div></div>
              <div class="form-group"><label for="auth-locality">Locality</label><div class="auth-input">${icons.nearby}<input class="field" id="auth-locality" name="locality" autocomplete="address-level2" value="Bandra West" required></div></div>
            `}
            <div class="form-group"><label for="auth-email">Email address</label><div class="auth-input">${icons.mail}<input class="field" id="auth-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required></div></div>
            <div class="form-group">
              <div class="label-row"><label for="auth-password">Password</label>${isLogin ? `<button type="button" class="text-link" data-demo="forgot">Forgot password?</button>` : ""}</div>
              <div class="auth-input">${icons.lock}<input class="field" id="auth-password" name="password" type="password" autocomplete="${isLogin ? "current-password" : "new-password"}" minlength="6" placeholder="${isLogin ? "Enter your password" : "At least 6 characters"}" required></div>
            </div>
            ${state.authError ? `<div class="auth-error" role="alert">${state.authError}</div>` : ""}
            <button class="btn auth-submit" type="submit">${isLogin ? "Log in" : "Create account"} ${icons.arrow}</button>
          </form>
          ${isLogin ? `<div class="demo-credentials"><strong>Demo account</strong><span>hello@localloop.in</span><span>Password: local123</span></div>` : ""}
          <p class="auth-switch">${isLogin ? "New to LocalLoop?" : "Already have an account?"} <button class="text-link" data-route="${isLogin ? "signup" : "login"}">${isLogin ? "Create an account" : "Log in"}</button></p>
          <p class="auth-terms">By continuing, you agree to LocalLoop's Terms and Privacy Policy.</p>
        </section>
      </div>
    </div>`;
}

function appShell(content) {
  const currentUser = state.user || { name: "Neighbor", locality: "Bandra West", initials: "N" };
  const navItems = [
    ["home", "Home", icons.home],
    ["nearby", "Nearby", icons.nearby],
    ["create", "Create", icons.plus],
    ["groups", "Groups", icons.groups],
    ["services", "Services", icons.services],
  ];
  return `
    <div class="app-shell">
      <aside class="sidebar">
        ${brand()}
        <nav class="side-nav" aria-label="Main navigation">
          ${navItems.map(([route, label, icon]) => `<button class="side-link ${state.route === route ? "active" : ""}" data-route="${route}"><span class="side-icon">${icon}</span>${label}</button>`).join("")}
        </nav>
        <div class="sidebar-footer">
          <div class="user-row"><div class="avatar">${currentUser.initials}</div><div class="user-meta"><strong>${escapeHtml(currentUser.name)}</strong><span>${escapeHtml(currentUser.locality)}</span></div><button class="logout-button" data-logout="sidebar" aria-label="Log out" title="Log out">${icons.logout}</button></div>
        </div>
      </aside>
      <main class="app-main">
        <header class="app-header">
          <button class="location-control" data-demo="location"><span class="pin-dot">${icons.nearby}</span><span>${escapeHtml(currentUser.locality)}</span></button>
          <div class="header-actions">
            <button class="icon-button" data-demo="notifications" aria-label="Notifications">${icons.bell}</button>
            <button class="icon-button" data-logout="header" aria-label="Log out" title="Log out">${icons.logout}</button>
            <button class="btn" data-route="create">${icons.plus}<span>Create post</span></button>
          </div>
        </header>
        ${content}
      </main>
    </div>`;
}

function homeView() {
  const currentUser = state.user;
  const firstName = currentUser.name.split(" ")[0];
  const filters = ["All", "Activity", "Help", "Services", "Events", "Nearby", "Update"];
  const visible = state.posts.filter((post) => {
    const filterMatch = state.filter === "All" || post.category === state.filter;
    const text = `${post.author} ${post.title} ${post.body}`.toLowerCase();
    return filterMatch && text.includes(state.search.toLowerCase());
  });
  return appShell(`
    <div class="content">
      <div class="page-title-row"><div><h1>Good afternoon, ${escapeHtml(firstName)}</h1><p>Here’s what’s happening around ${escapeHtml(currentUser.locality)} today.</p></div></div>
      <div class="composer"><div class="avatar">${currentUser.initials}</div><button class="composer-prompt" data-route="create">Share something with your neighborhood...</button><button class="btn compact-btn" data-route="create">Post</button></div>
      <div class="search-filter-row">
        <div class="input-wrap">${icons.search}<input class="field" id="post-search" value="${escapeHtml(state.search)}" placeholder="Search local posts..." aria-label="Search local posts"></div>
        <button class="btn btn-outline" data-demo="filters">${icons.filter} Filters</button>
      </div>
      <div class="chips">${filters.map((filter) => `<button class="chip ${state.filter === filter ? "active" : ""}" data-filter="${filter}">${filter}</button>`).join("")}</div>
      <div class="feed-grid">
        ${visible.length ? visible.map(postCard).join("") : `<div class="empty-state">${icons.search}<h3>No local posts found</h3><p>Try a different search or category.</p></div>`}
      </div>
    </div>`);
}

function postCard(post) {
  const saved = state.saved.has(post.id);
  const avatarColors = ["#416fc3", "#168d57", "#bd6a31", "#7c61b3", "#0f8292", "#b4526c"];
  return `
    <article class="post-card">
      <div class="post-author">
        <div class="avatar" style="background:${avatarColors[(post.id - 1) % avatarColors.length]}1c;color:${avatarColors[(post.id - 1) % avatarColors.length]}">${post.initials}</div>
        <div class="post-author-info"><strong>${post.author}</strong><span>${post.time}</span></div>
      </div>
      <span class="badge ${post.badge}">${post.category}</span>
      <h3>${post.title}</h3>
      <p>${post.body}</p>
      <div class="post-actions">
        <button class="text-action" data-demo="reply">${icons.message} Reply</button>
        <button class="text-action ${saved ? "saved" : ""}" data-save="${post.id}">${icons.bookmark} ${saved ? "Saved" : "Save"}</button>
        <button class="text-action" data-demo="share">${icons.share} Share</button>
      </div>
    </article>`;
}

function nearbyView() {
  return appShell(`
    <div class="content">
      ${pageTitle("New in Bandra", "Fresh places and useful finds close to home.")}
      <div class="search-filter-row"><div class="input-wrap">${icons.search}<input class="field" placeholder="Search businesses..." aria-label="Search nearby businesses"></div><button class="btn btn-outline">${icons.filter} Filters</button></div>
      <div class="chips"><button class="chip active">All</button><button class="chip">Cafe</button><button class="chip">Fitness</button><button class="chip">Shop</button><button class="chip">Clinic</button></div>
      <div class="two-col-layout">
        <div class="list-stack">${nearbyBusinesses.map((item) => `
          <article class="list-card">
            <div class="list-card-top"><div><span class="badge ${item.badge}">${item.type}</span><h3 style="margin-top:10px">${item.name}</h3><p>${item.offer}</p><div class="meta-row"><span>${icons.nearby} ${item.place}</span><span>${item.distance}</span></div></div><button class="btn btn-outline compact-btn" data-demo="directions">Directions</button></div>
          </article>`).join("")}</div>
        ${insightsPanel("Nearby this week", [["New places", "12"], ["Local offers", "8"], ["Within 1 km", "27"]])}
      </div>
    </div>`);
}

function groupsView() {
  return appShell(`
    <div class="content">
      ${pageTitle("Groups in Bandra", "Find your people—or start a community of your own.", `<button class="btn btn-outline" data-demo="join-code">Join with code</button>`)}
      <div class="two-col-layout">
        <div class="list-stack">${groups.map((group, index) => {
          const joined = state.joined.has(index);
          return `<article class="list-card"><div class="list-card-top"><div><span class="badge ${group.badge}">${group.privacy}</span><h3 style="margin-top:10px">${group.name}</h3><p>${group.detail}</p><div class="meta-row"><span>${icons.groups} ${group.members} members</span></div></div><button class="btn ${joined ? "btn-outline" : ""} compact-btn" data-join="${index}">${joined ? `${icons.check} Joined` : "Join"}</button></div></article>`;
        }).join("")}</div>
        ${insightsPanel("Your communities", [["Groups joined", String(state.joined.size + 2)], ["New messages", "7"], ["Events this week", "3"]])}
      </div>
    </div>`);
}

function servicesView() {
  return appShell(`
    <div class="content">
      ${pageTitle("Trusted services", "Recommendations from neighbors, not anonymous reviews.", `<button class="btn" data-demo="add-service">${icons.plus} Add a service</button>`)}
      <div class="search-filter-row"><div class="input-wrap">${icons.search}<input class="field" placeholder="Search trusted services..." aria-label="Search services"></div><button class="btn btn-outline">${icons.filter} Filters</button></div>
      <div class="chips"><button class="chip active">All</button><button class="chip">Plumber</button><button class="chip">Cook</button><button class="chip">Tutor</button><button class="chip">Electrician</button></div>
      <div class="two-col-layout">
        <div class="list-stack">${services.map((service) => `<article class="list-card"><div class="list-card-top"><div><span class="badge green">${service.type}</span><h3 style="margin-top:10px">${service.name}</h3><p>${service.area}</p><div class="meta-row"><span style="color:#d58b00">${icons.star} ${service.rating}</span><span>Recommended by ${service.locals} locals</span></div></div><button class="btn btn-outline compact-btn" data-demo="call">${icons.phone} Call</button></div></article>`).join("")}</div>
        ${insightsPanel("Community trusted", [["Local providers", "86"], ["Recommendations", "340+"], ["Avg. response", "< 1 hr"]])}
      </div>
    </div>`);
}

function createView() {
  return appShell(`
    <div class="content">
      ${pageTitle("Create a local post", "Share something useful with your neighborhood.")}
      <form class="form-card" id="create-form">
        <div class="form-grid">
          <div class="form-group"><label for="category">Category</label><select class="field" id="category" required><option>Activity</option><option>Help</option><option>Update</option><option>Events</option><option>Services</option></select></div>
          <div class="form-group"><label for="landmark">Nearby landmark</label><input class="field" id="landmark" placeholder="e.g. Carter Road" required></div>
          <div class="form-group full"><label for="title">Title</label><input class="field" id="title" maxlength="70" placeholder="What would you like neighbors to know?" required></div>
          <div class="form-group full"><label for="description">Description</label><textarea class="field" id="description" maxlength="320" placeholder="Add helpful details..." required></textarea></div>
          <div class="form-group full"><label>How can people contact you?</label><div class="choice-row"><button type="button" class="choice active" data-choice>App reply</button><button type="button" class="choice" data-choice>WhatsApp</button><button type="button" class="choice" data-choice>Call</button></div></div>
          <div class="form-actions"><button type="button" class="btn btn-ghost" data-route="home">Cancel</button><button type="submit" class="btn">Publish post ${icons.arrow}</button></div>
        </div>
      </form>
    </div>`);
}

function pageTitle(title, copy, action = "") {
  return `<div class="page-title-row"><div><h1>${title}</h1><p>${copy}</p></div>${action}</div>`;
}

function insightsPanel(title, stats) {
  return `<aside class="side-panel"><h3>${title}</h3><p>A quick pulse of what your community is discovering right now.</p>${stats.map(([label, value]) => `<div class="quick-stat"><span>${label}</span><strong>${value}</strong></div>`).join("")}</aside>`;
}

function render() {
  const views = { landing: landingView, login: () => authView("login"), signup: () => authView("signup"), home: homeView, nearby: nearbyView, create: createView, groups: groupsView, services: servicesView };
  document.querySelector("#app").innerHTML = (views[state.route] || landingView)();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function navigate(route) {
  const protectedRoutes = ["home", "nearby", "create", "groups", "services"];
  if (protectedRoutes.includes(route) && !state.user) {
    state.authError = "Please log in to continue.";
    route = "login";
  } else {
    state.authError = "";
  }
  state.route = route;
  history.replaceState(null, "", route === "landing" ? "#" : `#${route}`);
  render();
}

function showToast(message) {
  const region = document.querySelector("#toast-region");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  region.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character]);
}

document.addEventListener("click", (event) => {
  const route = event.target.closest("[data-route]")?.dataset.route;
  if (route) return navigate(route);

  if (event.target.closest("[data-logout]")) {
    localStorage.removeItem("localloop_session");
    state.user = null;
    state.authError = "";
    navigate("login");
    return showToast("You’ve been logged out safely");
  }

  const scroll = event.target.closest("[data-scroll]")?.dataset.scroll;
  if (scroll) return document.querySelector(`#${scroll}`)?.scrollIntoView({ behavior: "smooth" });

  const filter = event.target.closest("[data-filter]")?.dataset.filter;
  if (filter) {
    state.filter = filter;
    return render();
  }

  const save = event.target.closest("[data-save]")?.dataset.save;
  if (save) {
    const id = Number(save);
    state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id);
    render();
    return showToast(state.saved.has(id) ? "Post saved for later" : "Removed from saved posts");
  }

  const join = event.target.closest("[data-join]")?.dataset.join;
  if (join !== undefined) {
    const id = Number(join);
    state.joined.has(id) ? state.joined.delete(id) : state.joined.add(id);
    render();
    return showToast(state.joined.has(id) ? "Welcome to the group!" : "You left the group");
  }

  const choice = event.target.closest("[data-choice]");
  if (choice) {
    choice.parentElement.querySelectorAll(".choice").forEach((item) => item.classList.remove("active"));
    return choice.classList.add("active");
  }

  const demo = event.target.closest("[data-demo]")?.dataset.demo;
  if (demo) {
    const messages = {
      tour: "That’s the idea: local people, places, groups and trusted help—without the noise.",
      location: "Location switching is coming in the next phase.",
      notifications: "You’re all caught up!",
      filters: "More advanced filters are coming soon.",
      reply: "Reply composer opened in the full product.",
      share: "Share link copied.",
      directions: "Directions would open in your maps app.",
      "join-code": "Invite-code groups are ready for backend integration.",
      "add-service": "Service recommendations are ready for backend integration.",
      call: "Calling is available once provider contact data is connected.",
      forgot: "Password reset is ready to connect to an email service.",
    };
    showToast(messages[demo] || "This interaction is ready for the next phase.");
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "post-search") {
    state.search = event.target.value;
    const position = event.target.selectionStart;
    render();
    const input = document.querySelector("#post-search");
    input.focus();
    input.setSelectionRange(position, position);
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "auth-form") {
    event.preventDefault();
    const form = new FormData(event.target);
    const mode = event.target.dataset.mode;
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");
    if (!email.includes("@") || password.length < 6) {
      state.authError = "Enter a valid email and a password of at least 6 characters.";
      return render();
    }

    let user;
    if (mode === "signup") {
      const name = String(form.get("name") || "").trim();
      const locality = String(form.get("locality") || "").trim();
      if (name.length < 2 || locality.length < 2) {
        state.authError = "Please add your name and locality.";
        return render();
      }
      user = { name, email, locality, initials: getInitials(name) };
      localStorage.setItem("localloop_account", JSON.stringify({ ...user, password }));
    } else {
      const savedAccount = JSON.parse(localStorage.getItem("localloop_account") || "null");
      const isDemo = email === "hello@localloop.in" && password === "local123";
      const matchesSaved = savedAccount && savedAccount.email === email && savedAccount.password === password;
      if (!isDemo && !matchesSaved) {
        state.authError = "That email and password combination doesn’t match.";
        return render();
      }
      user = isDemo
        ? { name: "Harsh Shah", email, locality: "Bandra West", initials: "HS" }
        : { name: savedAccount.name, email, locality: savedAccount.locality, initials: savedAccount.initials };
    }

    state.user = user;
    state.authError = "";
    localStorage.setItem("localloop_session", JSON.stringify(user));
    navigate("home");
    return showToast(mode === "signup" ? "Welcome to LocalLoop!" : `Welcome back, ${user.name.split(" ")[0]}!`);
  }

  if (event.target.id !== "create-form") return;
  event.preventDefault();
  const category = document.querySelector("#category").value;
  const landmark = document.querySelector("#landmark").value.trim();
  const title = document.querySelector("#title").value.trim();
  const body = document.querySelector("#description").value.trim();
  state.posts.unshift({
    id: Date.now(),
    author: state.user.name,
    initials: state.user.initials,
    time: `Just now · ${landmark}`,
    category,
    badge: category === "Help" ? "green" : category === "Update" ? "red" : "",
    title,
    body,
  });
  state.filter = "All";
  state.search = "";
  navigate("home");
  showToast("Your post is now live in Bandra");
});

function getInitials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
}

const protectedRoutes = ["home", "nearby", "create", "groups", "services"];

function syncRouteFromHash() {
  const hashRoute = location.hash.slice(1);
  if (protectedRoutes.includes(hashRoute) && !state.user) {
    state.route = "login";
    state.authError = "Please log in to continue.";
    history.replaceState(null, "", "#login");
  } else if (["landing", "login", "signup", ...protectedRoutes].includes(hashRoute)) {
    state.route = hashRoute || "landing";
    state.authError = "";
  } else {
    state.route = state.user ? "home" : "landing";
    state.authError = "";
  }
}

window.addEventListener("hashchange", () => {
  syncRouteFromHash();
  render();
});

syncRouteFromHash();
render();
