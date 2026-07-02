const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-Bwke5rlE.js","assets/mui-vUhC9WLV.js","assets/jspdf.es.min-Bealtq6j.js","assets/utils-DFTQHQMv.js"])))=>i.map(i=>d[i]);
import { a as reactDomExports, r as reactExports, R as React, u as useTheme, b as useMediaQuery, j as jsxRuntimeExports, A as AppBar, C as Container, T as Toolbar, B as Box, c as Button, I as IconButton, d as Card, e as CardContent, f as Typography, G as Grid, S as Skeleton, g as TextField, h as Chip, i as CardActions, M as Menu, k as MenuItem, D as Dialog, l as DialogTitle, m as DialogContent, n as DialogActions, o as CircularProgress, p as Alert, P as Paper, L as LinearProgress, q as Tabs, s as Tab, t as Stepper, w as Step, x as StepLabel, y as createTheme, z as ThemeProvider, E as CssBaseline } from "./mui-vUhC9WLV.js";
import { m as motion, u as ue, R as Reorder, A as AnimatePresence, $ as $e } from "./utils-DFTQHQMv.js";
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
var client = {};
var m = reactDomExports;
{
  client.createRoot = m.createRoot;
  client.hydrateRoot = m.hydrateRoot;
}
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, children, ...rest }, ref) => reactExports.createElement(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: `lucide lucide-${toKebabCase(iconName)}`,
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
        ...(Array.isArray(children) ? children : [children]) || []
      ]
    )
  );
  Component.displayName = `${iconName}`;
  return Component;
};
const Camera = createLucideIcon("Camera", [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
]);
const CheckCircle2 = createLucideIcon("CheckCircle2", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const Copy = createLucideIcon("Copy", [
  [
    "rect",
    {
      width: "14",
      height: "14",
      x: "8",
      y: "8",
      rx: "2",
      ry: "2",
      key: "17jyea"
    }
  ],
  [
    "path",
    {
      d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
      key: "zix9uf"
    }
  ]
]);
const Download = createLucideIcon("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
const Eye = createLucideIcon("Eye", [
  [
    "path",
    { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z", key: "rwhkz3" }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
const FileText = createLucideIcon("FileText", [
  [
    "path",
    {
      d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",
      key: "1nnpy2"
    }
  ],
  ["polyline", { points: "14 2 14 8 20 8", key: "1ew0cm" }],
  ["line", { x1: "16", x2: "8", y1: "13", y2: "13", key: "14keom" }],
  ["line", { x1: "16", x2: "8", y1: "17", y2: "17", key: "17nazh" }],
  ["line", { x1: "10", x2: "8", y1: "9", y2: "9", key: "1a5vjj" }]
]);
const GripVertical = createLucideIcon("GripVertical", [
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
  ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
  ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
]);
const Heart = createLucideIcon("Heart", [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
]);
const Moon = createLucideIcon("Moon", [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
]);
const MoreVertical = createLucideIcon("MoreVertical", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
  ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
]);
const Plus = createLucideIcon("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const Search = createLucideIcon("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
const Share2 = createLucideIcon("Share2", [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  [
    "line",
    { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }
  ],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
]);
const Sun = createLucideIcon("Sun", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
]);
const Trash2 = createLucideIcon("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const Upload = createLucideIcon("Upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);
const ThemeContext = React.createContext({
  mode: "light",
  toggleTheme: () => {
  }
});
function Navbar({ onNavigate }) {
  const { mode, toggleTheme } = reactExports.useContext(ThemeContext);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navItems = [
    { label: "Dashboard", id: "dashboard" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    AppBar,
    {
      position: "sticky",
      elevation: 0,
      sx: {
        backgroundColor: mode === "light" ? "rgba(255, 255, 255, 0.9)" : "rgba(30, 41, 59, 0.9)",
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${mode === "light" ? "#e5e7eb" : "#334155"}`
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { maxWidth: "lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Toolbar, { disableGutters: true, sx: { gap: 2 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -20 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.3 },
            style: { display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" },
            onClick: () => onNavigate("dashboard"),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Box,
                {
                  sx: {
                    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                    borderRadius: "0.5rem",
                    padding: "0.5rem",
                    display: "flex",
                    alignItems: "center"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 24, color: "white" })
                }
              ),
              !isMobile && /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Box,
                {
                  sx: {
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                  },
                  children: "DocScribe"
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { sx: { flex: 1, display: "flex", gap: 1, ml: 4 }, children: navItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { whileHover: { y: -2 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            color: "inherit",
            onClick: () => onNavigate(item.id),
            sx: {
              textTransform: "none",
              fontSize: "0.95rem",
              fontWeight: 500,
              color: mode === "light" ? "#1f2937" : "#f1f5f9",
              "&:hover": {
                backgroundColor: mode === "light" ? "#f3f4f6" : "#1e293b"
              }
            },
            children: item.label
          }
        ) }, item.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", alignItems: "center", gap: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { whileHover: { scale: 1.1 }, whileTap: { scale: 0.95 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            IconButton,
            {
              onClick: toggleTheme,
              size: "small",
              sx: {
                color: mode === "light" ? "#1f2937" : "#f1f5f9",
                "&:hover": {
                  backgroundColor: mode === "light" ? "#f3f4f6" : "#1e293b"
                }
              },
              children: mode === "light" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { size: 20 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { size: 20 })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "contained",
              startIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 18 }),
              onClick: () => onNavigate("editor"),
              sx: {
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                textTransform: "none",
                fontSize: "0.95rem",
                fontWeight: 500,
                px: isMobile ? 1.5 : 2.5,
                borderRadius: "0.5rem"
              },
              children: !isMobile && "New Document"
            }
          ) })
        ] })
      ] }) })
    }
  );
}
const scriptRel = "modulepreload";
const assetsURL = function(dep) {
  return "/" + dep;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = (cspNonceMeta == null ? void 0 : cspNonceMeta.nonce) || (cspNonceMeta == null ? void 0 : cspNonceMeta.getAttribute("nonce"));
    promise = Promise.allSettled(
      deps.map((dep) => {
        dep = assetsURL(dep);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e = new Event("vite:preloadError", {
      cancelable: true
    });
    e.payload = err;
    window.dispatchEvent(e);
    if (!e.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
const supabaseClient = null;
async function savePDFMetadata(data) {
  throw new Error("Supabase not configured");
}
async function getPDFList(filters = {}) {
  throw new Error("Supabase not configured");
}
async function updatePDFMetadata(id, updates) {
  throw new Error("Supabase not configured");
}
async function deletePDF(id) {
  throw new Error("Supabase not configured");
}
async function searchPDFs(query) {
  throw new Error("Supabase not configured");
}
async function uploadFile(file, path) {
  throw new Error("Supabase not configured");
}
async function deleteFile(path) {
  throw new Error("Supabase not configured");
}
function getFileUrl(path) {
  return null;
}
async function duplicatePDF(sourceId) {
  throw new Error("Supabase not configured");
}
async function batchDelete(ids) {
  throw new Error("Supabase not configured");
}
const supabase = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  batchDelete,
  deleteFile,
  deletePDF,
  duplicatePDF,
  getFileUrl,
  getPDFList,
  savePDFMetadata,
  searchPDFs,
  supabaseClient,
  updatePDFMetadata,
  uploadFile
}, Symbol.toStringTag, { value: "Module" }));
function useSupabaseDB() {
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const save = reactExports.useCallback(async (data) => {
    setLoading(true);
    setError(null);
    try {
      const result = await savePDFMetadata(data);
      setLoading(false);
      return result;
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "Failed to save PDF";
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);
  const getList = reactExports.useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getPDFList(filters);
      setLoading(false);
      return result;
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "Failed to fetch PDFs";
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);
  const update = reactExports.useCallback(async (id, data) => {
    setLoading(true);
    setError(null);
    try {
      const result = await updatePDFMetadata(id, data);
      setLoading(false);
      return result;
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "Failed to update PDF";
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);
  const remove = reactExports.useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await deletePDF(id);
      setLoading(false);
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "Failed to delete PDF";
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);
  const search = reactExports.useCallback(async (query) => {
    setLoading(true);
    setError(null);
    try {
      const result = await searchPDFs(query);
      setLoading(false);
      return result;
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "Search failed";
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);
  const uploadToStorage = reactExports.useCallback(async (file, path) => {
    setError(null);
    try {
      const result = await uploadFile(file, path);
      return result;
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "Upload failed";
      setError(errorMessage);
      throw err;
    }
  }, []);
  const removeFromStorage = reactExports.useCallback(async (path) => {
    setError(null);
    try {
      await deleteFile(path);
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "Delete failed";
      setError(errorMessage);
      throw err;
    }
  }, []);
  const reset = reactExports.useCallback(() => {
    setLoading(false);
    setError(null);
  }, []);
  return {
    save,
    getList,
    update,
    remove,
    search,
    uploadToStorage,
    removeFromStorage,
    loading,
    error,
    reset
  };
}
function EmptyState({ onCreateNew }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { sx: { textAlign: "center", py: 6 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 64, style: { margin: "0 auto 24px", opacity: 0.3 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h5", sx: { mb: 1 }, children: "No documents yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", color: "textSecondary", sx: { mb: 3 }, children: "Create your first OCR document by uploading images and extracting text" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "contained",
            startIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 18 }),
            onClick: onCreateNew,
            children: "Create Document"
          }
        )
      ] }) })
    }
  );
}
function LoadingSkeleton({ count = 6 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Grid, { container: true, spacing: 3, children: Array.from({ length: count }).map((_, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(Grid, { item: true, xs: 12, sm: 6, md: 4, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, delay: idx * 0.05 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { sx: { height: "100%" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { variant: "text", height: 24, sx: { mb: 1 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { variant: "text", height: 16, width: "60%", sx: { mb: 2 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", gap: 1, mb: 2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { variant: "circular", width: 24, height: 24 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { variant: "circular", width: 24, height: 24 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { variant: "circular", width: 24, height: 24 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { variant: "text", height: 16, width: "40%" })
      ] }) })
    }
  ) }, idx)) });
}
function Dashboard({ onNavigate }) {
  const [pdfs, setPdfs] = reactExports.useState([]);
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [sortBy, setSortBy] = reactExports.useState("created_at");
  const [anchorEl, setAnchorEl] = reactExports.useState(null);
  const [selectedPDF, setSelectedPDF] = reactExports.useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = reactExports.useState(false);
  const [deletingId, setDeletingId] = reactExports.useState(null);
  const db = useSupabaseDB();
  reactExports.useEffect(() => {
    loadPDFs();
  }, [sortBy]);
  const loadPDFs = async () => {
    try {
      const result = await db.getList({ sortBy, order: "desc", limit: 50 });
      setPdfs(result || []);
    } catch (error) {
      ue.error("Failed to load documents");
    }
  };
  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      try {
        const results = await db.search(query);
        setPdfs(results);
      } catch (error) {
        ue.error("Search failed");
      }
    } else {
      loadPDFs();
    }
  };
  const handleMenuClick = (e, pdf) => {
    setAnchorEl(e.currentTarget);
    setSelectedPDF(pdf);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const handleFavorite = async () => {
    if (!selectedPDF) return;
    try {
      await db.update(selectedPDF.id, {
        is_favorite: !selectedPDF.is_favorite
      });
      setPdfs(pdfs.map(
        (p) => p.id === selectedPDF.id ? { ...p, is_favorite: !p.is_favorite } : p
      ));
      ue.success(selectedPDF.is_favorite ? "Removed from favorites" : "Added to favorites");
      handleMenuClose();
    } catch (error) {
      ue.error("Failed to update favorite");
    }
  };
  const handleDownload = async () => {
    if (!(selectedPDF == null ? void 0 : selectedPDF.pdf_url)) {
      ue.error("PDF not available");
      return;
    }
    try {
      const response = await fetch(selectedPDF.pdf_url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${selectedPDF.title}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      ue.success("Downloaded successfully");
      handleMenuClose();
    } catch (error) {
      ue.error("Download failed");
    }
  };
  const handleShare = async () => {
    if (!(selectedPDF == null ? void 0 : selectedPDF.pdf_url)) {
      ue.error("PDF not available");
      return;
    }
    try {
      if (navigator.share) {
        const response = await fetch(selectedPDF.pdf_url);
        const blob = await response.blob();
        const file = new File([blob], `${selectedPDF.title}.pdf`, { type: "application/pdf" });
        await navigator.share({
          files: [file],
          title: selectedPDF.title,
          text: "Check out my OCR PDF document"
        });
        ue.success("Shared successfully");
      } else {
        await navigator.clipboard.writeText(selectedPDF.pdf_url);
        ue.success("Link copied to clipboard");
      }
      handleMenuClose();
    } catch (error) {
      if (error.name !== "AbortError") {
        ue.error("Share failed");
      }
    }
  };
  const handleDuplicate = async () => {
    if (!selectedPDF) return;
    try {
      const { duplicatePDF: duplicatePDF2 } = await __vitePreload(async () => {
        const { duplicatePDF: duplicatePDF3 } = await Promise.resolve().then(() => supabase);
        return { duplicatePDF: duplicatePDF3 };
      }, true ? void 0 : void 0);
      const duplicated = await duplicatePDF2(selectedPDF.id);
      setPdfs([duplicated, ...pdfs]);
      ue.success("Document duplicated");
      handleMenuClose();
    } catch (error) {
      ue.error("Failed to duplicate");
    }
  };
  const handleDelete = () => {
    setDeleteDialogOpen(true);
  };
  const confirmDelete = async () => {
    if (!selectedPDF) return;
    try {
      setDeletingId(selectedPDF.id);
      await db.remove(selectedPDF.id);
      setPdfs(pdfs.filter((p) => p.id !== selectedPDF.id));
      ue.success("Document deleted");
      setDeleteDialogOpen(false);
      handleMenuClose();
    } catch (error) {
      ue.error("Failed to delete");
    } finally {
      setDeletingId(null);
    }
  };
  const handleRename = () => {
    ue.info("Rename feature coming soon");
    handleMenuClose();
  };
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { maxWidth: "lg", sx: { py: 4 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { mb: 4 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h1", sx: { mb: 2 }, children: "Documents" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body1", color: "textSecondary", children: "Manage and organize your OCR-processed documents" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, delay: 0.1 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { mb: 4, display: "flex", gap: 2, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextField,
            {
              placeholder: "Search documents...",
              startAdornment: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 18, style: { marginRight: 8 } }),
              value: searchQuery,
              onChange: (e) => handleSearch(e.target.value),
              sx: {
                flex: 1,
                minWidth: 250,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "0.5rem"
                }
              },
              size: "small"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", gap: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: sortBy === "created_at" ? "contained" : "outlined",
                onClick: () => setSortBy("created_at"),
                size: "small",
                children: "Recent"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: sortBy === "title" ? "contained" : "outlined",
                onClick: () => setSortBy("title"),
                size: "small",
                children: "Name"
              }
            )
          ] })
        ] })
      }
    ),
    db.loading && !pdfs.length ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { count: 6 }) : pdfs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Grid, { container: true, spacing: 3, children: pdfs.map((pdf, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(Grid, { item: true, xs: 12, sm: 6, md: 4, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, delay: index * 0.05 },
        whileHover: { y: -5 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            sx: {
              height: "100%",
              display: "flex",
              flexDirection: "column",
              transition: "all 0.3s ease",
              cursor: "pointer",
              "&:hover": {
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }
            },
            onClick: () => onNavigate("editor", pdf),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { sx: { flex: 1 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", justifyContent: "space-between", alignItems: "start" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h6", sx: { flex: 1, wordBreak: "break-word" }, children: pdf.title }),
                  pdf.is_favorite && /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 20, fill: "currentColor", color: "#8b5cf6" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", color: "textSecondary", sx: { mt: 1 }, children: formatDate(pdf.created_at) }),
                pdf.tags && pdf.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { sx: { mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }, children: pdf.tags.slice(0, 3).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip, { label: tag, size: "small" }, tag)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Typography, { variant: "body2", color: "textSecondary", sx: { mt: 2 }, children: [
                  pdf.page_count || 1,
                  " page",
                  (pdf.page_count || 1) > 1 ? "s" : ""
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardActions, { sx: { justifyContent: "space-between" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "small", onClick: () => onNavigate("editor", pdf), children: "View" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  IconButton,
                  {
                    size: "small",
                    onClick: (e) => {
                      e.stopPropagation();
                      handleMenuClick(e, pdf);
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(MoreVertical, { size: 18 })
                  }
                )
              ] })
            ]
          }
        )
      }
    ) }, pdf.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Menu,
      {
        anchorEl,
        open: Boolean(anchorEl),
        onClose: handleMenuClose,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(MenuItem, { onClick: handleFavorite, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 18, style: { marginRight: 12 } }),
            (selectedPDF == null ? void 0 : selectedPDF.is_favorite) ? "Remove favorite" : "Add favorite"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(MenuItem, { onClick: handleDownload, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 18, style: { marginRight: 12 } }),
            "Download"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(MenuItem, { onClick: handleShare, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 18, style: { marginRight: 12 } }),
            "Share"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(MenuItem, { onClick: handleDuplicate, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 18, style: { marginRight: 12 } }),
            "Duplicate"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { onClick: handleRename, children: "Edit Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(MenuItem, { onClick: () => {
            handleDelete();
            handleMenuClose();
          }, sx: { color: "error.main" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 18, style: { marginRight: 12 } }),
            "Delete"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open: deleteDialogOpen, onClose: () => setDeleteDialogOpen(false), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Delete Document?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Typography, { children: [
        'Are you sure you want to delete "',
        selectedPDF == null ? void 0 : selectedPDF.title,
        '"? This action cannot be undone.'
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogActions, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => setDeleteDialogOpen(false), children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: confirmDelete,
            color: "error",
            variant: "contained",
            disabled: deletingId === (selectedPDF == null ? void 0 : selectedPDF.id),
            children: deletingId === (selectedPDF == null ? void 0 : selectedPDF.id) ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircularProgress, { size: 24 }) : "Delete"
          }
        )
      ] })
    ] })
  ] });
}
function useFileUpload(maxFiles = 10, maxSizeMB = 50) {
  const [files, setFiles] = reactExports.useState([]);
  const [error, setError] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  const cameraInputRef = reactExports.useRef(null);
  const validateFiles = reactExports.useCallback((newFiles) => {
    const errors = [];
    const validFiles = [];
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    Array.from(newFiles).forEach((file) => {
      if (!file.type.startsWith("image/")) {
        errors.push(`${file.name} is not an image file`);
        return;
      }
      if (file.size > maxSizeBytes) {
        errors.push(`${file.name} exceeds ${maxSizeMB}MB limit`);
        return;
      }
      validFiles.push(file);
    });
    if (files.length + validFiles.length > maxFiles) {
      errors.push(`Maximum ${maxFiles} files allowed`);
    }
    if (errors.length > 0) {
      setError(errors[0]);
      return null;
    }
    setError(null);
    return validFiles;
  }, [files.length, maxFiles, maxSizeMB]);
  const addFiles = reactExports.useCallback((newFiles) => {
    const validated = validateFiles(newFiles);
    if (validated && validated.length > 0) {
      setFiles((prev) => [
        ...prev,
        ...validated.map((file, idx) => ({
          id: `${Date.now()}-${idx}`,
          file,
          preview: URL.createObjectURL(file)
        }))
      ]);
    }
  }, [validateFiles]);
  const removeFile = reactExports.useCallback((id) => {
    setFiles((prev) => {
      const fileToRemove = prev.find((f) => f.id === id);
      if (fileToRemove == null ? void 0 : fileToRemove.preview) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter((f) => f.id !== id);
    });
  }, []);
  const reorderFiles = reactExports.useCallback((fromIndex, toIndex) => {
    setFiles((prev) => {
      const newFiles = [...prev];
      const [removed] = newFiles.splice(fromIndex, 1);
      newFiles.splice(toIndex, 0, removed);
      return newFiles;
    });
  }, []);
  const clearAll = reactExports.useCallback(() => {
    files.forEach((f) => {
      if (f.preview) URL.revokeObjectURL(f.preview);
    });
    setFiles([]);
    setError(null);
  }, [files]);
  const triggerGalleryUpload = reactExports.useCallback(() => {
    var _a;
    (_a = fileInputRef.current) == null ? void 0 : _a.click();
  }, []);
  const triggerCameraCapture = reactExports.useCallback(() => {
    var _a;
    (_a = cameraInputRef.current) == null ? void 0 : _a.click();
  }, []);
  const handleFileInputChange = reactExports.useCallback((e) => {
    addFiles(e.target.files);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [addFiles]);
  const handleCameraInputChange = reactExports.useCallback((e) => {
    addFiles(e.target.files);
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  }, [addFiles]);
  return {
    files,
    error,
    setError,
    addFiles,
    removeFile,
    reorderFiles,
    clearAll,
    triggerGalleryUpload,
    triggerCameraCapture,
    handleFileInputChange,
    handleCameraInputChange,
    fileInputRef,
    cameraInputRef
  };
}
const OCR_PROVIDER = "tesseract";
async function performOCRTesseract(imageSource) {
  try {
    const Tesseract = (await __vitePreload(async () => {
      const { default: __vite_default__ } = await import("./index-Bwke5rlE.js").then((n) => n.i);
      return { default: __vite_default__ };
    }, true ? __vite__mapDeps([0,1]) : void 0)).default;
    const result = await Tesseract.recognize(imageSource, "eng", {
      logger: (m2) => {
        if (m2.status === "recognizing text") {
          console.log(`OCR Progress: ${Math.round(m2.progress * 100)}%`);
        }
      }
    });
    return result.data.text;
  } catch (error) {
    console.error("Tesseract OCR error:", error);
    throw new Error(`OCR failed: ${error.message}`);
  }
}
async function performOCRGoogle(imageSource) {
  var _a, _b;
  try {
    const apiKey = void 0;
    if (!apiKey) throw new Error("Google Vision API key not configured");
    let imageData;
    if (typeof imageSource === "string") {
      const response2 = await fetch(imageSource);
      const blob = await response2.blob();
      imageData = await blobToBase64(blob);
    } else if (imageSource instanceof File) {
      imageData = await fileToBase64(imageSource);
    } else {
      throw new Error("Invalid image source");
    }
    const response = await fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requests: [{
            image: { content: imageData.split(",")[1] },
            features: [{ type: "TEXT_DETECTION" }]
          }]
        })
      }
    );
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    return ((_b = (_a = data.responses[0]) == null ? void 0 : _a.fullTextAnnotation) == null ? void 0 : _b.text) || "";
  } catch (error) {
    console.error("Google Vision OCR error:", error);
    throw new Error(`Google Vision OCR failed: ${error.message}`);
  }
}
async function performOCR(imageSource) {
  switch (OCR_PROVIDER.toLowerCase()) {
    case "google":
      return performOCRGoogle(imageSource);
    case "tesseract":
    default:
      return performOCRTesseract(imageSource);
  }
}
async function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
async function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
function useOCR() {
  const [loading, setLoading] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const [error, setError] = reactExports.useState(null);
  const extractText = reactExports.useCallback(async (images) => {
    setLoading(true);
    setError(null);
    setProgress(0);
    try {
      const results = [];
      const totalImages = images.length;
      for (let i = 0; i < totalImages; i++) {
        const image = images[i];
        const text = await performOCR(image);
        results.push({
          imageIndex: i,
          imageUrl: typeof image === "string" ? image : URL.createObjectURL(image),
          extractedText: text,
          originalImage: image
        });
        setProgress(Math.round((i + 1) / totalImages * 100));
      }
      setLoading(false);
      return results;
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "OCR processing failed";
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);
  const reset = reactExports.useCallback(() => {
    setLoading(false);
    setProgress(0);
    setError(null);
  }, []);
  return { extractText, loading, progress, error, reset };
}
async function generatePDF(data, options = {}) {
  try {
    const { jsPDF } = await __vitePreload(async () => {
      const { jsPDF: jsPDF2 } = await import("./jspdf.es.min-Bealtq6j.js");
      return { jsPDF: jsPDF2 };
    }, true ? __vite__mapDeps([2,1,3]) : void 0);
    const {
      title = "Document",
      extractedText = "",
      imageUrls = []
    } = data;
    const {
      pageWidth = 210,
      // A4 width in mm
      pageHeight = 297,
      // A4 height in mm
      fontSize = 11,
      margin = 15,
      includeImages = true
    } = options;
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4"
    });
    const pageWidth_inner = pageWidth - 2 * margin;
    const lineHeight = fontSize * 0.5;
    let yPosition = margin;
    doc.setFontSize(18);
    doc.setFont(void 0, "bold");
    doc.text(title, margin, yPosition);
    yPosition += 10;
    doc.setFontSize(9);
    doc.setFont(void 0, "normal");
    doc.setTextColor(128, 128, 128);
    const createdDate = (/* @__PURE__ */ new Date()).toLocaleString();
    doc.text(`Created: ${createdDate}`, margin, yPosition);
    yPosition += 8;
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 5;
    if (includeImages && imageUrls && imageUrls.length > 0) {
      doc.setFontSize(10);
      doc.setFont(void 0, "bold");
      doc.text("Original Images:", margin, yPosition);
      yPosition += 7;
      for (let i = 0; i < imageUrls.length; i++) {
        try {
          const imgUrl = imageUrls[i];
          const imgHeight = 50;
          const imgWidth = pageWidth_inner;
          if (yPosition + imgHeight + 5 > pageHeight - margin) {
            doc.addPage();
            yPosition = margin;
          }
          doc.addImage(imgUrl, "JPEG", margin, yPosition, imgWidth, imgHeight);
          yPosition += imgHeight + 5;
          doc.setFontSize(8);
          doc.setTextColor(128, 128, 128);
          doc.text(`Image ${i + 1} of ${imageUrls.length}`, margin, yPosition);
          yPosition += 3;
        } catch (error) {
          console.error(`Failed to add image ${i}:`, error);
        }
      }
      doc.addPage();
      yPosition = margin;
    }
    doc.setFontSize(10);
    doc.setFont(void 0, "bold");
    doc.setTextColor(0, 0, 0);
    doc.text("Extracted Text:", margin, yPosition);
    yPosition += 7;
    doc.setFontSize(fontSize);
    doc.setFont(void 0, "normal");
    const splitText = doc.splitTextToSize(extractedText, pageWidth_inner);
    splitText.forEach((line) => {
      if (yPosition > pageHeight - margin - 5) {
        doc.addPage();
        yPosition = margin;
      }
      doc.text(line, margin, yPosition);
      yPosition += lineHeight;
    });
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(
        `Page ${i} of ${totalPages}`,
        pageWidth / 2,
        pageHeight - 8,
        { align: "center" }
      );
    }
    const pdfBlob = doc.output("blob");
    return pdfBlob;
  } catch (error) {
    console.error("PDF generation error:", error);
    throw new Error(`PDF generation failed: ${error.message}`);
  }
}
async function downloadPDF(pdfData, filename = "document.pdf") {
  try {
    const blob = pdfData instanceof Blob ? pdfData : new Blob([pdfData], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("PDF download error:", error);
    throw new Error(`PDF download failed: ${error.message}`);
  }
}
function usePDF() {
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const createPDF = reactExports.useCallback(async (data) => {
    setLoading(true);
    setError(null);
    try {
      const pdf = await generatePDF(data);
      setLoading(false);
      return pdf;
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "PDF generation failed";
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);
  const downloadPDFFile = reactExports.useCallback(async (pdfData, filename) => {
    try {
      await downloadPDF(pdfData, filename);
    } catch (err) {
      const errorMessage = (err == null ? void 0 : err.message) || "PDF download failed";
      setError(errorMessage);
      throw err;
    }
  }, []);
  const sharePDF = reactExports.useCallback(async (pdfData, filename) => {
    try {
      if (!navigator.share) {
        throw new Error("Share API not supported on this device");
      }
      const blob = pdfData instanceof Blob ? pdfData : new Blob([pdfData], { type: "application/pdf" });
      const file = new File([blob], filename, { type: "application/pdf" });
      await navigator.share({
        files: [file],
        title: filename.replace(".pdf", ""),
        text: "Check out my OCR PDF document"
      });
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Share failed:", err);
      }
    }
  }, []);
  const reset = reactExports.useCallback(() => {
    setLoading(false);
    setError(null);
  }, []);
  return { createPDF, downloadPDFFile, sharePDF, loading, error, reset };
}
function ImageUploadStep({
  files,
  error,
  onAddFiles,
  onRemoveFile,
  onReorderFiles,
  onTriggerGallery,
  onTriggerCamera,
  fileInputRef,
  cameraInputRef,
  onFileInputChange,
  onCameraInputChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        onDrop: (e) => {
          e.preventDefault();
          onAddFiles(e.dataTransfer.files);
        },
        onDragOver: (e) => e.preventDefault(),
        sx: {
          mb: 4,
          textAlign: "center",
          p: 4,
          backgroundColor: "action.hover",
          border: "2px dashed",
          borderColor: "divider",
          borderRadius: 2,
          cursor: "pointer",
          transition: "all 0.3s ease",
          "&:hover": {
            backgroundColor: "action.selected",
            borderColor: "primary.main"
          }
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 48, style: { marginBottom: 16, opacity: 0.6 } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h5", sx: { mb: 1 }, children: "Drag & drop images here" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", color: "textSecondary", sx: { mb: 3 }, children: "or click the buttons below to upload" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "contained",
                startIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 18 }),
                onClick: onTriggerGallery,
                children: "Gallery"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outlined",
                startIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { size: 18 }),
                onClick: onTriggerCamera,
                children: "Camera"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: fileInputRef,
              type: "file",
              multiple: true,
              accept: "image/*",
              onChange: onFileInputChange,
              style: { display: "none" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: cameraInputRef,
              type: "file",
              accept: "image/*",
              capture: "environment",
              onChange: onCameraInputChange,
              style: { display: "none" }
            }
          )
        ] })
      }
    ),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { severity: "error", sx: { mb: 3 }, children: error }),
    files.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { sx: { mb: 3 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", color: "textSecondary", align: "center", children: "No images uploaded yet. Start by uploading images from your gallery or camera." }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { mb: 3 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h6", sx: { mb: 2 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Chip,
          {
            label: `${files.length} image${files.length !== 1 ? "s" : ""} selected`,
            color: "primary",
            size: "small"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Reorder.Group,
          {
            axis: "y",
            values: files,
            onReorder: (reordered) => {
              files.forEach((file, idx) => {
                const newIdx = reordered.findIndex((f) => f.id === file.id);
                if (newIdx !== idx) {
                  onReorderFiles(idx, newIdx);
                }
              });
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Grid, { container: true, spacing: 2, children: files.map((file, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(Grid, { item: true, xs: 12, sm: 6, md: 4, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Reorder.Item, { value: file, id: file.id, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -20 },
                transition: { duration: 0.2 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Paper,
                  {
                    sx: {
                      position: "relative",
                      overflow: "hidden",
                      borderRadius: 1,
                      cursor: "grab",
                      "&:active": { cursor: "grabbing" }
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Box,
                        {
                          component: "img",
                          src: file.preview,
                          alt: `Preview ${idx + 1}`,
                          sx: {
                            width: "100%",
                            height: 200,
                            objectFit: "cover"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Box,
                        {
                          sx: {
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: "rgba(0,0,0,0)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 1,
                            transition: "all 0.2s ease",
                            "&:hover": {
                              background: "rgba(0,0,0,0.5)"
                            }
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Box,
                            {
                              sx: {
                                opacity: 0,
                                display: "flex",
                                gap: 1,
                                transition: "opacity 0.2s ease",
                                "&:hover": { opacity: 1 }
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                motion.button,
                                {
                                  whileHover: { scale: 1.1 },
                                  whileTap: { scale: 0.95 },
                                  onClick: (e) => {
                                    e.stopPropagation();
                                    onRemoveFile(file.id);
                                  },
                                  style: {
                                    background: "rgba(255,0,0,0.9)",
                                    border: "none",
                                    borderRadius: "50%",
                                    width: 40,
                                    height: 40,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    cursor: "pointer"
                                  },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 20, color: "white" })
                                }
                              )
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Box,
                        {
                          sx: {
                            position: "absolute",
                            top: 8,
                            left: 8,
                            background: "rgba(0,0,0,0.6)",
                            color: "white",
                            px: 1,
                            py: 0.5,
                            borderRadius: 0.5,
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { size: 14 }),
                            idx + 1
                          ]
                        }
                      )
                    ]
                  }
                )
              }
            ) }) }, file.id)) })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          startIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 18 }),
          variant: "outlined",
          onClick: onTriggerGallery,
          children: "Add More Images"
        }
      )
    ] })
  ] });
}
function TextExtractionStep({ progress, loading, error }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { children: [
    error && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { severity: "error", sx: { mb: 3 }, children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { sx: { py: 6 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { sx: { textAlign: "center" }, children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircularProgress, { size: 80, sx: { mb: 3 } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h5", sx: { mb: 2 }, children: "Extracting Text from Images" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", color: "textSecondary", sx: { mb: 3 }, children: "Using advanced OCR technology to process your images. This may take a few moments." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { mb: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LinearProgress, { variant: "determinate", value: progress, sx: { height: 8 } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Typography, { variant: "body2", sx: { mt: 1 }, children: [
              progress,
              "% Complete"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "caption", color: "textSecondary", children: "Processing images with AI-powered OCR..." })
        ] }) : progress === 100 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCircle2, { size: 80, color: "#10b981", style: { marginBottom: 24 } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h5", sx: { mb: 2 }, children: "Extraction Complete" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", color: "textSecondary", children: 'All text has been successfully extracted. Click "Next" to review and edit.' })
        ] }) : null }) }) })
      }
    )
  ] });
}
function TextEditStep({ title, text, onTitleChange, onTextChange }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      ue.success("Text copied to clipboard");
    } catch (error) {
      ue.error("Failed to copy");
    }
  };
  const wordCount = text.split(/\s+/).filter((w) => w.length > 0).length;
  const charCount = text.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { sx: { mb: 3 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h6", sx: { mb: 2 }, children: "Document Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextField,
            {
              fullWidth: true,
              label: "Document Title",
              value: title,
              onChange: (e) => onTitleChange(e.target.value),
              placeholder: "e.g., Invoice 2024, Meeting Notes",
              variant: "outlined",
              size: "small",
              sx: { mb: 2 }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "caption", color: "textSecondary", children: "Give your document a meaningful title for easy identification" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h6", children: "Extracted Text" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", gap: 1 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Chip,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 16 }),
                  label: `${wordCount} words`,
                  size: "small",
                  variant: "outlined"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Chip,
                {
                  label: `${charCount} chars`,
                  size: "small",
                  variant: "outlined"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "small",
                  startIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 16 }),
                  onClick: handleCopy,
                  variant: "outlined",
                  children: "Copy"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextField,
            {
              fullWidth: true,
              multiline: true,
              rows: 15,
              value: text,
              onChange: (e) => onTextChange(e.target.value),
              variant: "outlined",
              placeholder: "Extracted text will appear here...",
              sx: {
                "& .MuiOutlinedInput-root": {
                  fontFamily: '"Fira Code", monospace',
                  fontSize: "0.875rem"
                }
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "caption", color: "textSecondary", sx: { mt: 2, display: "block" }, children: "✓ You can edit the text above to correct any OCR errors" })
        ] }) })
      ]
    }
  ) });
}
function TabPanel({ children, value, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { hidden: value !== index, children: value === index && /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { sx: { py: 2 }, children }) });
}
function PDFPreviewStep({ title, pdf, loading, onDownload, onShare }) {
  const [tabValue, setTabValue] = reactExports.useState(0);
  const [pdfUrl, setPdfUrl] = reactExports.useState(null);
  React.useEffect(() => {
    if (pdf && !pdfUrl) {
      const url = URL.createObjectURL(pdf);
      setPdfUrl(url);
    }
  }, [pdf, pdfUrl]);
  const fileSize = pdf ? (pdf.size / 1024).toFixed(2) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { sx: { textAlign: "center", py: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircularProgress, { size: 60, sx: { mb: 2 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h6", children: "Generating PDF..." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", color: "textSecondary", children: "Processing your document" })
      ] }) })
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { sx: { mb: 3 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", alignItems: "center", gap: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 32, color: "#6366f1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "h6", children: title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Typography, { variant: "caption", color: "textSecondary", children: [
                fileSize,
                " KB • Ready to publish"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", gap: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outlined",
                startIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 18 }),
                onClick: onDownload,
                children: "Download"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outlined",
                startIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 18 }),
                onClick: onShare,
                children: "Share"
              }
            )
          ] })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { value: tabValue, onChange: (e, v) => setTabValue(v), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tab, { label: "Preview", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 18 }), iconPosition: "start" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tab, { label: "Info", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18 }), iconPosition: "start" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabPanel, { value: tabValue, index: 0, children: [
            pdfUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Box,
              {
                component: "iframe",
                src: pdfUrl,
                sx: {
                  width: "100%",
                  height: 600,
                  border: "none",
                  borderRadius: 1
                }
              }
            ),
            !pdfUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", color: "textSecondary", align: "center", sx: { py: 4 }, children: "PDF preview not available. You can download the PDF to view it." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabPanel, { value: tabValue, index: 1, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 2 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Paper, { sx: { p: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "caption", color: "textSecondary", children: "Document Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", children: title })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Paper, { sx: { p: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "caption", color: "textSecondary", children: "File Size" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Typography, { variant: "body2", children: [
                  fileSize,
                  " KB"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Paper, { sx: { p: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "caption", color: "textSecondary", children: "Created" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", children: (/* @__PURE__ */ new Date()).toLocaleString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit"
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Paper, { sx: { p: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "caption", color: "textSecondary", children: "Format" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", children: "PDF (A4)" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Paper, { sx: { p: 3, mt: 2, backgroundColor: "action.hover" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "subtitle2", sx: { mb: 1 }, children: "✓ Your PDF is ready to publish" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Typography, { variant: "body2", color: "textSecondary", children: `Click "Publish & Save" to save this document to your library. You'll be able to access, edit, download, and share it anytime.` })
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
const steps = ["Upload Images", "Extract Text", "Edit & Review", "Preview & Publish"];
function OCREditor({ selectedPDF, onNavigate }) {
  const [activeStep, setActiveStep] = reactExports.useState(0);
  const [extractedData, setExtractedData] = reactExports.useState(null);
  const [editedText, setEditedText] = reactExports.useState("");
  const [generatedPDF, setGeneratedPDF] = reactExports.useState(null);
  const [documentTitle, setDocumentTitle] = reactExports.useState("");
  const fileUpload = useFileUpload();
  const ocr = useOCR();
  const pdf = usePDF();
  const db = useSupabaseDB();
  React.useEffect(() => {
    if (selectedPDF && activeStep === 0) {
      setDocumentTitle(selectedPDF.title);
      setEditedText(selectedPDF.extracted_text);
      setActiveStep(2);
    }
  }, [selectedPDF]);
  const handleNextStep = async () => {
    if (activeStep === 0) {
      if (fileUpload.files.length === 0) {
        ue.error("Please upload at least one image");
        return;
      }
      setActiveStep(1);
    } else if (activeStep === 1) {
      try {
        const results = await ocr.extractText(
          fileUpload.files.map((f) => f.file)
        );
        setExtractedData(results);
        const fullText = results.map((r) => r.extractedText).join("\n\n---\n\n");
        setEditedText(fullText);
        setActiveStep(2);
      } catch (error) {
        ue.error(error.message || "OCR failed");
      }
    } else if (activeStep === 2) {
      if (!documentTitle.trim()) {
        ue.error("Please enter a document title");
        return;
      }
      setActiveStep(3);
    } else if (activeStep === 3) {
      try {
        const pdfData = await pdf.createPDF({
          title: documentTitle,
          extractedText: editedText,
          imageUrls: (extractedData == null ? void 0 : extractedData.map((d) => d.imageUrl)) || []
        });
        setGeneratedPDF(pdfData);
      } catch (error) {
        ue.error(error.message || "PDF generation failed");
      }
    }
  };
  const handlePreviousStep = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };
  const handlePublish = async () => {
    if (!generatedPDF) return;
    try {
      const filename = `${documentTitle.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}.pdf`;
      const uploadResult = await db.uploadToStorage(generatedPDF, `pdfs/${filename}`);
      await db.save({
        title: documentTitle,
        extractedText: editedText,
        imageUrls: (extractedData == null ? void 0 : extractedData.map((d) => d.imageUrl)) || [],
        pdfUrl: uploadResult.publicUrl,
        fileSize: generatedPDF.size,
        pageCount: (extractedData == null ? void 0 : extractedData.length) || 1
      });
      ue.success("Document published successfully");
      setTimeout(() => onNavigate("dashboard"), 1500);
    } catch (error) {
      ue.error(error.message || "Failed to publish document");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { maxWidth: "lg", sx: { py: 4 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stepper, { activeStep, sx: { mb: 4 }, children: steps.map((label) => /* @__PURE__ */ jsxRuntimeExports.jsx(Step, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(StepLabel, { children: label }) }, label)) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
        transition: { duration: 0.3 },
        children: [
          activeStep === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            ImageUploadStep,
            {
              files: fileUpload.files,
              error: fileUpload.error,
              onAddFiles: fileUpload.addFiles,
              onRemoveFile: fileUpload.removeFile,
              onReorderFiles: fileUpload.reorderFiles,
              onTriggerGallery: fileUpload.triggerGalleryUpload,
              onTriggerCamera: fileUpload.triggerCameraCapture,
              fileInputRef: fileUpload.fileInputRef,
              cameraInputRef: fileUpload.cameraInputRef,
              onFileInputChange: fileUpload.handleFileInputChange,
              onCameraInputChange: fileUpload.handleCameraInputChange
            }
          ),
          activeStep === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextExtractionStep,
            {
              progress: ocr.progress,
              loading: ocr.loading,
              error: ocr.error
            }
          ),
          activeStep === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextEditStep,
            {
              title: documentTitle,
              text: editedText,
              onTitleChange: setDocumentTitle,
              onTextChange: setEditedText
            }
          ),
          activeStep === 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            PDFPreviewStep,
            {
              title: documentTitle,
              pdf: generatedPDF,
              loading: pdf.loading,
              onDownload: () => pdf.downloadPDFFile(generatedPDF, `${documentTitle}.pdf`),
              onShare: () => pdf.sharePDF(generatedPDF, `${documentTitle}.pdf`)
            }
          )
        ]
      },
      activeStep
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.3, delay: 0.2 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", justifyContent: "space-between", mt: 6, gap: 2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => {
                if (activeStep === 0) {
                  onNavigate("dashboard");
                } else {
                  handlePreviousStep();
                }
              },
              variant: "outlined",
              children: activeStep === 0 ? "Back to Dashboard" : "Previous"
            }
          ),
          activeStep < 3 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleNextStep,
              variant: "contained",
              disabled: ocr.loading || pdf.loading,
              endIcon: ocr.loading || pdf.loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircularProgress, { size: 20 }) : null,
              children: activeStep === 1 && ocr.progress > 0 ? `Extracting... ${ocr.progress}%` : "Next"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Box, { sx: { display: "flex", gap: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => pdf.downloadPDFFile(generatedPDF, `${documentTitle}.pdf`),
                variant: "outlined",
                disabled: !generatedPDF,
                children: "Download"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handlePublish,
                variant: "contained",
                disabled: !generatedPDF || db.loading,
                endIcon: db.loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircularProgress, { size: 20 }) : null,
                children: "Publish & Save"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const AuthContext = React.createContext({
  currentUser: null,
  setCurrentUser: () => {
  }
});
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = reactExports.useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };
  return [storedValue, setValue];
}
function useSupabaseInit(onUserLoaded) {
  reactExports.useEffect(() => {
    const initSupabase = async () => {
      try {
        const supabase$1 = await __vitePreload(() => Promise.resolve().then(() => supabase), true ? void 0 : void 0).then((m2) => m2.supabaseClient);
        if (supabase$1) {
          const { data: { session } } = await supabase$1.auth.getSession();
          if (session == null ? void 0 : session.user) {
            onUserLoaded(session.user);
          }
          const { data: { subscription } } = supabase$1.auth.onAuthStateChange(
            (event, session2) => {
              if (session2 == null ? void 0 : session2.user) {
                onUserLoaded(session2.user);
              } else {
                onUserLoaded(null);
              }
            }
          );
          return () => subscription == null ? void 0 : subscription.unsubscribe();
        }
      } catch (error) {
        console.error("Supabase initialization error:", error);
      }
    };
    return initSupabase().then((unsub) => unsub);
  }, [onUserLoaded]);
}
function App() {
  const [mode, setMode] = useLocalStorage("theme-mode", "light");
  const [currentUser, setCurrentUser] = reactExports.useState(null);
  const [currentPage, setCurrentPage] = reactExports.useState("dashboard");
  const [selectedPDF, setSelectedPDF] = reactExports.useState(null);
  useSupabaseInit((user) => setCurrentUser(user));
  const theme = reactExports.useMemo(() => createTheme({
    palette: {
      mode,
      ...mode === "light" ? {
        primary: { main: "#6366f1", light: "#818cf8", dark: "#4f46e5" },
        secondary: { main: "#8b5cf6", light: "#a78bfa", dark: "#7c3aed" },
        background: { default: "#f8f9fb", paper: "#ffffff" },
        text: { primary: "#1f2937", secondary: "#6b7280" },
        divider: "#e5e7eb"
      } : {
        primary: { main: "#818cf8", light: "#a5b4fc", dark: "#6366f1" },
        secondary: { main: "#a78bfa", light: "#c4b5fd", dark: "#8b5cf6" },
        background: { default: "#0f172a", paper: "#1e293b" },
        text: { primary: "#f1f5f9", secondary: "#cbd5e1" },
        divider: "#334155"
      },
      action: {
        hover: mode === "light" ? "#f3f4f6" : "#1e293b",
        selected: mode === "light" ? "#ede9fe" : "#3730a3"
      }
    },
    typography: {
      fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
      h1: { fontSize: "2.5rem", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2 },
      h2: { fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1.3 },
      h3: { fontSize: "1.5rem", fontWeight: 600, lineHeight: 1.4 },
      h4: { fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.4 },
      h5: { fontSize: "1.125rem", fontWeight: 600 },
      h6: { fontSize: "1rem", fontWeight: 600 },
      body1: { fontSize: "1rem", lineHeight: 1.6, fontWeight: 400 },
      body2: { fontSize: "0.875rem", lineHeight: 1.5, fontWeight: 400 },
      button: { textTransform: "none", fontWeight: 500, fontSize: "0.95rem" }
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: "0.5rem",
            transition: "all 0.2s ease",
            "&:hover": { transform: "translateY(-1px)" }
          },
          contained: { boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: "0.75rem",
            border: `1px solid ${mode === "light" ? "#e5e7eb" : "#334155"}`,
            transition: "all 0.2s ease"
          }
        }
      },
      MuiTextField: {
        styleOverrides: {
          root: { "& .MuiOutlinedInput-root": { borderRadius: "0.5rem" } }
        }
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: "0.375rem" }
        }
      }
    }
  }), [mode]);
  const toggleTheme = () => setMode(mode === "light" ? "dark" : "light");
  const handleNavigate = (page, data = null) => {
    setCurrentPage(page);
    if (data) setSelectedPDF(data);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeContext.Provider, { value: { mode, toggleTheme }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AuthContext.Provider, { value: { currentUser, setCurrentUser }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(ThemeProvider, { theme, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CssBaseline, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, { onNavigate: handleNavigate }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -10 },
        transition: { duration: 0.3 },
        children: [
          currentPage === "dashboard" && /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, { onNavigate: handleNavigate }),
          currentPage === "editor" && /* @__PURE__ */ jsxRuntimeExports.jsx(OCREditor, { selectedPDF, onNavigate: handleNavigate })
        ]
      },
      currentPage
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx($e, { position: "bottom-right", theme: mode })
  ] }) }) });
}
client.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
);
export {
  __vitePreload as _
};
