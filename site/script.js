// This file runs directly in the browser. Start with config.json for site changes.
// The sections below cover settings, cards, content, previews, icons, and navigation.
const POSTS_PER_PAGE = 20;
const CODE_TOKEN_TYPES = [
  "keyword", "call", "property", "type", "string", "number",
  "comment", "dotAccess", "preprocessing"
];

// Colour palettes for theme.palette. Each sets every colour, the post cards and the light or dark scheme.
// Colours saved in config.json replace the palette's. Palettes are described in docs/theme-colours.md.
const codeColors = {
  syntaxKeyword: "#ff7b72",
  syntaxType: "#79c0ff",
  syntaxLiteral: "#a5d6ff",
  syntaxComment: "#8b949e",
  syntaxMeta: "#ffa657"
};
const palettes = {
  confetti: {
    colorScheme: "dark",
    colors: {
      pageBackground: "#292a2b",
      pageText: "#f7f2e8",
      surfaceBackground: "#343536",
      accent: "#f8d66d",
      controlBackground: "rgba(255, 255, 255, 0.055)",
      controlHoverBackground: "rgba(255, 255, 255, 0.12)",
      postText: "#17191b",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#16181b",
      inverseText: "#f7f2e8",
      ...codeColors
    },
    postBackgrounds: [
      "#f8d66d", "#9ee6c9", "#ffb3ba", "#b8d8ff", "#ffd0a6",
      "#c9f284", "#f5c2ff", "#ace7ef", "#ffef99", "#d7c7ff"
    ]
  },
  midnight: {
    colorScheme: "dark",
    colors: {
      pageBackground: "#0f1830",
      pageText: "#e9effc",
      surfaceBackground: "#1a2645",
      accent: "#8ab8ff",
      controlBackground: "rgba(255, 255, 255, 0.055)",
      controlHoverBackground: "rgba(255, 255, 255, 0.12)",
      postText: "#101a33",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#0a1022",
      inverseText: "#e9effc",
      ...codeColors
    },
    postBackgrounds: ["#a9cdff", "#c5c6ff", "#a8e3ec", "#dccbff", "#c3dcf5"]
  },
  forest: {
    colorScheme: "dark",
    colors: {
      pageBackground: "#17231c",
      pageText: "#eff3e6",
      surfaceBackground: "#22332a",
      accent: "#b5d67c",
      controlBackground: "rgba(255, 255, 255, 0.055)",
      controlHoverBackground: "rgba(255, 255, 255, 0.12)",
      postText: "#15211a",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#0f1813",
      inverseText: "#eff3e6",
      ...codeColors
    },
    postBackgrounds: ["#c5dc93", "#a9d3b2", "#ecd794", "#e6bf98", "#d5e3cb"]
  },
  ember: {
    colorScheme: "dark",
    colors: {
      pageBackground: "#251a17",
      pageText: "#fbeee3",
      surfaceBackground: "#362722",
      accent: "#ffa36b",
      controlBackground: "rgba(255, 255, 255, 0.055)",
      controlHoverBackground: "rgba(255, 255, 255, 0.12)",
      postText: "#2a1712",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#190f0d",
      inverseText: "#fbeee3",
      ...codeColors
    },
    postBackgrounds: ["#ffb98f", "#ffd389", "#f7a99b", "#f4dcc0", "#eec3a8"]
  },
  arcade: {
    colorScheme: "dark",
    colors: {
      pageBackground: "#130d24",
      pageText: "#f4efff",
      surfaceBackground: "#21183b",
      accent: "#ff7ad9",
      controlBackground: "rgba(255, 255, 255, 0.055)",
      controlHoverBackground: "rgba(255, 255, 255, 0.12)",
      postText: "#160d2b",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#0b0717",
      inverseText: "#f4efff",
      syntaxKeyword: "#ff7ad9",
      syntaxType: "#74f0dc",
      syntaxLiteral: "#ffe75c",
      syntaxComment: "#9a8fb8",
      syntaxMeta: "#a3b1ff"
    },
    postBackgrounds: ["#ff8fdc", "#74f0dc", "#ffe75c", "#a3b1ff", "#b6f774"]
  },
  graphite: {
    colorScheme: "dark",
    colors: {
      pageBackground: "#111213",
      pageText: "#f1f2f3",
      surfaceBackground: "#1b1d1f",
      accent: "#d5d9de",
      controlBackground: "rgba(255, 255, 255, 0.055)",
      controlHoverBackground: "rgba(255, 255, 255, 0.12)",
      postText: "#f1f2f3",
      postSurfaceBackground: "#66717c",
      inverseBackground: "#090a0b",
      inverseText: "#f1f2f3",
      ...codeColors
    },
    postBackgrounds: ["#292c30", "#31343a", "#25292b"]
  },
  linen: {
    colorScheme: "light",
    colors: {
      pageBackground: "#f6f0e4",
      pageText: "#2b2620",
      surfaceBackground: "#fffaf0",
      accent: "#a2431c",
      controlBackground: "rgba(43, 38, 32, 0.05)",
      controlHoverBackground: "rgba(43, 38, 32, 0.11)",
      postText: "#2b2620",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#2b2620",
      inverseText: "#fbf4e8",
      ...codeColors
    },
    postBackgrounds: ["#f1d9a4", "#cfdfc0", "#f0c5b1", "#c8d9e4", "#e3cfdc"]
  },
  seaside: {
    colorScheme: "light",
    colors: {
      pageBackground: "#e8f4f8",
      pageText: "#12303c",
      surfaceBackground: "#ffffff",
      accent: "#0a6780",
      controlBackground: "rgba(18, 48, 60, 0.05)",
      controlHoverBackground: "rgba(18, 48, 60, 0.11)",
      postText: "#12303c",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#12303c",
      inverseText: "#eef8fb",
      ...codeColors
    },
    postBackgrounds: ["#aedcec", "#fbe0a6", "#b9e8d3", "#ffcab8", "#cbd8f8"]
  },
  meadow: {
    colorScheme: "light",
    colors: {
      pageBackground: "#eff5e6",
      pageText: "#20301a",
      surfaceBackground: "#fcfff6",
      accent: "#3a6b1c",
      controlBackground: "rgba(32, 48, 26, 0.05)",
      controlHoverBackground: "rgba(32, 48, 26, 0.11)",
      postText: "#20301a",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#1d2b18",
      inverseText: "#f3f9ea",
      ...codeColors
    },
    postBackgrounds: ["#cde695", "#fae58c", "#b4e2bb", "#f8cba0", "#d3ebdf"]
  },
  blossom: {
    colorScheme: "light",
    colors: {
      pageBackground: "#fdf0f3",
      pageText: "#3b1d2a",
      surfaceBackground: "#fffafb",
      accent: "#ad2159",
      controlBackground: "rgba(59, 29, 42, 0.05)",
      controlHoverBackground: "rgba(59, 29, 42, 0.11)",
      postText: "#3b1d2a",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#341a26",
      inverseText: "#fff1f5",
      ...codeColors
    },
    postBackgrounds: ["#ffc3d4", "#ffdcc2", "#e5d0f6", "#f8d0e4", "#ffd1cf"]
  },
  sherbet: {
    colorScheme: "light",
    colors: {
      pageBackground: "#fff6df",
      pageText: "#33203f",
      surfaceBackground: "#fffdf6",
      accent: "#b81f5c",
      controlBackground: "rgba(51, 32, 63, 0.05)",
      controlHoverBackground: "rgba(51, 32, 63, 0.11)",
      postText: "#22132c",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#2b1a36",
      inverseText: "#fff6df",
      ...codeColors
    },
    postBackgrounds: ["#ff9db0", "#ffc756", "#7ee0c2", "#8fcdf9", "#c9abff"]
  },
  gallery: {
    colorScheme: "light",
    colors: {
      pageBackground: "#ffffff",
      pageText: "#141414",
      surfaceBackground: "#f6f6f5",
      accent: "#141414",
      controlBackground: "rgba(20, 20, 20, 0.05)",
      controlHoverBackground: "rgba(20, 20, 20, 0.11)",
      postText: "#141414",
      postSurfaceBackground: "#ffffff",
      inverseBackground: "#141414",
      inverseText: "#f7f7f7",
      ...codeColors
    },
    postBackgrounds: ["#ececea", "#e3e5e6", "#f1efea"]
  }
};

// Missing config settings use these fallbacks; arrays such as links are replaced.
const defaultConfig = {
  site: {
    title: "Your site name",
    description: "Your home on the internet.",
    url: "https://example.com",
    language: "en-IE"
  },
  profile: {
    name: "Your name here",
    handle: "",
    bio: "A little about you can go here.",
    photoAlt: "Placeholder silhouette for your profile photo",
    location: "Your location",
    links: [
      {
        label: "RSS",
        url: "feeds/rss.xml",
        emoji: "🛰️"
      },
      {
        label: "JSON Feed",
        url: "feeds/feed.json",
        emoji: "🛰️"
      }
    ]
  },
  assets: {
    profilePhoto: "assets/site/profile-placeholder.jpg",
    favicon32: "assets/site/favicons/favicon-32.png",
    favicon16: "assets/site/favicons/favicon-16.png",
    appleTouchIcon: "assets/site/favicons/apple-touch-icon.png",
    shortcutIcon: "assets/site/favicons/favicon.ico"
  },
  features: {
    openmoji: true,
    postEmoji: true,
    postHandle: true,
    filterByEmoji: true,
    postHoverRotation: true,
    postHoverShadow: true,
    hideProfile: false,
    hideNavigation: false
  },
  theme: {
    // Sets every colour. Optional theme.colors, postBackgrounds and colorScheme values replace parts of it.
    palette: "confetti",
    fontFamily: "\"Source Sans 3\", \"Source Sans Pro\", system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif",
    fontStylesheet: "https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700;800;900&display=swap",
    // Scales every text size together. Optional theme.fontSizes values replace individual sizes.
    textScale: 1,
    // Scales every rounded corner together. Optional theme.radii values replace individual corners.
    radiusScale: 1,
    // One size, colour and direction for every shadow. Optional theme.shadows values replace individual shadows.
    shadowScale: 1,
    shadowColor: "rgba(0, 0, 0, 0.28)",
    shadowDirection: 180
  },
  labels: {
    latestPosts: "latest posts",
    backToFeed: "← Back to feed",
    previousPost: "← Previous",
    nextPost: "Next →",
    pinned: "Pinned",
    pagesHeading: "Pages",
    categoriesHeading: "Categories",
    thread: "Thread",
    threadReplies: "Thread replies",
    wrapCode: "Wrap code",
    unwrapCode: "Unwrap code",
    missingPost: "That post seems to have wandered off.",
    missingPage: "That page seems to have wandered off.",
    emptyFilter: "Nothing in the feed matches that icon.",
    loadError: "Posts could not be loaded.",
    pageLoadError: "This page could not be loaded.",
    previousPage: "← Previous",
    nextPage: "Next →",
    moreInside: "More inside",
    pageStatus: "Page {page} of {pages}",
    postRange: "{start}-{end} of {total}",
    postCountOne: "{count} post",
    postCountOther: "{count} posts",
    today: "today",
    daysAgoOne: "{count} day ago",
    daysAgoOther: "{count} days ago",
    pageUpdated: "Updated {date}",
    code: "Code",
    video: "Video",
    videoPreview: "Video preview",
    playVideo: "Play video",
    galleryCount: "+{count}",
    moreImagesOne: "{count} more image",
    moreImagesOther: "{count} more images",
    profileRegion: "Profile",
    postsRegion: "Posts",
    profileDetails: "Profile details",
    feedsNavigation: "Feeds",
    postNavigation: "Post navigation",
    pageNavigation: "Page navigation",
    feedFilter: "Feed filter",
    feedPagination: "Feed pagination",
    openPost: "Open post by {author}",
    openThread: "Open thread by {author}",
    openThreadReply: "Open thread reply by {author}",
    filterPosts: "Filter posts by {icon}",
    clearFilter: "Clear {icon} filter",
    icon: "icon",
    thisIcon: "this icon",
    photoPost: "Photo post",
    videoPost: "Video post",
    postBy: "Post by {author}",
    rssTitle: "{title} RSS",
    jsonFeedTitle: "{title} JSON Feed"
  }
};

// Keep individual posts for detail navigation, and grouped threads for the feed.
let siteConfig = defaultConfig;
let orderedPosts = [];
let postsById = new Map();
let postPositions = new Map();
let threadsById = new Map();
let preparedThreadRoots = new Map();
let preparedPreviews = new Map();
let preparedFeed;
let feedPosts = [];
let sessionColors = {};
let postColorPalette = [];
let codeResizeObserver;
let pages = [];
let categoryIcons = [];
const configPath = document.currentScript?.dataset.configPath || "config.json";
// Shared icons sit beside script.js, even when the page lives in demo/ or a subfolder.
const sharedAssetPath = document.currentScript?.src
  ? new URL("assets/", document.currentScript.src).href
  : "assets/";
// Keep navigation on the current page, including the alternate demo.
const pagePath = window.location.pathname.split("/").pop() || "index.html";

const postsElement = document.querySelector("#posts");
const profileElement = document.querySelector("#profile");
const footerElement = document.querySelector("#site-footer");
const titleElement = document.querySelector("#feed-title");
const searchParams = new URLSearchParams(window.location.search);
const postId = searchParams.get("post");
// Page ids start with a letter, so ?page=about opens a page and ?page=2 is still the feed's second page.
const pageId = !postId && /^[a-z]/i.test(searchParams.get("page") || "") ? searchParams.get("page") : "";
const detailColor = searchParams.get("color");
const iconFilter = searchParams.get("icon") || searchParams.get("emoji");
const filterReturnPage = currentFilterReturnPage();

postsElement.addEventListener("click", handlePostClick);
postsElement.addEventListener("keydown", handlePostKeydown);
window.addEventListener("resize", updateProfileHeadingSize);
// The stylesheet uses the height to let a long profile scroll with the page before it sticks.
if (profileElement && typeof ResizeObserver !== "undefined") {
  new ResizeObserver(() => {
    profileElement.style.setProperty("--profile-height", `${profileElement.offsetHeight}px`);
  }).observe(profileElement);
}

loadSiteData()
  .then(() => {
    renderBrowsing();
    postColorPalette = normalizedPostColorPalette(siteConfig);
    sessionColors = getSessionPostColors();
    render();
  })
  .catch((error) => {
    console.error(error);
    postsElement.innerHTML = noticeTemplate(labelText(pageId ? "pageLoadError" : "loadError"));
  });

// Settings and profile
async function loadSiteData() {
  const pagesData = loadPages();
  // A missing or damaged pages.json hides the list of pages without affecting posts.
  const listedPages = pagesData.catch(() => []);
  const preparedData = pageId ? null : loadPreparedPostData().catch(() => null);
  // Apply the theme before rendering posts or any load error.
  siteConfig = mergeConfig(defaultConfig, await loadJson(configPath));
  siteConfig.theme = resolvePalette(siteConfig.theme);
  applyConfig(siteConfig);
  if (pageId) {
    const icons = loadCategoryIcons();
    pages = await pagesData;
    categoryIcons = await icons;
    return;
  }
  const prepared = await preparedData;
  pages = await listedPages;
  if (prepared) {
    installPreparedPostData(prepared);
    categoryIcons = await loadCategoryIcons(prepared);
    return;
  }

  await loadCanonicalPosts();
  categoryIcons = showsCategories() ? threadIconsByUse() : [];
}

async function loadCanonicalPosts() {
  orderedPosts = orderPosts(await loadJson("posts.json", { required: true }));
  postsById = new Map(orderedPosts.map((post) => [post.id, post]));
  postPositions = new Map(orderedPosts.map((post, index) => [post.id, index]));
  buildThreads();
}

// Hiding post emoji also hides the categories, which are made of them. The navigation switch hides both lists.
function showsCategories() {
  return siteConfig.features.hideNavigation !== true && siteConfig.features.filterByEmoji !== false && siteConfig.features.postEmoji !== false;
}

// The list is an extra way to browse. Leave it out if its data cannot be loaded.
async function loadCategoryIcons(prepared) {
  if (!showsCategories()) {
    return [];
  }
  try {
    const data = prepared ?? await loadPreparedPostData().catch(() => null);
    if (!data) {
      await loadCanonicalPosts();
      return threadIconsByUse();
    }
    // First pages prepared before 1.0 have no icons, but their index does.
    return data.icons ?? iconsByUse((await loadJson("posts-index.json")).groups.map((group) => group.icons));
  } catch {
    return [];
  }
}

function threadIconsByUse() {
  return iconsByUse(feedPosts.map((post) => [...new Set(threadPostsForPost(post).map(postIconKey).filter(Boolean))]));
}

// Most used first, counting a thread once. Ties keep feed order.
function iconsByUse(groups) {
  const counts = new Map();
  for (const icon of groups.flat().filter((value) => value && typeof value === "string")) {
    counts.set(icon, (counts.get(icon) || 0) + 1);
  }
  return [...counts.keys()].sort((left, right) => counts.get(right) - counts.get(left));
}

async function loadJson(path, options = {}) {
  const response = await fetch(path, { cache: options.cache ?? "no-cache" });

  if (!response.ok) {
    if (options.required || response.status !== 404) {
      throw new Error(`Could not load ${path}: ${response.status}`);
    }

    return {};
  }

  return response.json();
}

// Pages are optional. They use the same content blocks as posts and stay out of the feed.
async function loadPages() {
  const value = await loadJson("pages.json");
  return Array.isArray(value) ? value.filter((page) => (
    page && typeof page.id === "string" && page.id
    && typeof page.title === "string" && page.title.trim()
  )) : [];
}

// Prepared files are optional. A missing or unusable file falls back to posts.json.
async function loadPreparedPostData() {
  if (!postId && !iconFilter && currentFeedPage(2) === 1) {
    const first = await loadJson("posts-first-page.json");
    if (first.formatVersion !== 1 || !Array.isArray(first.groups)
        || !Number.isSafeInteger(first.total) || first.total < 0
        || first.groups.length !== Math.min(first.total, POSTS_PER_PAGE)) {
      return null;
    }
    const posts = first.groups.flatMap((group) => {
      if (!Array.isArray(group) || !group.length || !group.every(validPreparedPreview)) {
        throw new Error("Invalid first-page group");
      }
      return group;
    });
    const positions = new Map(posts.map((post) => [post.id, post.position]));
    if (positions.size !== posts.length || new Set(positions.values()).size !== posts.length
        || posts.some((post) => !Number.isSafeInteger(post.position) || post.position < 0)) {
      return null;
    }
    return {
      order: [...posts].sort((left, right) => left.position - right.position),
      positions,
      groups: first.groups.map((group) => ({ ids: group.map((post) => post.id) })),
      bodies: posts,
      icons: Array.isArray(first.icons) && first.icons.every((icon) => typeof icon === "string" && icon)
        ? first.icons : undefined,
      feed: { roots: first.groups.map((group) => group[0].id), total: first.total }
    };
  }

  const index = await loadJson("posts-index.json");
  if (index.formatVersion !== 1 || !Array.isArray(index.order) || !Array.isArray(index.groups)
      || !index.order.every(validPreparedId) || !Array.isArray(index.chunks)
      || !index.chunks.every(validChunkKey)) {
    return null;
  }
  const positions = new Map(index.order.map((id, position) => [id, position]));
  const byId = new Map();
  for (const group of index.groups) {
    if (!group || !Array.isArray(group.ids) || !group.ids.length || !Array.isArray(group.icons)
        || !group.icons.every((icon) => typeof icon === "string")
        || !Number.isSafeInteger(group.preview) || !Number.isSafeInteger(group.detail)
        || !index.chunks[group.preview] || !index.chunks[group.detail]) {
      return null;
    }
    for (const id of group.ids) {
      if (!positions.has(id) || byId.has(id)) {
        return null;
      }
      byId.set(id, group);
    }
  }
  if (byId.size !== index.order.length || positions.size !== byId.size) {
    return null;
  }

  const kind = postId ? "detail" : "preview";
  const visible = iconFilter ? index.groups.filter((group) => group.icons.includes(iconFilter)) : index.groups;
  const page = currentFeedPage(Math.max(1, Math.ceil(visible.length / POSTS_PER_PAGE)));
  const wanted = postId
    ? (byId.has(postId) ? [byId.get(postId)] : [])
    : visible.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  const keys = [...new Set(wanted.map((group) => group[kind]))];
  const chunks = await Promise.all(keys.map(async (key) => {
    const chunk = await loadJson(`posts-data/${index.chunks[key]}.json`, { required: true, cache: "default" });
    if (chunk.formatVersion !== 1 || !Array.isArray(chunk.posts)
        || !chunk.posts.every(kind === "preview" ? validPreparedPreview : validPreparedPost)) {
      throw new Error("Invalid prepared post chunk");
    }
    const posts = new Map(chunk.posts.map((post) => [post.id, post]));
    if (posts.size !== chunk.posts.length) {
      throw new Error("Duplicate prepared post");
    }
    return [key, posts];
  }));
  const postsByChunk = new Map(chunks);
  const bodies = wanted.flatMap((group) => group.ids.map((id) => {
    const post = postsByChunk.get(group[kind]).get(id);
    if (!post) {
      throw new Error("Incomplete prepared post chunk");
    }
    return post;
  }));
  return {
    order: index.order.map((id) => ({ id })),
    positions,
    groups: index.groups,
    bodies,
    icons: iconsByUse(index.groups.map((group) => group.icons)),
    feed: postId ? undefined : { roots: visible.map((group) => group.ids[0]), total: visible.length }
  };
}

function validPreparedId(id) {
  return typeof id === "string" && id.length > 0;
}

function validChunkKey(key) {
  return typeof key === "string" && /^[a-f0-9]{64}$/.test(key);
}

function validPreparedPost(post) {
  return validPostHeader(post) && Array.isArray(post.content) && post.content.length > 0
    && post.content.every(validPreparedContentBlock);
}

function validPostHeader(post) {
  return post && validPreparedId(post.id) && typeof post.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(post.date)
    && (post.emoji === undefined || typeof post.emoji === "string")
    && (post.pinned === undefined || typeof post.pinned === "boolean");
}

function validPreparedPreview(post) {
  return validPostHeader(post)
    && post.preview && typeof post.preview.photo === "boolean" && typeof post.preview.clipped === "boolean"
    && Array.isArray(post.preview.blocks) && post.preview.blocks.every(validPreviewBlock);
}

function validPreviewBlock(block) {
  if (!block || typeof block !== "object") {
    return false;
  }
  if (block.type === "gallery") {
    return Array.isArray(block.images) && Number.isSafeInteger(block.count) && block.count > 1
      && block.images.length === Math.min(block.count, 4)
      && block.images.every((image) => image && typeof image.src === "string" && typeof image.alt === "string");
  }
  return validPreparedContentBlock(block);
}

function validPreparedContentBlock(block) {
  if (!block || !["paragraph", "quote", "image", "video", "link", "code"].includes(block.type)) {
    return false;
  }
  if (block.type === "link" && !block.site && !URL.canParse(block.url)) {
    return false;
  }
  return ["text", "src", "alt", "caption", "poster", "url", "title", "description", "site", "image",
    "code", "language", "label", "typeHint"].every((key) => block[key] === undefined || typeof block[key] === "string");
}

function installPreparedPostData(data) {
  postPositions = data.positions;
  postsById = new Map(data.order.map((post) => [post.id, post]));
  for (const post of data.bodies) {
    postsById.set(post.id, post);
    if (post.preview && !postId) {
      preparedPreviews.set(post.id, post.preview);
    }
  }
  orderedPosts = data.order.map((post) => postsById.get(post.id));
  for (const group of data.groups) {
    const root = group.ids[0];
    for (const id of group.ids) {
      preparedThreadRoots.set(id, root);
    }
    if (postId ? group.ids.includes(postId) : preparedPreviews.has(root)) {
      threadsById.set(root, group.ids.map((id) => postsById.get(id)));
    }
  }
  if (data.feed) {
    preparedFeed = { posts: data.feed.roots.map((id) => postsById.get(id)), total: data.feed.total };
  }
}

// Merge nested settings so changing one colour does not remove the other defaults.
function mergeConfig(base, override) {
  if (!override || typeof override !== "object" || Array.isArray(override)) {
    return base;
  }

  const output = { ...base };

  for (const [key, value] of Object.entries(override)) {
    if (value && typeof value === "object" && !Array.isArray(value) && base[key] && typeof base[key] === "object" && !Array.isArray(base[key])) {
      output[key] = mergeConfig(base[key], value);
      continue;
    }

    output[key] = value;
  }

  return output;
}

// Fill in the chosen palette's colours, keeping any set individually in config.json.
function resolvePalette(theme) {
  const palette = Object.hasOwn(palettes, theme.palette) ? palettes[theme.palette] : palettes[defaultConfig.theme.palette];
  const saved = Object.entries(theme.colors || {})
    .filter(([, value]) => typeof value === "string" && CSS.supports("color", value));
  const postBackgrounds = normalizedPostColorPalette({ theme });
  return {
    ...theme,
    colorScheme: theme.colorScheme || palette.colorScheme,
    colors: { ...palette.colors, ...Object.fromEntries(saved) },
    postBackgrounds: postBackgrounds.length ? postBackgrounds : palette.postBackgrounds
  };
}

function applyConfig(config) {
  document.documentElement.lang = config.site.language || defaultConfig.site.language;
  document.documentElement.style.colorScheme = config.theme.colorScheme;
  document.title = config.site.title || document.title;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", config.theme.colors.pageBackground);
  applyTheme(config.theme);
  applyFeatureStyles(config.features);
  profileElement?.setAttribute("aria-label", labelText("profileRegion"));
  postsElement.setAttribute("aria-label", labelText("postsRegion"));
  renderProfile(config);
  renderFooter(config);
}

// Map the friendly JSON names to the CSS variables used in style.css.
function applyTheme(theme) {
  const root = document.documentElement;
  const colors = theme.colors || {};
  const shadows = theme.shadows || {};
  const radii = theme.radii || {};
  const fontSizes = theme.fontSizes || {};
  const textScale = Number.isFinite(theme.textScale) && theme.textScale > 0 ? theme.textScale : 1;
  const radiusScale = Number.isFinite(theme.radiusScale) && theme.radiusScale >= 0 ? theme.radiusScale : 1;
  const shadowScale = Number.isFinite(theme.shadowScale) && theme.shadowScale >= 0 ? theme.shadowScale : 1;
  const shadowColor = typeof theme.shadowColor === "string" && CSS.supports("color", theme.shadowColor)
    ? theme.shadowColor : defaultConfig.theme.shadowColor;
  const variables = {
    "--text-scale": textScale,
    "--radius-scale": radiusScale,
    "--shadow-scale": shadowScale,
    // At zero, a shadow would still show faintly around curved edges.
    "--shadow-color": shadowScale === 0 ? "transparent" : shadowColor,
    "--shadow-direction": Number.isFinite(theme.shadowDirection) ? theme.shadowDirection : 180,
    "--page-background": colors.pageBackground,
    "--page-text": colors.pageText,
    "--surface-background": colors.surfaceBackground,
    "--accent": colors.accent,
    "--control-background": colors.controlBackground,
    "--control-hover-background": colors.controlHoverBackground,
    "--post-text": colors.postText,
    "--post-surface": colors.postSurfaceBackground,
    "--inverse-background": colors.inverseBackground,
    "--inverse-text": colors.inverseText,
    "--syntax-keyword": colors.syntaxKeyword,
    "--syntax-type": colors.syntaxType,
    "--syntax-literal": colors.syntaxLiteral,
    "--syntax-comment": colors.syntaxComment,
    "--syntax-meta": colors.syntaxMeta,
    "--post-default-background": normalizedPostColorPalette({ theme })[0],
    "--font-family": theme.fontFamily,
    "--font-size-default-text": fontSizes.defaultText,
    "--font-size-default-text-mobile": fontSizes.defaultTextMobile,
    "--font-size-profile-heading": fontSizes.profileHeading,
    "--font-size-profile-heading-mobile": fontSizes.profileHeadingMobile,
    "--font-size-profile-bio": fontSizes.profileBio,
    "--font-size-post-text": fontSizes.postText,
    "--font-size-post-body": fontSizes.postBody,
    "--font-size-supporting-text": fontSizes.supportingText,
    "--font-size-code": fontSizes.code,
    "--font-size-post-emoji": fontSizes.postEmoji,
    "--font-size-post-emoji-mobile": fontSizes.postEmojiMobile
  };

  for (const [name, value] of Object.entries(variables)) {
    if (!name.startsWith("--font-size-")) {
      if (value || value === 0) {
        root.style.setProperty(name, value);
      }
      continue;
    }
    // Sizes left out of config.json, or invalid, use the scaled defaults in style.css.
    root.style.removeProperty(name);
    // Hand-set profile headings keep a fixed cap so they fit the sidebar.
    const size = value && name.startsWith("--font-size-profile-heading") ? `min(${value}, 2.2rem)` : value;
    if (size && CSS.supports("font-size", size)) {
      root.style.setProperty(name, size);
    }
  }

  // Corners and shadows follow the shared settings in style.css unless set individually here.
  const shapes = {
    "--radius": radii.card,
    "--profile-photo-radius": radii.profilePhoto,
    "--emoji-radius": radii.emoji,
    "--media-radius": radii.media,
    "--link-preview-radius": radii.linkPreview,
    "--link-preview-image-radius": radii.linkPreviewImage,
    "--control-radius": radii.control,
    "--surface-shadow": shadows.surface,
    "--post-shadow": shadows.post,
    "--post-hover-shadow-config": shadows.postHover,
    "--content-shadow": shadows.content
  };
  for (const [name, value] of Object.entries(shapes)) {
    root.style.removeProperty(name);
    if (typeof value === "string" && CSS.supports(name.endsWith("radius") ? "border-radius" : "box-shadow", value)) {
      root.style.setProperty(name, value);
    }
  }

  // Detail sizes follow the main sizes in style.css unless overridden here.
  const overrides = fontSizes.overrides || {};
  const textOverrides = {
    "--font-size-navigation-text": overrides.navigationText,
    "--font-size-post-handle": overrides.postHandle,
    "--font-size-profile-links": overrides.profileLinks,
    "--font-size-pagination-text": overrides.paginationText,
    "--font-size-post-date": overrides.postDate,
    "--font-size-link-title": overrides.linkTitle,
    "--font-size-link-description": overrides.linkDescription,
    "--font-size-footer-text": overrides.footerText,
    "--font-size-video-label": overrides.videoLabel,
    "--font-size-media-caption": overrides.mediaCaption,
    "--font-size-pinned-label": overrides.pinnedLabel,
    "--font-size-code-label": overrides.codeLabel,
    "--font-size-feed-label": overrides.feedLabel,
    "--font-size-gallery-count": overrides.galleryCount,
    "--font-size-inline-code": overrides.inlineCode,
    "--font-size-follow-up-text": overrides.followUpText,
    "--font-size-follow-up-body": overrides.followUpBody,
    "--font-size-follow-up-handle": overrides.followUpHandle,
    "--font-size-follow-up-date": overrides.followUpDate,
    "--font-size-follow-up-emoji": overrides.followUpEmoji,
    "--font-size-follow-up-emoji-mobile": overrides.followUpEmojiMobile
  };
  for (const [name, value] of Object.entries(textOverrides)) {
    root.style.removeProperty(name);
    if (typeof value === "string" && CSS.supports("font-size", value)) {
      root.style.setProperty(name, value);
    }
  }
}

function applyFeatureStyles(features) {
  const root = document.documentElement;
  root.style.setProperty("--post-hover-rotation", features.postHoverRotation === false ? "0deg" : "-0.8deg");
  root.style.setProperty("--post-hover-shadow", features.postHoverShadow === false ? "var(--post-shadow)" : "var(--post-hover-shadow-config)");
  root.classList.toggle("profile-hidden", features.hideProfile === true && features.hideNavigation === true);
}

function renderProfile(config) {
  if (!profileElement || config.features.hideProfile === true) {
    return;
  }

  const profile = config.profile;
  const photo = config.assets.profilePhoto
    ? `<img class="profile-photo" alt="${escapeHtml(profile.photoAlt || "")}" src="${escapeHtml(config.assets.profilePhoto)}">`
    : "";
  const identity = profile.handle || profile.name || "";
  const headingClass = /\s/.test(identity) ? "" : ' class="profile-heading-single-line"';
  const heading = identity
    ? `<h1${headingClass}>${escapeHtml(identity)}</h1>`
    : "";
  const bio = profile.bio ? `<p>${inlineMarkdownHtml(profile.bio)}</p>` : "";
  const details = profileDetailsTemplate(profile, config);

  const content = `${heading}${bio}${details}`;
  profileElement.classList.toggle("profile-card-with-photo", Boolean(photo));
  profileElement.innerHTML = `${photo}${content ? `<div class="profile-content">${content}</div>` : ""}`;
  updateProfileHeadingSize();
  // An external font may change the width of the same handle after rendering.
  document.fonts?.ready.then(updateProfileHeadingSize);
}

// Keep a single-word identity intact, reducing its size only when it cannot fit.
function updateProfileHeadingSize() {
  const heading = profileElement?.querySelector(".profile-heading-single-line");
  if (!heading) {
    return;
  }

  heading.style.removeProperty("font-size");
  const availableWidth = heading.clientWidth;
  const textWidth = heading.scrollWidth;
  if (availableWidth > 0 && textWidth > availableWidth) {
    const fontSize = parseFloat(getComputedStyle(heading).fontSize);
    heading.style.fontSize = `${fontSize * availableWidth / textWidth}px`;
  }
}

function profileDetailsTemplate(profile, config) {
  const rows = [];

  if (profile.location) {
    rows.push(`<div class="profile-link-row"><span>${uiEmojiTemplate("📍", "")} ${escapeHtml(profile.location)}</span></div>`);
  }

  const links = Array.isArray(profile.links) ? profile.links : [];
  const linkMarkup = links
    .filter((link) => link && link.url && link.label)
    .filter((link) => !isFeedLink(link, config))
    .map((link) => {
      const icon = link.emoji ? `${uiEmojiTemplate(link.emoji, "")} ` : "";
      return `<a href="${escapeHtml(link.url)}">${icon}${escapeHtml(link.label)}</a>`;
    })
    .join("");

  if (linkMarkup) {
    rows.push(`<div class="profile-link-row">${linkMarkup}</div>`);
  }

  return rows.length
    ? `<div class="profile-links" aria-label="${escapeHtml(labelText("profileDetails"))}">${rows.join("")}</div>`
    : "";
}

// Pages and categories. Smaller screens fold them behind one button, closed at first.
// The open button takes the place of the first section's heading.
function renderBrowsing() {
  const sections = [
    { id: "pages-heading", label: labelText("pagesHeading"), content: pageLinksTemplate() },
    { id: "categories-heading", label: labelText("categoriesHeading"), content: categoriesTemplate() }
  ].filter((section) => section.content);
  const { hideProfile, hideNavigation } = siteConfig.features;
  if (!profileElement || hideNavigation === true || !sections.length) {
    // With no profile either, give the whole page to the posts.
    document.documentElement.classList.toggle("profile-hidden", hideProfile === true);
    return;
  }

  const sectionMarkup = sections.map((section) => `
    <nav class="profile-links" aria-labelledby="${section.id}">
      <p id="${section.id}" class="eyebrow">${escapeHtml(section.label)}</p>
      ${section.content}
    </nav>
  `).join("");
  const toggleLabel = sections.map((section) => section.label).join(" · ");
  profileElement.insertAdjacentHTML("beforeend", `
    <div class="profile-browse">
      <button class="profile-browse-toggle eyebrow" type="button" aria-label="${escapeHtml(toggleLabel)}" aria-expanded="false" aria-controls="profile-browse-sections">${escapeHtml(toggleLabel)}</button>
      <div id="profile-browse-sections" class="profile-browse-sections">${sectionMarkup}</div>
    </div>
  `);

  if (hideProfile === true) {
    profileElement.classList.add("profile-card-navigation");
    profileElement.setAttribute("aria-label", toggleLabel);
  }

  const toggle = profileElement.querySelector(".profile-browse-toggle");
  toggle.addEventListener("click", () => {
    const opens = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(opens));
    toggle.textContent = opens ? sections[0].label : toggleLabel;
  });
}

// Pages choose whether to appear here. Others open from their own address or a link.
function pageLinksTemplate() {
  const links = pages.filter((page) => page.listed === true).map((page) => {
    const icon = typeof page.emoji === "string" && page.emoji ? `${uiEmojiTemplate(page.emoji, "")} ` : "";
    const current = page.id === pageId ? ' aria-current="page"' : "";
    return `<a href="${escapeHtml(pageUrl(page.id))}"${current}>${icon}${escapeHtml(page.title)}</a>`;
  }).join("");
  return links ? `<div class="profile-link-row">${links}</div>` : "";
}

// Each category filters the feed like the emoji on a post. One category would filter nothing.
function categoriesTemplate() {
  if (categoryIcons.length < 2) {
    return "";
  }

  const links = categoryIcons.map((icon) => {
    const filename = useOpenMoji() ? openMojiFilename(icon) : "";
    const artwork = filename
      ? `<img src="${escapeHtml(sharedAssetPath)}openmoji/${filename}.svg" alt="">`
      : `<span aria-hidden="true">${escapeHtml(icon)}</span>`;
    const isCurrent = !postId && !pageId && icon === iconFilter;
    const url = isCurrent ? feedPageUrl(filterReturnPage, { includeFilter: false }) : filterUrl(icon);
    const label = labelText(isCurrent ? "clearFilter" : "filterPosts", {
      icon: emojiLabelForIcon(icon) || labelText("thisIcon")
    });
    return `<a href="${escapeHtml(url)}" aria-label="${escapeHtml(label)}"${isCurrent ? ' aria-current="true"' : ""}>${artwork}</a>`;
  }).join("");
  return `<div class="profile-category-grid">${links}</div>`;
}

// Recognise our feeds by URL, keeping their configured labels and destinations.
function isFeedLink(link, config) {
  try {
    const url = new URL(link.url, document.baseURI);
    const bases = [document.baseURI];
    if (config.site.url) {
      bases.push(`${config.site.url.replace(/\/+$/, "")}/`);
    }
    return bases.some((base) => ["feeds/rss.xml", "feeds/feed.json"].some((path) => {
      const feedUrl = new URL(path, base);
      return url.origin === feedUrl.origin && url.pathname === feedUrl.pathname;
    }));
  } catch {
    return false;
  }
}

function renderFooter(config) {
  if (!footerElement) {
    return;
  }

  const links = Array.isArray(config.profile.links) ? config.profile.links : [];
  const feedLinks = links
    .filter((link) => link && link.url && link.label && isFeedLink(link, config))
    .map((link) => `<a href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`)
    .join("");
  const feeds = feedLinks
    ? `<nav class="footer-feed-links" aria-label="${escapeHtml(labelText("feedsNavigation"))}">${feedLinks}</nav>`
    : "";
  const attribution = config.features.openmoji
    ? `<p class="footer-attribution">Emoji artwork by <a href="https://openmoji.org/">OpenMoji</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>`
    : "";
  footerElement.innerHTML = `${feeds}${attribution}`;
}

// Feed and detail cards share the same content templates.
function render() {
  if (pageId) {
    renderPage(pages.find((page) => page.id === pageId));
  } else if (postId) {
    const post = postsById.get(postId);
    renderSinglePost(post);
  } else {
    renderFeed();
  }

  initialiseCodeWrapping();
}

function renderFeed() {
  const visiblePosts = preparedFeed?.posts ?? filteredPosts();
  const total = preparedFeed?.total ?? visiblePosts.length;
  const pageCount = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
  const currentPage = currentFeedPage(pageCount);
  const pageEnd = currentPage * POSTS_PER_PAGE;
  const pagePosts = visiblePosts.slice((currentPage - 1) * POSTS_PER_PAGE, pageEnd);
  const pinnedPosts = pagePosts.filter(isThreadPinned);
  const regularPosts = pagePosts.filter((post) => !isThreadPinned(post));
  const feedColors = iconFilter ? {} : postColorsForFeed(visiblePosts.slice(0, pageEnd));
  const filterMarkup = iconFilter ? feedFilterTemplate(total) : "";
  const pinnedMarkup = feedUnitTemplates(pinnedPosts, true, feedColors);
  const latestHeading = regularPosts.length
    ? `<div class="feed-heading"><p class="eyebrow">${escapeHtml(labelText("latestPosts"))}</p></div>`
    : "";
  const regularMarkup = feedUnitTemplates(regularPosts, true, feedColors);
  const emptyMarkup = iconFilter && !visiblePosts.length ? noticeTemplate(labelText("emptyFilter")) : "";
  const paginationMarkup = paginationTemplate(currentPage, pageCount, total);

  postsElement.innerHTML = `${filterMarkup}${pinnedMarkup}${latestHeading}${regularMarkup}${emptyMarkup}${paginationMarkup}`;
}

function renderSinglePost(post) {
  if (titleElement) {
    titleElement.textContent = siteConfig.site.title;
  }

  if (!post) {
    postsElement.innerHTML = `
      ${detailNavTemplate()}
      <article class="post" style="background: var(--post-default-background); --tilt: 0deg;">
        ${emojiTemplate({ emoji: "🧐" })}
        <div class="post-content">
          <div class="handle">${escapeHtml(profileHandle())}</div>
          <p class="post-body">${escapeHtml(labelText("missingPost"))}</p>
          <time class="date">${uiEmojiTemplate("🕒", "")} ${escapeHtml(labelText("today"))}</time>
        </div>
      </article>
    `;
    return;
  }

  const rootPost = postsById.get(threadRootId(post)) || post;
  const color = configuredDetailColor() || getPostColor(rootPost, postPosition(rootPost));
  postsElement.innerHTML = `
    ${detailNavTemplate(post)}
    ${threadTemplate(threadPostsForPost(post), false, color, post.id)}
  `;
}

// Pages share the detail card, with a title in place of the handle and no previous or next links.
function renderPage(page) {
  if (!page) {
    postsElement.innerHTML = `${detailNavTemplate()}${noticeTemplate(labelText("missingPage"))}`;
    return;
  }

  document.title = `${page.title} · ${siteConfig.site.title}`;
  postsElement.setAttribute("aria-label", page.title);
  const showEmoji = Boolean(page.emoji) && siteConfig.features.postEmoji !== false;
  const className = ["post post-detail", showEmoji ? "" : "post-no-emoji", detailLayoutClass(page)]
    .filter(Boolean).join(" ");
  const updated = /^\d{4}-\d{2}-\d{2}$/.test(page.date || "")
    ? `<time class="date" datetime="${page.date}">${uiEmojiTemplate("🕒", "")} ${escapeHtml(labelText("pageUpdated", {
      date: formattedDate(new Date(`${page.date}T12:00:00`))
    }))}</time>`
    : "";
  postsElement.innerHTML = `
    ${detailNavTemplate()}
    <article class="${className}" style="background: var(--post-default-background); --tilt: 0deg;">
      ${showEmoji ? emojiTemplate(page) : ""}
      <div class="post-content">
        <div class="post-meta"><h1 class="page-title">${escapeHtml(page.title)}</h1></div>
        ${postBodyTemplate(page, false)}
        ${updated}
      </div>
    </article>
  `;
}

function detailNavTemplate(post) {
  if (!post) {
    return `
      <nav class="detail-nav" aria-label="${escapeHtml(labelText(pageId ? "pageNavigation" : "postNavigation"))}">
        <div class="detail-nav-left">
          <a class="detail-nav-link" href="${detailBackUrl()}">${escapeHtml(labelText("backToFeed"))}</a>
        </div>
      </nav>
    `;
  }

  const index = postPosition(post);
  const previousPost = index > 0 ? orderedPosts[index - 1] : null;
  const nextPost = index < orderedPosts.length - 1 ? orderedPosts[index + 1] : null;
  const previousLink = previousPost
    ? `<a class="detail-nav-link" href="${postUrl(previousPost, postPosition(previousPost))}">${escapeHtml(labelText("previousPost"))}</a>`
    : "";
  const nextLink = nextPost
    ? `<a class="detail-nav-link" href="${postUrl(nextPost, postPosition(nextPost))}">${escapeHtml(labelText("nextPost"))}</a>`
    : "";

  return `
    <nav class="detail-nav" aria-label="${escapeHtml(labelText("postNavigation"))}">
      <div class="detail-nav-left">
        <a class="detail-nav-link" href="${detailBackUrl()}">${escapeHtml(labelText("backToFeed"))}</a>
      </div>
      <div class="detail-nav-right">
        ${previousLink}
        ${nextLink}
      </div>
    </nav>
  `;
}

function feedUnitTemplates(posts, isLink, feedColors) {
  return posts.map((post) => {
    const threadId = threadRootId(post);
    const threadPosts = threadPostsForPost(post);
    if (threadPosts.length > 1) {
      const color = feedColors[threadId] || feedColors[post.id] || getPostColor(post, postPosition(post));
      return threadTemplate(threadPosts, isLink, color);
    }

    return postTemplate(post, postPosition(post), isLink, feedColors[post.id]);
  }).join("");
}

function threadTemplate(posts, isLink, color, selectedPostId = "") {
  if (posts.length <= 1) {
    const post = posts[0];
    return post ? postTemplate(post, postPosition(post), isLink, color, { selectedPostId }) : "";
  }

  const rootPost = posts.find((post) => post.id === threadRootId(posts[0])) || posts[0];
  const childPosts = posts.filter((post) => post.id !== rootPost.id);
  const rootIndex = postPosition(rootPost);
  const background = color || getPostColor(rootPost, rootIndex);
  const childColor = relatedPostColor(background);
  const tilt = ((rootIndex % 5) - 2) * 0.35;
  const showPostEmoji = siteConfig.features.postEmoji !== false;
  const showPostHandle = siteConfig.features.postHandle !== false;
  const className = [
    "post",
    "post-thread-card",
    isLink ? "post-link" : "post-detail",
    showPostEmoji ? "" : "post-no-emoji",
    posts.some((post) => post.pinned) ? "post-pinned" : ""
  ].filter(Boolean).join(" ");
  const postEmoji = showPostEmoji
    ? emojiTemplate(rootPost, isLink && siteConfig.features.filterByEmoji !== false)
    : "";
  const postHandle = showPostHandle
    ? `<div class="handle">${escapeHtml(profileHandle())}</div>`
    : "";
  const parentLinkAttributes = isLink
    ? `data-post-id="${escapeHtml(rootPost.id)}" data-post-color="${escapeHtml(background)}" role="link" tabindex="0" aria-label="${escapeHtml(labelText("openThread", { author: profileHandle() }))}"`
    : selectedPostId === rootPost.id ? 'aria-current="true"' : "";
  const parentClassName = [
    "post-thread-parent-main",
    isLink ? "post-thread-parent-link" : detailLayoutClass(rootPost)
  ].filter(Boolean).join(" ");
  const parentMarkup = `
    <div class="${parentClassName}" ${parentLinkAttributes}>
      ${postEmoji}
      <div class="post-content">
        <div class="post-meta">
          ${postHandle}
          ${pinnedTemplate(rootPost)}
        </div>
        ${postBodyTemplate(rootPost, isLink)}
        <time class="date" datetime="${rootPost.date}">${uiEmojiTemplate("🕒", "")} ${formatPostDate(rootPost.date)}</time>
      </div>
    </div>
  `;
  const childrenMarkup = `
    <div class="post-thread-children" role="group" aria-label="${escapeHtml(labelText("threadReplies"))}">
      ${childPosts.map((post) => postTemplate(post, postPosition(post), isLink, childColor, {
        embeddedChild: true,
        threadColor: background,
        selectedPostId
      })).join("")}
    </div>
  `;

  if (isLink) {
    return `
      <article
        class="${className}"
        data-post-id="${escapeHtml(rootPost.id)}"
        data-post-color="${escapeHtml(background)}"
        style="background: ${background}; --tilt: ${tilt}deg;"
      >${parentMarkup}${childrenMarkup}</article>
    `;
  }

  return `<article class="${className}" style="background: ${background}; --tilt: ${tilt}deg;">${parentMarkup}${childrenMarkup}</article>`;
}

// Expanded detail cards keep the introduction beside the emoji, then span both columns.
function detailLayoutClass(post, isPreview = false) {
  return !isPreview && detailContentBlocks(post).length > 1 ? "post-detail-expanded" : "";
}

function postTemplate(post, index, isLink, colorOverride, options = {}) {
  const background = colorOverride || (!isLink && configuredDetailColor() ? configuredDetailColor() : getPostColor(post, index));
  const tilt = ((index % 5) - 2) * 0.35;
  const showPostEmoji = siteConfig.features.postEmoji !== false;
  const showPostHandle = siteConfig.features.postHandle !== false;
  const className = [
    "post",
    isLink && !options.embeddedChild ? "post-link" : "post-detail",
    showPostEmoji ? "" : "post-no-emoji",
    post.pinned ? "post-pinned" : "",
    options.embeddedChild ? "post-thread-child" : "",
    detailLayoutClass(post, isLink),
    options.embeddedChild && isLink ? "post-thread-child-link" : ""
  ].filter(Boolean).join(" ");
  const postEmoji = showPostEmoji
    ? emojiTemplate(post, isLink && siteConfig.features.filterByEmoji !== false)
    : "";
  const postHandle = showPostHandle
    ? `<div class="handle">${escapeHtml(profileHandle())}</div>`
    : "";
  const contentMarkup = `
    <div class="post-content">
      <div class="post-meta">
        ${postHandle}
        ${pinnedTemplate(post)}
      </div>
      ${postBodyTemplate(post, isLink)}
      <time class="date" datetime="${post.date}">${uiEmojiTemplate("🕒", "")} ${formatPostDate(post.date)}</time>
    </div>
  `;
  const inner = `
    ${postEmoji}
    ${contentMarkup}
  `;

  if (isLink) {
    if (options.embeddedChild) {
      return `
        <article
          class="${className}"
          data-thread-child-post-id="${escapeHtml(post.id)}"
          data-post-color="${escapeHtml(background)}"
          data-thread-color="${escapeHtml(options.threadColor || background)}"
          role="link"
          tabindex="0"
          aria-label="${escapeHtml(labelText("openThreadReply", { author: profileHandle() }))}"
          style="background: ${background}; --tilt: ${tilt}deg;"
        >${inner}</article>
      `;
    }

    return `
      <article
        class="${className}"
        data-post-id="${escapeHtml(post.id)}"
        data-post-color="${escapeHtml(background)}"
        role="link"
        tabindex="0"
        aria-label="${escapeHtml(labelText("openPost", { author: profileHandle() }))}"
        style="background: ${background}; --tilt: ${tilt}deg;"
      >${inner}</article>
    `;
  }

  const currentAttribute = options.selectedPostId === post.id ? ' aria-current="true"' : "";
  return `<article class="${className}"${currentAttribute} style="background: ${background}; --tilt: ${tilt}deg;">${inner}</article>`;
}

function filteredPosts() {
  if (!iconFilter) {
    return feedPosts;
  }

  return feedPosts.filter((post) => threadPostsForPost(post).some((item) => postIconKey(item) === iconFilter));
}

// Group before filtering and pagination so replies stay with their parent.
function buildThreads() {
  threadsById = new Map();

  for (const post of orderedPosts) {
    const rootId = threadRootId(post);
    if (!threadsById.has(rootId)) {
      threadsById.set(rootId, []);
    }
    threadsById.get(rootId).push(post);
  }

  for (const posts of threadsById.values()) {
    posts.sort(threadPostSort);
  }

  feedPosts = [...threadsById.values()].map((posts) => posts[0]);
  feedPosts.sort((left, right) => Number(isThreadPinned(right)) - Number(isThreadPinned(left)));
}

function threadPostsForPost(post) {
  if (!post) {
    return [];
  }

  const rootId = threadRootId(post);
  return threadsById.get(rootId) || [post];
}

function isThreadPinned(post) {
  return threadPostsForPost(post).some((item) => item.pinned);
}

function threadRootId(post) {
  if (!post) {
    return "";
  }
  if (preparedThreadRoots.has(post.id)) {
    return preparedThreadRoots.get(post.id);
  }

  let current = post;
  const seenIds = new Set();

  while (current && parentPostId(current) && postsById.has(parentPostId(current)) && !seenIds.has(current.id)) {
    seenIds.add(current.id);
    current = postsById.get(parentPostId(current));
  }

  // Broken cyclic relationships remain standalone posts.
  return seenIds.has(current?.id) ? post.id : current?.id || post.id;
}

function postPosition(post) {
  return postPositions.get(post?.id) ?? -1;
}

function parentPostId(post) {
  return typeof post?.parentId === "string" ? post.parentId : "";
}

function threadDepth(post) {
  let depth = 0;
  let current = post;
  const seenIds = new Set();

  while (current && parentPostId(current) && postsById.has(parentPostId(current)) && !seenIds.has(current.id)) {
    seenIds.add(current.id);
    current = postsById.get(parentPostId(current));
    depth += 1;
  }

  return depth;
}

function threadPostSort(left, right) {
  const depthDifference = threadDepth(left) - threadDepth(right);

  if (depthDifference !== 0) {
    return depthDifference;
  }

  return postPosition(left) - postPosition(right);
}

function currentFeedPage(pageCount) {
  const page = Number.parseInt(searchParams.get("page") || "1", 10);

  if (!Number.isFinite(page)) {
    return 1;
  }

  return Math.min(Math.max(page, 1), pageCount);
}

function currentFilterReturnPage() {
  const page = Number.parseInt(searchParams.get("fromPage") || "", 10);

  if (!Number.isFinite(page) || page <= 1) {
    return 1;
  }

  return page;
}

function feedFilterTemplate(count) {
  const filterIcon = iconFilter || "";
  const filterLabel = emojiLabelForIcon(filterIcon) || labelText("icon");
  const icon = inlineIconHtml(filterIcon);
  const label = pluralLabel("postCount", count);
  const clearUrl = feedPageUrl(filterReturnPage, { includeFilter: false });

  return `
    <nav class="feed-filter-nav" aria-label="${escapeHtml(labelText("feedFilter"))}">
      <a class="feed-filter-pill" href="${clearUrl}" aria-label="${escapeHtml(labelText("clearFilter", { icon: filterLabel }))}">
        <span>${icon} ${escapeHtml(label)}</span>
        <span aria-hidden="true">x</span>
      </a>
    </nav>
  `;
}

function noticeTemplate(text) {
  return `
    <article class="post post-detail" style="background: var(--post-default-background); --tilt: 0deg;">
      ${emojiTemplate({ emoji: "🧐" })}
      <div class="post-content">
        <div class="handle">${escapeHtml(profileHandle())}</div>
        <p class="post-body">${escapeHtml(text)}</p>
        <time class="date">${uiEmojiTemplate("🕒", "")} ${escapeHtml(labelText("today"))}</time>
      </div>
    </article>
  `;
}

function paginationTemplate(currentPage, pageCount, totalPosts) {
  if (pageCount <= 1) {
    return "";
  }

  const previousLink = currentPage > 1
    ? `<a class="feed-pagination-link" href="${feedPageUrl(currentPage - 1)}">${escapeHtml(labelText("previousPage"))}</a>`
    : `<span class="feed-pagination-link feed-pagination-link-disabled" aria-disabled="true">${escapeHtml(labelText("previousPage"))}</span>`;
  const nextLink = currentPage < pageCount
    ? `<a class="feed-pagination-link" href="${feedPageUrl(currentPage + 1)}">${escapeHtml(labelText("nextPage"))}</a>`
    : `<span class="feed-pagination-link feed-pagination-link-disabled" aria-disabled="true">${escapeHtml(labelText("nextPage"))}</span>`;
  const startPost = ((currentPage - 1) * POSTS_PER_PAGE) + 1;
  const endPost = Math.min(currentPage * POSTS_PER_PAGE, totalPosts);

  return `
    <nav class="feed-pagination" aria-label="${escapeHtml(labelText("feedPagination"))}">
      <div class="feed-pagination-count">
        ${escapeHtml(labelText("postRange", { start: startPost, end: endPost, total: totalPosts }))}
      </div>
      <div class="feed-pagination-links">
        ${previousLink}
        <span class="feed-pagination-page">${escapeHtml(labelText("pageStatus", { page: currentPage, pages: pageCount }))}</span>
        ${nextLink}
      </div>
    </nav>
  `;
}

function pinnedTemplate(post) {
  if (!post.pinned) {
    return "";
  }

  return `<span class="pinned-label">${uiEmojiTemplate("📌", "")} ${escapeHtml(labelText("pinned"))}</span>`;
}

// Content blocks and lightweight post Markdown
const postMarkdownMarker = /^(#{1,6}|[-+*]|[0-9]{1,9}\.)[ \t]+([^ \t\r][^\r]*)$/;
const postMarkdownBlank = /^[ \t]*$/;

function postBodyTemplate(post, isPreview) {
  const preview = isPreview ? preparedPreviews.get(post.id) ?? postPreview(post) : null;
  // Blocks the author chose appear in full, with the same opening and body text sizes as the detail view.
  const isExcerpt = isPreview && preview.custom !== true;
  const contentBlocks = isExcerpt ? preview.blocks
    : isPreview ? splitOpeningBlock(preview.blocks) : detailContentBlocks(post);
  const isLong = !isExcerpt && contentBlocks.filter(isTextBlock).length > 1;
  const bodyClass = isLong ? "post-body post-body-long" : "post-body";
  let clipped = preview?.clipped ?? false;
  let paragraphIndex = -1;
  const contentMarkup = contentBlocks.map((block) => {
    if (isTextBlock(block)) {
      paragraphIndex += 1;
    }
    if (isPreview && block.type === "gallery") {
      return imagePreviewGalleryTemplate(block.images, block.count);
    }
    if (isExcerpt && block.type === "paragraph" && block.text) {
      const [text, continuation] = splitOpeningParagraph(block.text, { isPreview: true });
      if (continuation) {
        clipped = true;
        block = { ...block, text };
      }
    }
    return contentBlockTemplate(block, paragraphIndex, isPreview, preview?.photo, !isExcerpt);
  }).join("");
  const more = clipped ? `<span class="read-more">${escapeHtml(labelText("moreInside"))}</span>` : "";
  return `<div class="${bodyClass}">${contentMarkup}${more}</div>`;
}

function detailContentBlocks(post) {
  return splitOpeningBlock(normalizeContentBlocks(post.content));
}

function splitOpeningBlock(source) {
  const blocks = [...source];
  const openingIndex = blocks.findIndex(isTextBlock);
  const opening = blocks[openingIndex];
  if (opening?.type === "paragraph") {
    const [text, continuation] = splitOpeningParagraph(opening.text);
    if (continuation) {
      blocks.splice(openingIndex, 1, { ...opening, text }, { ...opening, text: continuation });
    }
  }
  return blocks;
}

// Keep leading headings with the introduction, and keep an opening list together in details.
function splitOpeningParagraph(source, { isPreview = false } = {}) {
  const lines = source.split(/\r?\n/);
  let hasProse = false;
  let openingList = "";
  let end = 0;
  for (; end < lines.length; end += 1) {
    const prefix = postMarkdownMarker.exec(lines[end])?.[1];
    const blank = postMarkdownBlank.test(lines[end]);
    const list = prefix && !prefix.startsWith("#") ? (prefix.endsWith(".") ? "ol" : "ul") : "";
    if (openingList && list !== openingList) break;
    if (hasProse && (blank || prefix)) break;
    if (list) {
      if (isPreview) {
        end += 1;
        break;
      }
      openingList = list;
    }
    if (!blank && !prefix) hasProse = true;
  }
  const rest = lines.slice(end);
  const continuation = rest.findIndex((line) => !postMarkdownBlank.test(line));
  return continuation < 0
    ? [source]
    : [lines.slice(0, end).join("\n"), rest.slice(continuation).join("\n")];
}

function postPreview(post) {
  const chosenBlocks = chosenPreviewBlocks(post);
  if (chosenBlocks.length) {
    return customPostPreview(chosenBlocks, normalizeContentBlocks(post.content));
  }

  const contentBlocks = normalizedContentBlocks(post, feedPreviewMode(post), { isPreview: true });
  const previewImages = previewImagesForPost(post);
  const previewImageSources = new Set(previewImages.map((image) => image.src));
  const fullBlocks = normalizeContentBlocks(post.content);
  const gallery = previewImages.length > 1
    ? { type: "gallery", images: previewImages.slice(0, 4), count: previewImages.length }
    : null;
  const blocks = [];
  let includedGallery = false;
  for (const block of contentBlocks) {
    if (block.type !== "image") {
      blocks.push(block);
    } else if (previewImageSources.has(block.src)) {
      if (!gallery) {
        blocks.push(block);
      } else if (!includedGallery) {
        blocks.push(gallery);
        includedGallery = true;
      }
    }
  }
  if (gallery && !includedGallery) {
    blocks.push(gallery);
  } else if (previewImages.length === 1 && !contentBlocks.some((block) => block.type === "image")) {
    blocks.push(previewImages[0]);
  }
  return {
    blocks,
    photo: fullBlocks.length === 1 && ["image", "video"].includes(fullBlocks[0].type),
    clipped: isContentClipped(post)
  };
}

// A post can choose its own feed blocks by marking them with "preview": true.
function chosenPreviewBlocks(post) {
  return Array.isArray(post.content)
    ? normalizeContentBlocks(post.content.filter((block) => block && block.preview === true))
    : [];
}

// Show every chosen block in post order. Neighbouring images without captions share the feed's grid.
// Keep this and postPreview in step with preview_post in update-site.py.
function customPostPreview(chosenBlocks, fullBlocks) {
  const blocks = [];
  let images = [];
  const addImages = () => {
    blocks.push(...(images.length > 1
      ? [{ type: "gallery", images: images.slice(0, 4), count: images.length }]
      : images));
    images = [];
  };
  for (const block of chosenBlocks) {
    if (block.type === "image" && !block.caption) {
      images.push(block);
      continue;
    }
    addImages();
    blocks.push(block);
  }
  addImages();
  return {
    blocks,
    custom: true,
    photo: fullBlocks.length === 1 && ["image", "video"].includes(fullBlocks[0].type),
    clipped: chosenBlocks.length < fullBlocks.length
  };
}

function contentBlockTemplate(block, paragraphIndex, isPreview, isPhotoPost = false, showsCaptions = true) {
  if (block.type === "code") {
    return codeSnippetTemplate(block);
  }

  if (block.type === "image") {
    return mediaCaptionTemplate(block, imageBlockTemplate(block, isPreview), isPreview && isPhotoPost, showsCaptions);
  }

  if (block.type === "video") {
    return mediaCaptionTemplate(block, videoBlockTemplate(block, isPreview), isPreview && isPhotoPost, showsCaptions);
  }

  if (block.type === "link") {
    return `<div class="link-previews">${linkTemplate(block)}</div>`;
  }

  const paragraphClass = [
    "post-paragraph",
    paragraphIndex > 0 ? "post-paragraph-rest" : "",
    block.type === "quote" ? "post-quote" : ""
  ].filter(Boolean).join(" ");
  if (block.type === "paragraph") {
    const markdown = postMarkdownHtml(block.text);
    if (markdown !== null) {
      return `<div class="${paragraphClass} post-markdown">${markdown}</div>`;
    }
  }
  return `<p class="${paragraphClass}">${paragraphTextHtml(block.text || "")}</p>`;
}

// Recognise only unindented heading and list markers. Item and heading text uses
// the same flat inline grammar as ordinary post text.
function postMarkdownHtml(source) {
  const lines = source.split(/\r?\n/);
  const blocks = [];
  let text = [];
  let list = null;
  let hasStructure = false;

  function flush() {
    if (list) {
      const start = list.tag === "ol" && list.start !== 1 ? ` start="${list.start}"` : "";
      blocks.push(`<${list.tag}${start}>${list.items.join("")}</${list.tag}>`);
      list = null;
    }
    if (text.length) {
      while (text.length && postMarkdownBlank.test(text[text.length - 1])) text.pop();
      if (text.length) blocks.push(`<p>${paragraphTextHtml(text.join("\n"))}</p>`);
      text = [];
    }
  }

  for (const line of lines) {
    const match = postMarkdownMarker.exec(line);
    if (!match) {
      if (list) flush();
      if (text.length || !postMarkdownBlank.test(line)) text.push(line);
      continue;
    }

    hasStructure = true;
    const [, prefix, label] = match;
    if (prefix[0] === "#") {
      flush();
      const tag = `h${prefix.length}`;
      blocks.push(`<${tag}>${inlineMarkdownHtml(label)}</${tag}>`);
      continue;
    }

    const tag = prefix.endsWith(".") ? "ol" : "ul";
    if (list?.tag !== tag) {
      flush();
      list = { tag, start: Number.parseInt(prefix, 10), items: [] };
    }
    list.items.push(`<li>${inlineMarkdownHtml(label)}</li>`);
  }
  if (!hasStructure) return null;
  flush();
  return blocks.join("");
}

function paragraphTextHtml(value) {
  return inlineMarkdownHtml(value).replace(/\r?\n/g, "<br>");
}

// Flat inline Markdown: consume complete expressions, then render plain contents.
// Keep the grammar and fixtures in step with update-site.py and client parsers.
function inlineMarkdownHtml(value) {
  const source = String(value || "");
  let html = "";
  let text = "";
  let index = 0;
  const flushText = () => {
    html += inlineEmojiHtml(text);
    text = "";
  };

  while (index < source.length) {
    if (source[index] === "\\" && isEscapableMarkdownCharacter(source[index + 1])) {
      text += source[index + 1];
      index += 2;
      continue;
    }

    const image = source[index] === "!" && source[index + 1] === "[";
    let expression;
    if (image || source[index] === "[") {
      expression = parseMarkdownLink(source, index + (image ? 1 : 0));
    } else if (source[index] === "`" || source[index] === "*") {
      expression = parseMarkdownDelimited(source, index, source[index]);
    }

    if (!expression) {
      text += source[index++];
      continue;
    }
    if (image || expression.type === "text") {
      text += image ? source.slice(index, expression.endIndex) : expression.text;
    } else {
      flushText();
      if (expression.type === "code") {
        html += `<code>${escapeHtml(expression.text)}</code>`;
      } else if (expression.type === "emphasis") {
        html += `<em>${inlineEmojiHtml(expression.text)}</em>`;
      } else if (expression.type === "strong") {
        html += `<strong>${inlineEmojiHtml(expression.text)}</strong>`;
      } else if (expression.type === "strongEmphasis") {
        html += `<strong><em>${inlineEmojiHtml(expression.text)}</em></strong>`;
      } else {
        const target = /^https?:\/\//i.test(expression.href) ? ' target="_blank" rel="noopener noreferrer"' : "";
        html += `<a href="${escapeHtml(expression.href)}"${target}>${inlineEmojiHtml(expression.text)}</a>`;
      }
    }
    index = expression.endIndex;
  }
  flushText();
  return html;
}

function literalMarkdownExpression(source, start, endIndex) {
  return { type: "text", text: source.slice(start, endIndex), endIndex };
}

function markdownDelimiterEnd(source, start, marker) {
  let end = start;
  while (source[end] === marker) end += 1;
  return end;
}

function parseMarkdownDelimited(source, start, marker) {
  const openingEnd = markdownDelimiterEnd(source, start, marker);
  const width = openingEnd - start;
  let index = openingEnd;
  let text = "";
  const type = marker === "`" ? (width === 1 ? "code" : null)
    : ["emphasis", "strong", "strongEmphasis"][width - 1];
  let valid = Boolean(type);
  while (index < source.length && !isMarkdownLineEnd(source[index])) {
    const character = source[index];
    if (marker === "*" && character === "\\" && isEscapableMarkdownCharacter(source[index + 1])) {
      text += source[index + 1];
      index += 2;
    } else if (character === marker) {
      const end = markdownDelimiterEnd(source, index, marker);
      if (end - index === width) {
        valid = valid && text.length > 0 && (marker === "`" || (
          !isMarkdownWhitespace(text[0]) && !isMarkdownWhitespace(text[text.length - 1])
        ));
        return valid
          ? { type, text, endIndex: end }
          : literalMarkdownExpression(source, start, end);
      }
      valid = false;
      text += source.slice(index, end);
      index = end;
    } else if (marker === "*" && (character === "`" || character === "[")) {
      // An inner expression is opaque, including any stars it contains.
      const inner = character === "`"
        ? parseMarkdownDelimited(source, index, "`")
        : parseMarkdownLink(source, index);
      valid = false;
      text += source.slice(index, inner.endIndex);
      index = inner.endIndex;
    } else {
      text += character;
      index += 1;
    }
  }
  return literalMarkdownExpression(source, start, index);
}

function readMarkdownBrackets(source, start, open, close) {
  let index = start + 1;
  let depth = 1;
  let text = "";
  let nested = false;
  while (index < source.length && !isMarkdownLineEnd(source[index])) {
    const character = source[index++];
    if (character === "\\" && isEscapableMarkdownCharacter(source[index])) {
      text += source[index++];
      continue;
    }
    if (character === open) {
      depth += 1;
      nested = true;
    } else if (character === close && --depth === 0) {
      return { text, nested, closed: true, endIndex: index };
    }
    text += character;
  }
  return { text, nested, closed: false, endIndex: index };
}

function parseMarkdownLink(source, start) {
  const label = readMarkdownBrackets(source, start, "[", "]");
  if (!label.closed || source[label.endIndex] !== "(") {
    return literalMarkdownExpression(source, start, label.endIndex);
  }
  const destination = readMarkdownBrackets(source, label.endIndex, "(", ")");
  const href = destination.text.replace(/^[\t-\r ]+|[\t-\r ]+$/g, "");
  if (!destination.closed || label.nested || !label.text.replace(/[\t-\r ]/g, "")
      || /[\t-\r ]/.test(href) || !isSafeMarkdownHref(href)) {
    return literalMarkdownExpression(source, start, destination.endIndex);
  }
  return { type: "link", text: label.text, href, endIndex: destination.endIndex };
}

function isSafeMarkdownHref(value) {
  return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(value || "");
}

function isEscapableMarkdownCharacter(value) {
  return ["*", "`", "[", "]", "(", ")", "\\"].includes(value);
}

function isMarkdownWhitespace(value) {
  return ["\t", "\n", "\v", "\f", "\r", " "].includes(value);
}

function isMarkdownLineEnd(value) {
  return value === "\n" || value === "\r";
}

function codeSnippetTemplate(snippet) {
  const language = snippet.language || "";
  const label = escapeHtml(snippet.label || language || labelText("code"));
  const languageData = language ? ` data-language="${escapeHtml(language)}"` : "";
  const languageClass = language ? ` class="language-${escapeHtml(language)}"` : "";
  const content = codeContentHtml(snippet);

  return `
    <figure class="post-code"${languageData}>
      <figcaption class="post-code-header">
        <span class="post-code-label">${label}</span>
        <button class="post-code-wrap-toggle" type="button" data-code-wrap hidden
          aria-label="${escapeHtml(labelText("wrapCode"))}" aria-pressed="false"
          title="${escapeHtml(labelText("wrapCode"))}">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
            stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 5h18M3 10h14a4 4 0 0 1 0 8h-4m3-3-3 3 3 3M3 15h5M3 20h5" />
          </svg>
        </button>
      </figcaption>
      <pre><code${languageClass}>${content}</code></pre>
    </figure>
  `;
}

// Measure unwrapped code so the toggle remains available while wrapping is on.
function updateCodeWrapControl(snippet) {
  const pre = snippet.querySelector("pre");
  const button = snippet.querySelector("[data-code-wrap]");
  const wasWrapped = snippet.classList.contains("post-code-wrapped");
  snippet.classList.remove("post-code-wrapped");
  const overflows = pre.clientWidth > 0 && pre.scrollWidth > pre.clientWidth + 1;
  const wrapped = wasWrapped && overflows;
  snippet.classList.toggle("post-code-wrapped", wrapped);
  button.hidden = !overflows;
  button.setAttribute("aria-pressed", String(wrapped));
  const wrapLabel = labelText(wrapped ? "unwrapCode" : "wrapCode");
  button.title = wrapLabel;
  button.setAttribute("aria-label", wrapLabel);
}

function initialiseCodeWrapping() {
  codeResizeObserver?.disconnect();
  const snippets = postsElement.querySelectorAll(".post-code");
  snippets.forEach(updateCodeWrapControl);

  if (typeof ResizeObserver === "function") {
    const widths = new WeakMap();
    codeResizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (widths.get(entry.target) !== entry.contentRect.width) {
          widths.set(entry.target, entry.contentRect.width);
          updateCodeWrapControl(entry.target);
        }
      }
    });
    snippets.forEach((snippet) => codeResizeObserver.observe(snippet));
  }

  // Font loading can change line lengths even when the container stays the same size.
  document.fonts?.ready.then(() => {
    postsElement.querySelectorAll(".post-code").forEach(updateCodeWrapControl);
  });
}

// Posting tools prepare tokens; NovaNet only validates and displays them.
function codeContentHtml(snippet) {
  const code = String(snippet.code || "");
  const tokens = snippet.tokens;
  const validTokens = Array.isArray(tokens) && tokens.length > 0 && tokens.every((token) => (
    token && typeof token === "object" && !Array.isArray(token)
    && typeof token.text === "string"
    && (token.type === undefined || CODE_TOKEN_TYPES.includes(token.type))
  ));

  // Ignore stale or malformed highlighting without changing the code itself.
  if (!validTokens || tokens.map((token) => token.text).join("") !== code) {
    return escapeHtml(code);
  }

  return tokens.map((token) => token.type
    ? `<span class="${token.type}">${escapeHtml(token.text)}</span>`
    : escapeHtml(token.text)
  ).join("");
}

// Captions describe the media visibly; alt text remains independent.
function mediaCaptionTemplate(block, mediaMarkup, isOverlay, showsCaptions) {
  if (!block.caption || (!isOverlay && !showsCaptions)) {
    return mediaMarkup;
  }

  const classes = ["post-media", `post-media-${block.type}`, isOverlay ? "post-media-overlay" : ""].filter(Boolean).join(" ");
  return `<figure class="${classes}">${mediaMarkup}<figcaption class="post-media-caption">${escapeHtml(block.caption)}</figcaption></figure>`;
}

function mediaCaption(value) {
  return typeof value === "string" && value.trim() ? value : "";
}

function imageBlockTemplate(image, isPreview) {
  const src = escapeHtml(image.src || "");
  const alt = escapeHtml(image.alt || "");
  const imageMarkup = `<img class="post-content-image" src="${src}" alt="${alt}" loading="lazy">`;

  if (isPreview || !src) {
    return imageMarkup;
  }

  return `<a class="post-content-image-link" href="${src}">${imageMarkup}</a>`;
}

function imagePreviewGalleryTemplate(images, count) {
  const visibleImages = images.slice(0, 4);
  const extraCount = count > 4 ? count - 3 : 0;
  const imageMarkup = visibleImages.map((image, index) => {
    const more = index === 3 && extraCount > 0
      ? `
        <span class="post-image-preview-more" aria-label="${escapeHtml(pluralLabel("moreImages", extraCount))}">
          ${escapeHtml(labelText("galleryCount", { count: extraCount }))}
        </span>
      `
      : "";

    return `
      <span class="post-image-preview-item">
        <img src="${escapeHtml(image.src || "")}" alt="${escapeHtml(image.alt || "")}" loading="lazy">
        ${more}
      </span>
    `;
  }).join("");

  return `<div class="post-image-preview-grid post-image-preview-count-${Math.min(images.length, 4)}">${imageMarkup}</div>`;
}

function videoBlockTemplate(video, isPreview) {
  return `<div class="post-content-video">${videoTemplate(video, isPreview)}</div>`;
}

// Feed previews keep long posts compact; detail views show every content block.
function normalizedContentBlocks(post, previewMode = "full", options = {}) {
  const blocks = normalizeContentBlocks(post.content);

  if (previewMode === "summary" || previewMode === "first-paragraph") {
    return firstParagraphPreviewBlocks(post, blocks, options);
  }

  if (options.isPreview && previewCodePolicy(post) === "none") {
    return blocks.filter((block) => block.type !== "code");
  }

  return blocks;
}

function feedPreviewMode(post) {
  const blocks = normalizeContentBlocks(post.content);
  return feedPreviewModeForContent(blocks);
}

function feedPreviewModeForContent(blocks) {
  const paragraphCount = blocks.filter(isTextBlock).length;
  const nonParagraphBlocks = blocks.filter((block) => !isTextBlock(block));
  const nonParagraphTypes = new Set(nonParagraphBlocks.map((block) => block.type));
  const mediaTypes = new Set(["image", "video"]);
  const hasOnlyOneMediaType = nonParagraphTypes.size === 1
    && mediaTypes.has([...nonParagraphTypes][0]);

  if (blocks.length === 1) {
    return "full";
  }

  if (!nonParagraphBlocks.length) {
    return paragraphCount > 1 ? "first-paragraph" : "full";
  }

  if (paragraphCount === 1 && hasOnlyOneMediaType) {
    return "full";
  }

  if (paragraphCount > 1 && nonParagraphBlocks.length === 1 && hasOnlyOneMediaType) {
    return "first-paragraph";
  }

  if (paragraphCount === 1 && blocks.length === 2 && nonParagraphTypes.size === 1 && nonParagraphTypes.has("code")) {
    return "full";
  }

  if (paragraphCount === 1 && nonParagraphTypes.size === 1 && nonParagraphTypes.has("link")) {
    return "full";
  }

  return "summary";
}

function firstParagraphPreviewBlocks(post, blocks, options = {}) {
  const firstParagraph = blocks.find(isTextBlock);
  const previewBlocks = firstParagraph ? [firstParagraph] : [];
  return withPreviewCodeBlock(post, blocks, previewBlocks, options);
}

function withPreviewCodeBlock(post, blocks, previewBlocks, options = {}) {
  if (!options.isPreview || previewCodePolicy(post) !== "single") {
    return previewBlocks;
  }

  const codeBlocks = blocks.filter((block) => block.type === "code");

  if (codeBlocks.length !== 1 || previewBlocks.includes(codeBlocks[0])) {
    return previewBlocks;
  }

  return [...previewBlocks, codeBlocks[0]];
}

// Copy only fields the renderer understands, with a few defaults for optional data.
function normalizeContentBlocks(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.flatMap((block) => {
    if (!block || typeof block !== "object") {
      return [];
    }

    if (isTextBlock(block)) {
      return [{ type: block.type, text: String(block.text || "") }];
    }

    if (block.type === "code") {
      return [{
        type: "code",
        language: block.language || "",
        label: block.label,
        code: block.code || "",
        tokens: block.tokens
      }];
    }

    if (block.type === "image") {
      return [{
        type: "image",
        src: block.src || "",
        caption: mediaCaption(block.caption),
        alt: block.alt || ""
      }];
    }

    if (block.type === "video") {
      return [{
        type: "video",
        src: block.src || "",
        caption: mediaCaption(block.caption),
        alt: block.alt || "",
        typeHint: block.typeHint || "",
        poster: block.poster || ""
      }];
    }

    if (block.type === "link") {
      return [{
        type: "link",
        url: block.url || "",
        title: block.title,
        description: block.description,
        site: block.site,
        image: block.image
      }];
    }

    return [];
  });
}

function imagesForPost(post) {
  return normalizeContentBlocks(post.content)
    .filter((block) => block.type === "image" && block.src);
}

function previewImagesForPost(post) {
  const images = imagesForPost(post);
  const policy = previewImagePolicy(post);

  if (policy === "none") {
    return [];
  }

  if (policy === "all") {
    return images;
  }

  return images.slice(0, 1);
}

function previewImagePolicy(post) {
  const explicitPolicy = post && typeof post.previewImages === "string"
    ? post.previewImages.toLowerCase()
    : "";

  if (["none", "first", "all"].includes(explicitPolicy)) {
    return explicitPolicy;
  }

  const blocks = normalizeContentBlocks(post?.content);
  const imageCount = blocks.filter((block) => block.type === "image").length;
  const textCount = blocks.filter(isTextBlock).length;
  const hasOnlyTextAndImages = blocks.every((block) => isTextBlock(block) || block.type === "image");

  if (imageCount > 1 && hasOnlyTextAndImages && textCount <= 1) {
    return "all";
  }

  return "first";
}

function previewCodePolicy(post) {
  if (post && post.previewCode === false) {
    return "none";
  }

  const explicitPolicy = post && typeof post.previewCode === "string"
    ? post.previewCode.toLowerCase()
    : "";

  if (["none", "single"].includes(explicitPolicy)) {
    return explicitPolicy;
  }

  return "single";
}

function isTextBlock(block) {
  return block && (block.type === "paragraph" || block.type === "quote");
}

function isContentClipped(post) {
  if (feedPreviewMode(post) !== "full") {
    return true;
  }

  return previewCodePolicy(post) === "none"
    && normalizeContentBlocks(post.content).some((block) => block.type === "code");
}

function videoTemplate(video, isPreview) {
  const poster = video.poster || "";
  const posterAttribute = poster ? ` poster="${escapeHtml(poster)}"` : "";

  if (isPreview) {
    if (!poster) {
      return `<div class="video-placeholder">${escapeHtml(labelText("video"))}</div>`;
    }

    return `
      <span class="video-preview">
        <img src="${escapeHtml(poster)}" alt="${escapeHtml(video.alt || labelText("videoPreview"))}" loading="lazy">
        <span class="play-badge" aria-label="${escapeHtml(labelText("playVideo"))}"></span>
      </span>
    `;
  }

  return `
    <video class="post-video" controls preload="metadata"${posterAttribute}>
      <source src="${escapeHtml(video.src)}" type="${escapeHtml(video.typeHint || video.type || typeForVideo(video.src))}">
    </video>
  `;
}

function linkTemplate(link) {
  const hasImage = Boolean(link.image);
  const className = `link-preview${hasImage ? "" : " link-preview-no-image"}`;
  const image = link.image
    ? `<img class="link-preview-image" src="${escapeHtml(link.image)}" alt="">`
    : "";
  const content = `
    ${image}
    <span class="link-preview-copy">
      <span class="link-preview-site">${escapeHtml(link.site || new URL(link.url).hostname)}</span>
      <span class="link-preview-title">${escapeHtml(link.title || link.url)}</span>
      <span class="link-preview-description">${escapeHtml(link.description || "")}</span>
    </span>
  `;

  return `<a class="${className}" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${content}</a>`;
}

// Emoji artwork is local; switching OpenMoji off uses the browser's own emoji.
function emojiTemplate(post, isFilterable = false) {
  const iconKey = postIconKey(post);
  const filename = useOpenMoji() ? openMojiFilename(iconKey) : "";
  const label = emojiLabelForIcon(iconKey);
  const escapedLabel = escapeHtml(label || "");
  const iconMarkup = filename
    ? `<img src="${escapeHtml(sharedAssetPath)}openmoji/${filename}.svg" alt="">`
    : escapeHtml(iconKey);

  if (isFilterable) {
    return `
      <button
        class="post-emoji emoji-filter-button"
        type="button"
        data-icon-filter="${escapeHtml(iconKey)}"
        aria-label="${escapeHtml(labelText("filterPosts", { icon: label || labelText("thisIcon") }))}"
      >${iconMarkup}</button>
    `;
  }

  return `
    <div class="post-emoji">
      ${filename ? `<img src="${escapeHtml(sharedAssetPath)}openmoji/${filename}.svg" alt="${escapedLabel}">` : escapeHtml(iconKey)}
    </div>
  `;
}

function postIconKey(post) {
  return post.emoji || "";
}

function uiEmojiTemplate(emoji, alt) {
  if (!useOpenMoji()) {
    return `<span class="ui-emoji" aria-hidden="${alt ? "false" : "true"}">${escapeHtml(emoji)}</span>`;
  }

  const filename = openMojiFilename(emoji);
  return `<img class="ui-emoji" src="${escapeHtml(sharedAssetPath)}openmoji/${filename}.svg" alt="${alt}">`;
}

function openMojiFilename(value) {
  if (!value) {
    return "";
  }

  if (/^[0-9A-F]+(?:-[0-9A-F]+)*$/i.test(value)) {
    return value.toUpperCase();
  }

  return isEmojiSegment(String(value)) ? toOpenMojiHexcode(value) : "";
}

function emojiLabelForIcon(value) {
  // A Unicode emoji can label itself; a hex filename cannot.
  return /^[0-9A-F]+(?:-[0-9A-F]+)*$/i.test(value || "") ? "" : String(value || "");
}

function inlineEmojiHtml(value) {
  if (!useOpenMoji()) {
    return escapeHtml(value);
  }

  let emojiRun = "";
  let html = "";

  for (const segment of graphemeSegments(value)) {
    if (!isEmojiSegment(segment)) {
      html += flushInlineEmojiRun(emojiRun);
      emojiRun = "";
      html += escapeHtml(segment);
      continue;
    }

    const filename = openMojiFilename(segment);

    if (!filename) {
      html += flushInlineEmojiRun(emojiRun);
      emojiRun = "";
      html += escapeHtml(segment);
      continue;
    }

    const alt = escapeHtml(segment);
    emojiRun += `<img class="inline-emoji" src="${escapeHtml(sharedAssetPath)}openmoji/${filename}.svg" alt="${alt}">`;
  }

  return html + flushInlineEmojiRun(emojiRun);
}

function flushInlineEmojiRun(value) {
  return value ? `<span class="inline-emoji-run">${value}</span>` : "";
}

function inlineIconHtml(value) {
  if (!useOpenMoji()) {
    return inlineEmojiHtml(value);
  }

  const filename = openMojiFilename(value);

  if (filename) {
    return `<img class="inline-emoji" src="${escapeHtml(sharedAssetPath)}openmoji/${filename}.svg" alt="${escapeHtml(value)}">`;
  }

  return inlineEmojiHtml(value);
}

function graphemeSegments(value) {
  // Keep joined emoji and skin tones together when the browser supports it.
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return [...segmenter.segment(String(value))].map((item) => item.segment);
  }

  return [...String(value)];
}

function isEmojiSegment(segment) {
  return (
    /\p{Extended_Pictographic}/u.test(segment) ||
    /\p{Regional_Indicator}{2}/u.test(segment) ||
    /^[0-9#*]\uFE0F?\u20E3$/u.test(segment)
  );
}

function toOpenMojiHexcode(emoji) {
  return [...emoji]
    .map((character) => character.codePointAt(0).toString(16).toUpperCase())
    .filter((codepoint) => codepoint !== "FE0F")
    .join("-");
}

// Dates, labels, and session colours
function formatPostDate(dateString) {
  const today = startOfDay(new Date());
  const postDate = startOfDay(new Date(`${dateString}T12:00:00`));
  const diffDays = Math.round((today - postDate) / 86400000);

  if (diffDays === 0) {
    return labelText("today");
  }

  if (diffDays < 0) {
    return formattedDate(postDate);
  }

  if (diffDays < 7) {
    return pluralLabel("daysAgo", diffDays);
  }

  return formattedDate(postDate);
}

function formattedDate(date) {
  return date.toLocaleDateString(siteConfig.site.language || defaultConfig.site.language, {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function profileHandle() {
  return siteConfig.profile.handle || siteConfig.profile.name || "";
}

// Substitute plain values once, then escape at the HTML/attribute insertion point.
function labelText(key, values = {}) {
  const configured = siteConfig.labels?.[key];
  const template = typeof configured === "string" && configured
    ? configured : defaultConfig.labels[key] || "";
  return template.replace(/\{([A-Za-z][A-Za-z0-9]*)\}/g, (placeholder, name) => (
    Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : placeholder
  ));
}

function pluralLabel(key, count) {
  let category;
  try {
    category = new Intl.PluralRules(siteConfig.site.language || defaultConfig.site.language).select(count);
  } catch {
    category = count === 1 ? "one" : "other";
  }
  const categoryKey = `${key}${category[0].toUpperCase()}${category.slice(1)}`;
  const configured = siteConfig.labels?.[categoryKey];
  const available = (typeof configured === "string" && configured) || defaultConfig.labels[categoryKey];
  return labelText(available ? categoryKey : `${key}Other`, { count });
}

function useOpenMoji() {
  return siteConfig.features?.openmoji !== false;
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function orderPosts(items) {
  // The file supplies the order. Only pinned posts move to the front.
  return [...items].sort((left, right) => Number(Boolean(right.pinned)) - Number(Boolean(left.pinned)));
}

function getSessionPostColors() {
  // Remember colours while browsing so a post keeps its colour in detail views.
  if (postColorPalette.length < 2) {
    return {};
  }

  const stored = readSessionJson("post-colors");
  const storageKey = JSON.stringify(postColorPalette);
  const matchesPalette = stored?.key === storageKey && Array.isArray(stored?.palette)
    && JSON.stringify([...stored.palette].sort()) === JSON.stringify([...postColorPalette].sort());
  const palette = matchesPalette ? stored.palette : shuffle([...postColorPalette]);
  const colors = matchesPalette && stored?.colors && typeof stored.colors === "object" ? stored.colors : {};

  for (const post of orderedPosts) {
    const index = postPosition(post);
    if (!postColorPalette.includes(colors[post.id])) {
      colors[post.id] = palette[index % palette.length];
    }
  }

  writeSessionJson("post-colors", { key: storageKey, palette, colors });
  return colors;
}

function getPostColor(post, index) {
  if (post && postsById.has(threadRootId(post))) {
    post = postsById.get(threadRootId(post));
    index = postPosition(post);
  }

  if (!postColorPalette.length) {
    return normalizedPostColorPalette(siteConfig)[0];
  }

  if (postColorPalette.length === 1) {
    return postColorPalette[0];
  }

  if (!post) {
    return postColorPalette[(index >= 0 ? index : 0) % postColorPalette.length];
  }

  return sessionColors[post.id] || postColorPalette[(index >= 0 ? index : 0) % postColorPalette.length];
}

function postColorsForFeed(feedPosts) {
  const colors = {};
  let previousColor = "";

  for (const post of feedPosts) {
    const index = postPosition(post);
    const baseColor = getPostColor(post, index);
    const color = baseColor === previousColor
      ? nextPostColor(baseColor, index)
      : baseColor;

    colors[post.id] = color;
    previousColor = color;
  }

  return colors;
}

function relatedPostColor(color) {
  // Mixing CSS colours preserves named, RGB/HSL, alpha and custom-property palettes.
  return `color-mix(in srgb, ${color} 86%, var(--post-surface) 14%)`;
}

function configuredDetailColor() {
  return postColorPalette.includes(detailColor) ? detailColor : "";
}

function nextPostColor(currentColor, index) {
  if (postColorPalette.length < 2) {
    return currentColor;
  }

  const startIndex = Math.max(index, 0) + 1;

  for (let offset = 0; offset < postColorPalette.length; offset += 1) {
    const color = postColorPalette[(startIndex + offset) % postColorPalette.length];

    if (color !== currentColor) {
      return color;
    }
  }

  return currentColor;
}

function normalizedPostColorPalette(config) {
  return Array.isArray(config.theme?.postBackgrounds)
    ? config.theme.postBackgrounds.filter((color) => typeof color === "string" && color.trim()).map((color) => color.trim())
    : [];
}

function shuffle(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }

  return items;
}

function typeForVideo(src) {
  if (src.toLowerCase().endsWith(".webm")) {
    return "video/webm";
  }

  if (src.toLowerCase().endsWith(".mov")) {
    return "video/quicktime";
  }

  return "video/mp4";
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Card navigation leaves buttons, links, and media controls to handle themselves.
function handlePostClick(event) {
  const wrapButton = event.target.closest("[data-code-wrap]");

  if (wrapButton) {
    event.preventDefault();
    const snippet = wrapButton.closest(".post-code");
    snippet.classList.toggle("post-code-wrapped");
    updateCodeWrapControl(snippet);
    return;
  }

  const filterButton = event.target.closest("[data-icon-filter]");

  if (filterButton && siteConfig.features.filterByEmoji !== false) {
    event.preventDefault();
    event.stopPropagation();
    filterFeedByIcon(filterButton.dataset.iconFilter);
    return;
  }

  const postLink = postLinkFromTarget(event.target);
  if (postLink) {
    openPostLink(postLink);
  }
}

function handlePostKeydown(event) {
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }

  const postLink = postLinkFromTarget(event.target);
  if (!postLink) {
    return;
  }

  event.preventDefault();
  openPostLink(postLink);
}

function postLinkFromTarget(target) {
  if (target.closest("a, button, input, select, textarea, video, audio")) {
    return null;
  }

  // closest() picks the reply before the surrounding thread card.
  return target.closest("[data-thread-child-post-id], [data-post-id]");
}

function openPostLink(postLink) {
  if (postLink.dataset.threadChildPostId !== undefined) {
    openPost(postLink.dataset.threadChildPostId, postLink.dataset.threadColor);
  } else {
    openPost(postLink.dataset.postId, postLink.dataset.postColor);
  }
}

function openPost(postId, colorOverride) {
  if (!postId) {
    return;
  }

  const post = postsById.get(postId);
  const index = postPosition(post);

  window.location.href = postUrl(post || { id: postId }, index, colorOverride);
}

function filterFeedByIcon(icon) {
  if (icon) {
    window.location.href = filterUrl(icon);
  }
}

function filterUrl(icon) {
  const params = new URLSearchParams({ icon });
  // While a filter is active, page counts its results, not the full feed.
  const page = iconFilter ? filterReturnPage : Number.parseInt(searchParams.get("page") || "1", 10);

  if (Number.isFinite(page) && page > 1) {
    params.set("fromPage", String(page));
  }

  return `${pagePath}?${params.toString()}`;
}

function feedPageUrl(page, options = {}) {
  const includeFilter = options.includeFilter !== false;
  const params = new URLSearchParams();

  if (includeFilter && iconFilter) {
    params.set("icon", iconFilter);
  }

  if (includeFilter && filterReturnPage > 1) {
    params.set("fromPage", String(filterReturnPage));
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `${pagePath}?${query}` : pagePath;
}

function pageUrl(id) {
  return `${pagePath}?${new URLSearchParams({ page: id })}`;
}

function detailBackUrl() {
  const page = Number.parseInt(searchParams.get("page") || "1", 10);
  return feedPageUrl(Number.isFinite(page) ? page : 1);
}

function postUrl(post, index, colorOverride) {
  const params = new URLSearchParams({ post: post.id });
  const currentPost = postsById.get(postId);
  const sameThread = currentPost && threadRootId(currentPost) === threadRootId(post);
  const color = colorOverride || (sameThread && configuredDetailColor()) || getPostColor(post, index);
  const page = Number.parseInt(searchParams.get("page") || "1", 10);

  if (color) {
    params.set("color", color);
  }

  if (iconFilter) {
    params.set("icon", iconFilter);
  }

  if (filterReturnPage > 1) {
    params.set("fromPage", String(filterReturnPage));
  }

  if (Number.isFinite(page) && page > 1) {
    params.set("page", String(page));
  }

  return `${pagePath}?${params.toString()}`;
}

function readSessionJson(key) {
  try {
    return JSON.parse(window.sessionStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function writeSessionJson(key, value) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage failures and fall back to in-memory behavior.
  }
}
