export function getSafeRedirect(value) {
  if (typeof value !== "string" || !value.startsWith("/")) {
    return "/";
  }

  try {
    const base = "https://stayhub.invalid";
    const url = new URL(value, base);

    if (
      url.origin !== base ||
      url.pathname.startsWith("//") ||
      ["/login", "/register"].includes(url.pathname)
    ) {
      return "/";
    }

    return url.pathname + url.search + url.hash;
  } catch {
    return "/";
  }
}
