// Horizontal scrollers (.models, .rail) on mobile: a fade on the right edge shows there is more to scroll.
// The fade is CSS-only under .js; this script marks the scroller with data-end when nothing is left to the right.
const scrollers = document.querySelectorAll<HTMLElement>("[data-scroll-edge]");
const update = (el: HTMLElement) => {
  const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
  el.toggleAttribute("data-end", atEnd);
};
scrollers.forEach((el) => {
  update(el);
  el.addEventListener("scroll", () => update(el), { passive: true });
});
if ("ResizeObserver" in window) {
  const ro = new ResizeObserver((entries) => entries.forEach((e) => update(e.target as HTMLElement)));
  scrollers.forEach((el) => ro.observe(el));
}
