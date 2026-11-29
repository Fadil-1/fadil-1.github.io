const articleImages = document.querySelectorAll(
  ".blog-article__content p > img:only-child, .blog-article__content figure > img"
);

for (const image of articleImages) {
  const parent = image.parentElement;
  if (parent.localName === "p" && parent.textContent.trim()) {
    continue;
  }

  const link = document.createElement("a");
  link.className = "blog-article__image-link";
  link.href = image.currentSrc || image.src;
  link.target = "_blank";
  link.rel = "noopener";
  link.setAttribute("aria-label", image.alt ? "Open full-size image: " + image.alt : "Open full-size image");
  image.replaceWith(link);
  link.append(image);
}

const contents = document.querySelector(".article-contents");
const sectionHeadings = Array.from(
  document.querySelectorAll(".blog-article__content h2[id]")
);

if (contents && sectionHeadings.length > 1) {
  const list = contents.querySelector("ol");
  const details = contents.querySelector("details");
  const links = sectionHeadings.map(heading => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#" + encodeURIComponent(heading.id);
    const shortLabel = heading.getAttribute("data-toc-label")?.trim();
    link.textContent = shortLabel || heading.textContent.trim();
    item.append(link);
    list.append(item);
    return link;
  });
  contents.hidden = false;

  const wideLayout = window.matchMedia("(min-width: 80em)");
  const setMenuState = () => { details.open = wideLayout.matches; };
  setMenuState();
  wideLayout.addEventListener("change", setMenuState);

  links.forEach(link => {
    link.addEventListener("click", () => {
      if (!wideLayout.matches) details.open = false;
    });
  });

  const markSection = () => {
    let current = 0;
    sectionHeadings.forEach((heading, index) => {
      if (heading.getBoundingClientRect().top <= 120) current = index;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sectionHeadings.length - 1;
    }
    links.forEach((link, index) => {
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  let queued = false;
  window.addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => {
      markSection();
      queued = false;
    });
  }, { passive: true });
  window.addEventListener("resize", markSection);
  markSection();
}
