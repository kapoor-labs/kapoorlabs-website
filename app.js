const pageCatalog = [
  {
    route: "/",
    file: "01-home.md",
    label: "Home",
    subtitle:
      "Building AI products that turn customer pain into scalable support, search, and automation experiences.",
    heroImage: "profilePics/p1.jpg",
    heroAlt: "Portrait of Anuj Kapoor",
    aliases: ["01-home.md", "home.md"]
  },
  {
    route: "/about",
    file: "02-about.md",
    label: "About",
    subtitle: "Professional background and technical focus areas.",
    aliases: ["02-about.md", "about.md"]
  },
  {
    route: "/ai-leadership-brief",
    file: "13-ai-leadership-brief.md",
    label: "AI Leadership Brief",
    subtitle: "How I lead AI product and engineering from strategy to measurable outcomes.",
    aliases: ["13-ai-leadership-brief.md", "ai-leadership-brief.md", "leadership-brief.md"]
  },
  {
    route: "/experience",
    file: "03-experience.md",
    label: "Experience",
    subtitle: "Cross-company engineering journey from enterprise to AI product platforms.",
    aliases: ["03-experience.md", "experience.md"]
  },
  {
    route: "/judging",
    file: "14-judging.md",
    label: "Industry Judge & Reviewer",
    subtitle: "Invited judge for startup pitch competitions and engineering hackathons.",
    aliases: ["14-judging.md", "judging.md"]
  },
  {
    route: "/speaking",
    file: "15-speaking.md",
    label: "Speaking & Demonstrations",
    subtitle: "Talks, live demos, and project showcases.",
    aliases: ["15-speaking.md", "speaking.md"]
  },
  {
    route: "/mentoring",
    file: "16-mentoring.md",
    label: "Mentoring",
    subtitle: "Helping students and early-career engineers grow.",
    aliases: ["16-mentoring.md", "mentoring.md"]
  },
  {
    route: "/projects/copilot-customer-support",
    file: "04-project-copilot-customer-support.md",
    label: "Copilot for Customer Support",
    subtitle: "AI-assisted support workflows, case intelligence, and guided resolution.",
    aliases: [
      "04-project-copilot-customer-support.md",
      "project-copilot-customer-support.md"
    ]
  },
  {
    route: "/projects/alexa-smart-home",
    file: "05-project-alexa-smart-home.md",
    label: "Alexa Smart Home Registrations",
    subtitle: "Customer onboarding and reliability-focused smart home setup experiences.",
    aliases: ["05-project-alexa-smart-home.md", "project-alexa-smart-home.md"]
  },
  {
    route: "/projects/kiara-db",
    file: "06-project-kiara-db.md",
    label: "Kiara DB",
    subtitle: "In-memory static NoSQL search architecture with research backing.",
    aliases: ["06-project-kiara-db.md", "project-kiara-db.md"]
  },
  {
    route: "/projects/kiara-site-search",
    file: "17-project-kiara-site-search.md",
    label: "Kiara Site Search",
    subtitle: "Open-source documentation search and a local MCP server powered by Kiara.",
    aliases: ["17-project-kiara-site-search.md", "project-kiara-site-search.md"]
  },
  {
    route: "/projects/agent-alina",
    file: "07-project-agent-alina.md",
    label: "Agent Alina",
    subtitle: "AI chatbot for travel discovery and booking behavior optimization.",
    aliases: ["07-project-agent-alina.md", "project-agent-alina.md"]
  },
  {
    route: "/projects/flex-travel",
    file: "12-project-flex-travel.md",
    label: "FLEX Travel",
    subtitle: "Flexible travel recommendations that lifted Priceline bookings.",
    aliases: ["12-project-flex-travel.md", "project-flex-travel.md"]
  },
  {
    route: "/projects/kiara-usage",
    file: "-kiara-usage",
    label: "Kiara Usage Guide",
    subtitle: "Beginner-friendly onboarding plus advanced Kiara DB capabilities.",
    aliases: ["-kiara-usage", "-kiara-usage.md", "-kiara usage.md", "kiara-usage"]
  },
  {
    route: "/blog",
    file: "09-blog.md",
    label: "Blog Posts",
    subtitle: "Stories and practical lessons on AI, digital trust, and product leadership.",
    aliases: ["09-blog.md", "blog.md"]
  },
  {
    route: "/blog/your-agent-has-40-tools",
    file: "BlogContent/AI/YourAgentHas40Tools.md",
    label: "Blog Post",
    subtitle: "",
    heroVariant: "banner",
    heroImage: "BlogContent/AI/hero-tool-selection.svg",
    heroAlt: "Abstract banner about reducing AI agent tool overload",
    useContentTitle: true,
    aliases: [
      "BlogContent/AI/YourAgentHas40Tools.md",
      "youragenthas40tools.md",
      "your-agent-has-40-tools"
    ]
  },
  {
    route: "/blog/ai-agent-gaslighting-multi-agent-cost",
    file: "BlogContent/AI/AIAgentGaslightingMultiAgentCost.md",
    label: "Blog Post",
    subtitle: "",
    heroVariant: "banner",
    heroImage: "BlogContent/AI/ai-agent-gaslighting-featured.png",
    heroAlt: "AI agent context isolation and multi-agent token cost visual",
    useContentTitle: true,
    aliases: [
      "BlogContent/AI/AIAgentGaslightingMultiAgentCost.md",
      "aiagentgaslightingmultiagentcost.md",
      "ai-agent-gaslighting-multi-agent-cost",
      "your-ai-agent-is-gaslighting-itself-and-your-multi-agent-fix-might-cost-15-more"
    ]
  },
  {
    route: "/blog/monroe-police-digital-safety",
    file: "BlogContent/Police/MonroePD.txt",
    label: "Blog Post",
    subtitle: "",
    heroVariant: "banner",
    heroImage: "BlogContent/Police/Designer (14).png",
    heroAlt: "Digital safety themed hero banner",
    useContentTitle: true,
    aliases: [
      "BlogContent/Police/MonroePD.txt",
      "monroepd.txt",
      "monroepd",
      "monroe-police-digital-safety"
    ]
  },
  {
    route: "/publications",
    file: "08-publications.md",
    label: "Research and Publications",
    subtitle: "Peer-reviewed publication and connected open-source project work.",
    aliases: ["08-publications.md", "publications.md"]
  },
  {
    route: "/resume",
    file: "10-resume.md",
    label: "Resume",
    subtitle: "Compact resume view with highlights, experience, and skills.",
    aliases: ["10-resume.md", "resume.md"]
  },
  {
    route: "/contact",
    file: "11-contact.md",
    label: "Contact",
    subtitle: "Collaboration, speaking, and engineering opportunities.",
    aliases: ["11-contact.md", "contact.md"]
  }
];

const nodes = {
  content: document.getElementById("content"),
  blogToc: document.getElementById("blog-toc"),
  routeLabel: document.getElementById("route-label"),
  pageTitle: document.getElementById("page-title"),
  pageSubtitle: document.getElementById("page-subtitle"),
  heroPanel: document.getElementById("hero-panel"),
  heroImage: document.getElementById("hero-image"),
  menuToggle: document.getElementById("menu-toggle"),
  siteNav: document.getElementById("site-nav")
};

const cache = new Map();
const routeMap = new Map(pageCatalog.map((entry) => [entry.route, entry]));
const aliasMap = buildAliasMap();

function buildAliasMap() {
  const map = new Map();

  for (const page of pageCatalog) {
    const candidates = [page.file, ...page.aliases];
    for (const candidate of candidates) {
      map.set(normalizeRef(candidate), page.route);
      map.set(normalizeRef(`./${candidate}`), page.route);
    }
  }

  return map;
}

function normalizeRef(value) {
  return decodeURIComponent((value || "").trim())
    .replace(/^https?:\/\/[^/]+/i, "")
    .replace(/\\/g, "/")
    .replace(/^\.\//, "")
    .replace(/^#/, "")
    .replace(/\?.*$/, "")
    .replace(/#.*$/, "")
    .toLowerCase();
}

function getRouteFromHash() {
  if (!window.location.hash.startsWith("#/")) {
    return "/";
  }

  const route = window.location.hash.slice(1);
  return routeMap.has(route) ? route : "/";
}

async function fetchMarkdown(fileName) {
  const bypassCache = /(^|\/)blogcontent\//i.test(fileName);
  if (!bypassCache && cache.has(fileName)) {
    return cache.get(fileName);
  }

  const requestUrl = bypassCache
    ? `${fileName}${fileName.includes("?") ? "&" : "?"}v=${Date.now()}`
    : fileName;

  const response = await fetch(requestUrl, { cache: bypassCache ? "no-store" : "no-cache" });
  if (!response.ok) {
    throw new Error(`Could not load ${fileName}`);
  }

  const markdown = await response.text();
  if (!bypassCache) {
    cache.set(fileName, markdown);
  }
  return markdown;
}

function stripFrontMatter(raw) {
  const frontMatterRegex = /^---\s*[\r\n]+([\s\S]*?)[\r\n]+---\s*[\r\n]*/;
  const match = raw.match(frontMatterRegex);

  if (!match) {
    return { frontMatter: {}, markdown: raw };
  }

  const parsed = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator === -1) {
      continue;
    }

    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^"|"$/g, "");
    parsed[key] = value;
  }

  return {
    frontMatter: parsed,
    markdown: raw.replace(frontMatterRegex, "")
  };
}

function rewriteAnchorLinks(scope) {
  const links = scope.querySelectorAll("a[href]");

  for (const link of links) {
    const href = link.getAttribute("href");
    if (!href) {
      continue;
    }

    if (href.startsWith("http://") || href.startsWith("https://")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      continue;
    }

    if (href.startsWith("#")) {
      continue;
    }

    const normalized = normalizeRef(href);
    const mappedRoute = aliasMap.get(normalized);

    if (mappedRoute) {
      link.setAttribute("href", `#${mappedRoute}`);
    }
  }
}

function enhanceEmbeds(scope) {
  const wistiaLinks = scope.querySelectorAll('a[href*="wistia.com/medias/"]');

  for (const link of wistiaLinks) {
    const href = link.getAttribute("href") || "";
    const mediaIdMatch = href.match(/\/medias\/([a-zA-Z0-9]+)/);
    if (!mediaIdMatch) {
      continue;
    }

    const container = document.createElement("div");
    container.className = "video-embed";

    const iframe = document.createElement("iframe");
    iframe.src = `https://fast.wistia.net/embed/iframe/${mediaIdMatch[1]}`;
    iframe.title = "Project demo video";
    iframe.loading = "lazy";
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture");

    container.appendChild(iframe);

    const insertionParent = link.closest("p, li, div") || link.parentElement;
    if (!insertionParent || insertionParent.nextElementSibling?.classList.contains("video-embed")) {
      continue;
    }

    insertionParent.insertAdjacentElement("afterend", container);
  }
}

function activateNav(route) {
  const links = nodes.siteNav.querySelectorAll("a[data-route]");
  for (const link of links) {
    const isActive = link.dataset.route === route;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  for (const group of nodes.siteNav.querySelectorAll(".nav-group")) {
    group.classList.toggle("active", Boolean(group.querySelector("a.active")));
  }
}

function animateContent() {
  nodes.content.classList.remove("reveal");
  requestAnimationFrame(() => {
    nodes.content.classList.add("reveal");
  });
}

function slugifyHeading(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/["'.,:;!?()\[\]{}]/g, "")
    .replace(/\s+/g, "-");
}

function ensureHeadingIds(headings) {
  const used = new Set();

  for (const heading of headings) {
    let candidate = heading.id || slugifyHeading(heading.textContent || "");
    if (!candidate) {
      continue;
    }

    let suffix = 1;
    const base = candidate;
    while (used.has(candidate)) {
      candidate = `${base}-${suffix++}`;
    }

    heading.id = candidate;
    used.add(candidate);
  }
}

function renderBlogToc(route) {
  const isBlogPost = route.startsWith("/blog/");
  nodes.blogToc.classList.toggle("is-visible", isBlogPost);

  if (!isBlogPost) {
    nodes.blogToc.innerHTML = "";
    return;
  }

  const allHeadings = Array.from(nodes.content.querySelectorAll("h1, h2, h3"));
  const headings = allHeadings.filter((heading, index) => {
    if (index === 0 && heading.tagName.toLowerCase() === "h1") {
      return false;
    }
    return true;
  });
  ensureHeadingIds(headings);

  if (!headings.length) {
    nodes.blogToc.innerHTML = "";
    nodes.blogToc.classList.remove("is-visible");
    return;
  }

  const links = headings
    .map((heading) => {
      const tagName = heading.tagName.toLowerCase();
      const levelClass = tagName === "h3" ? "toc-item toc-item-sub" : "toc-item";
      return `<a class="${levelClass}" href="#${route}" data-target-id="${heading.id}">${heading.textContent || "Section"}</a>`;
    })
    .join("");

  nodes.blogToc.innerHTML = `
    <p class="toc-title">On This Page</p>
    <nav class="toc-links" aria-label="Blog post sections">${links}</nav>
  `;
}

function initBlogTocNavigation() {
  nodes.blogToc.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-target-id]");
    if (!link) {
      return;
    }

    event.preventDefault();

    const targetId = link.dataset.targetId;
    const section = targetId ? document.getElementById(targetId) : null;
    if (!section) {
      return;
    }

    const topOffset = 94;
    const targetTop = section.getBoundingClientRect().top + window.scrollY - topOffset;
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth"
    });

    const tocLinks = nodes.blogToc.querySelectorAll("a[data-target-id]");
    for (const tocLink of tocLinks) {
      tocLink.classList.toggle("active", tocLink === link);
    }
  });
}

function extractFirstLineTitle(markdown) {
  const firstLine = markdown
    .split(/\r?\n/)
    .find((line) => line.trim().length > 0);

  if (!firstLine) {
    return "";
  }

  return firstLine.replace(/^#+\s*/, "").trim();
}

function applyHeroVariant(page) {
  const isBlogPage = page.route.startsWith("/blog/");
  const isBanner = page.heroVariant === "banner";
  const showHeroImage = Boolean(page.heroImage);
  const heroSource = page.heroImage ? encodeURI(page.heroImage) : "";
  const heroAlt = page.heroAlt || "";

  document.body.classList.toggle("reading-mode", isBlogPage);
  nodes.heroPanel.classList.toggle("is-blog-post", isBlogPage);
  nodes.heroPanel.classList.toggle("is-blog-route", isBlogPage);
  nodes.heroPanel.classList.toggle("is-blog-hero", isBanner);
  nodes.heroPanel.classList.toggle("has-hero-image", showHeroImage);
  nodes.content.classList.toggle("blog-post", isBlogPage);
  nodes.pageSubtitle.classList.toggle("is-hidden", isBlogPage && !page.subtitle);

  if (showHeroImage) {
    nodes.heroImage.src = heroSource;
    nodes.heroImage.alt = heroAlt;
  } else {
    nodes.heroImage.removeAttribute("src");
    nodes.heroImage.alt = "";
  }
}

const routeKickers = {
  "/": "AI Product & Engineering Leader",
  "/about": "Profile",
  "/ai-leadership-brief": "Leadership",
  "/experience": "Career",
  "/judging": "Judging",
  "/speaking": "Speaking",
  "/mentoring": "Mentoring",
  "/publications": "Research",
  "/resume": "Résumé",
  "/contact": "Contact",
  "/blog": "Blog",
  "/projects/kiara-usage": "Guide"
};

function routeKicker(route) {
  if (routeKickers[route]) {
    return routeKickers[route];
  }
  if (route.startsWith("/blog/")) {
    return "Blog Post";
  }
  if (route.startsWith("/projects/")) {
    return "Case Study";
  }
  return "Portfolio";
}

let routeRenderId = 0;

async function renderRoute(route) {
  const renderId = ++routeRenderId;
  const page = routeMap.get(route) || routeMap.get("/");
  if (!page) {
    return;
  }

  nodes.content.innerHTML = '<p class="loading">Loading content...</p>';
  nodes.blogToc.innerHTML = "";
  nodes.blogToc.classList.remove("is-visible");
  nodes.routeLabel.textContent = routeKicker(page.route);
  nodes.pageTitle.textContent = page.label;
  nodes.pageSubtitle.textContent = page.subtitle;
  applyHeroVariant(page);

  try {
    const rawMarkdown = await fetchMarkdown(page.file);
    if (renderId !== routeRenderId) {
      return;
    }
    const { frontMatter, markdown } = stripFrontMatter(rawMarkdown);
    const derivedTitle = page.useContentTitle ? extractFirstLineTitle(markdown) : "";
    const parsedHtml = marked.parse(markdown, {
      gfm: true,
      breaks: false,
      mangle: false,
      headerIds: true
    });

    nodes.pageTitle.textContent = frontMatter.title || derivedTitle || page.label;
    nodes.pageSubtitle.textContent = frontMatter.description || page.subtitle;

    const cleanHtml = DOMPurify.sanitize(parsedHtml);
    nodes.content.innerHTML = cleanHtml;
    rewriteAnchorLinks(nodes.content);
    enhanceEmbeds(nodes.content);
    renderBlogToc(page.route);
    activateNav(page.route);
    animateContent();
  } catch (error) {
    if (renderId !== routeRenderId) {
      return;
    }
    nodes.content.innerHTML =
      '<p class="error">This page is not available right now. Please check file paths and try again.</p>';
    console.error(error);
  }
}

function setMenuOpen(isOpen) {
  nodes.siteNav.classList.toggle("is-open", isOpen);
  nodes.menuToggle.setAttribute("aria-expanded", String(isOpen));
}

function onRouteChange() {
  const route = getRouteFromHash();
  renderRoute(route);
  setMenuOpen(false);
  if (nodes.siteNav.contains(document.activeElement)) {
    document.activeElement.blur();
  }
}

function initMobileMenu() {
  nodes.menuToggle.addEventListener("click", () => {
    setMenuOpen(!nodes.siteNav.classList.contains("is-open"));
  });

  document.addEventListener("click", (event) => {
    const clickInsideMenu = nodes.siteNav.contains(event.target);
    const clickButton = nodes.menuToggle.contains(event.target);
    if (!clickInsideMenu && !clickButton) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      if (nodes.siteNav.contains(document.activeElement)) {
        document.activeElement.blur();
      }
    }
  });
}

// Mentorship form: posts to FormSubmit's AJAX endpoint so visitors stay on the page.
function initMentorForm() {
  nodes.content.addEventListener("submit", async (event) => {
    const form = event.target.closest("form[data-mentor-form]");
    if (!form) {
      return;
    }

    event.preventDefault();
    const status = form.querySelector(".form-status");
    const button = form.querySelector('button[type="submit"]');
    const recipient = form.action.split("/").pop();
    const setStatus = (state, text) => {
      status.dataset.state = state;
      status.textContent = text;
    };

    button.disabled = true;
    setStatus("pending", "Sending…");

    try {
      // Azure Static Web Apps sends `Referrer-Policy: same-origin`, which strips the Referer
      // on this cross-origin request; FormSubmit rejects submissions without one.
      const response = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        referrerPolicy: "strict-origin-when-cross-origin",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }

      form.reset();
      setStatus("success", "Thanks! Your request is on its way. I'll reply by email.");
    } catch (error) {
      console.error(error);
      setStatus("error", `Sorry, your request couldn't be sent. Please email me at ${recipient} instead.`);
    } finally {
      button.disabled = false;
    }
  });
}

function bootstrap() {
  if (!window.location.hash) {
    window.location.hash = "#/";
  }

  initBlogTocNavigation();
  initMobileMenu();
  initMentorForm();
  window.addEventListener("hashchange", onRouteChange);
  onRouteChange();
}

window.addEventListener("DOMContentLoaded", bootstrap);
