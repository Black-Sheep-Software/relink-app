const DOC_URL = "https://raw.githubusercontent.com/Black-Sheep-Software/relink-app/main/GETTING_STARTED.md";
const container = document.getElementById("doc-content");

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
  })
  .catch((error) => {
    container.innerHTML =
      '<p class="docs-error">Could not load the guide from GitHub right now. ' +
      'Read it directly instead: <a href="https://github.com/Black-Sheep-Software/relink-app/blob/main/GETTING_STARTED.md">' +
      "GETTING_STARTED.md</a>.</p>";
    console.error("docs.js: failed to load GETTING_STARTED.md", error);
  });
