const API_VERSION = "v24.0";
const GRAPH_BASE = `https://graph.facebook.com/${API_VERSION}`;

const tokenInput = document.getElementById("token");
const userIdInput = document.getElementById("userId");
const outputEl = document.getElementById("output");
const statusEl = document.getElementById("status");
const btnProfile = document.getElementById("btnProfile");
const btnPosts = document.getElementById("btnPosts");
const btnClear = document.getElementById("btnClear");

const setStatus = (text, type = "idle") => {
  statusEl.textContent = text;
  statusEl.className = `status ${type}`;
};

const render = (data) => {
  const formatted = typeof data === "string" ? data : JSON.stringify(data, null, 2);
  outputEl.textContent = formatted;
};

const requireToken = () => {
  const token = tokenInput.value.trim();
  if (!token) {
    setStatus("Missing access token", "error");
    render("// Please paste an access token with required scopes.");
    throw new Error("Missing token");
  }
  return token;
};

const buildUrl = (path, params = {}) => {
  const url = new URL(`${GRAPH_BASE}/${path}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });
  return url.toString();
};

const fetchGraph = async (path, params = {}) => {
  const token = requireToken();
  setStatus("Loading...", "loading");
  render(`// GET ${path}\n// params: ${JSON.stringify(params)}`);

  const url = buildUrl(path, { ...params, access_token: token });

  const res = await fetch(url);
  const json = await res.json();

  if (!res.ok) {
    const errorMsg = json?.error?.message || "Request failed";
    setStatus("Error", "error");
    render(json);
    throw new Error(errorMsg);
  }

  setStatus("Success", "success");
  render(json);
  return json;
};

btnProfile.addEventListener("click", async () => {
  const userId = userIdInput.value.trim() || "me";
  try {
    await fetchGraph(userId, {
      fields: "id,name,link,picture.height(240){url}"
    });
  } catch (err) {
    console.error(err);
  }
});

btnPosts.addEventListener("click", async () => {
  const userId = userIdInput.value.trim() || "me";
  try {
    await fetchGraph(`${userId}/posts`, {
      fields: "id,message,created_time,permalink_url",
      limit: 5
    });
  } catch (err) {
    console.error(err);
  }
});

btnClear.addEventListener("click", () => {
  render("// Responses appear here...");
  setStatus("Idle", "idle");
});

