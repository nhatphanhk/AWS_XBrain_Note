/**
 * Content script injected on Udemy course pages (https://*.udemy.com/course/*).
 * Extracts courseSlug and courseId from the active page URL / DOM.
 */

function extractCourseIdFromPage() {
  // 1. Direct DOM attributes used across Udemy layouts
  const attrSelectors = [
    '[data-course-id]',
    '[data-clp-course-id]',
    '[data-purpose="course-taking-page"]',
  ];
  for (const selector of attrSelectors) {
    const el = document.querySelector(selector);
    if (!el) continue;
    const id =
      el.getAttribute('data-course-id') ||
      el.getAttribute('data-clp-course-id');
    if (id && /^\d+$/.test(id.trim())) {
      return id.trim();
    }
  }

  // 2. Meta tags (e.g. og:image or apple-itunes-app often contain course id)
  const appMeta = document.querySelector('meta[name="apple-itunes-app"]')?.getAttribute('content');
  if (appMeta) {
    const m = appMeta.match(/course\/(\d+)/i);
    if (m) return m[1];
  }

  // 3. Inline script / JSON hydration data
  const scripts = document.querySelectorAll('script:not([src])');
  for (const script of scripts) {
    const text = script.textContent || '';
    if (!text.includes('courseId') && !text.includes('course_id') && !text.includes('"course"')) {
      continue;
    }
    const match =
      text.match(/"courseId"\s*:\s*(\d{4,10})/) ||
      text.match(/"course_id"\s*:\s*(\d{4,10})/) ||
      text.match(/\\"courseId\\"\s*:\s*(\d{4,10})/);
    if (match) return match[1];
  }

  return null;
}

function getCourseInfoFromPage() {
  const pathMatch = window.location.pathname.match(/^\/course\/([^/]+)/);
  const courseSlug = pathMatch ? pathMatch[1] : null;
  const courseId = extractCourseIdFromPage();

  return {
    origin: window.location.origin,
    url: window.location.href,
    courseSlug,
    courseId,
    pageTitle: document.title || '',
  };
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === 'GET_COURSE_INFO') {
    sendResponse({ ok: true, data: getCourseInfoFromPage() });
  }
  return false;
});
