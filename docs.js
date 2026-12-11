const DOC_URL = "https://raw.githubusercontent.com/Black-Sheep-Software/relink-app/main/GETTING_STARTED.md";
const container = document.getElementById("doc-content");
const tocContainer = document.getElementById("doc-toc");

function buildTableOfContents() {
  const headings = container.querySelectorAll("h2");
  if (headings.length < 2) {
    tocContainer.hidden = true;
    return;
  }
  const used = new Set();
  const list = document.createElement("ol");
  headings.forEach((heading) => {
    let slug = heading.textContent
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
    while (used.has(slug)) slug += "-x";
    used.add(slug);
    heading.id = slug;
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${slug}`;
    link.textContent = heading.textContent;
    item.appendChild(link);
    list.appendChild(item);
  });
  tocContainer.innerHTML = "<p>On this page</p>";
  tocContainer.appendChild(list);
  tocContainer.hidden = false;
}

fetch(DOC_URL, { cache: "no-store" })
  .then((response) => {
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    return response.text();
  })
  .then((markdown) => {
    // Source is our own repo's committed markdown, not user input, so rendering
    // its HTML output directly (no sanitizer) is an accepted, trusted-source choice.
    container.innerHTML = marked.parse(markdown);
    const heading = container.querySelector("h1");
    if (heading) document.title = `ReLink — ${heading.textContent}`;
    buildTableOfContents();
  })
  .catch((error) => {
    container.innerHTML =
      '<p class="docs-error">Could not load the guide from GitHub right now. ' +
      'Read it directly instead: <a href="https://github.com/Black-Sheep-Software/relink-app/blob/main/GETTING_STARTED.md">' +
      "GETTING_STARTED.md</a>.</p>";
    console.error("docs.js: failed to load GETTING_STARTED.md", error);
  });
