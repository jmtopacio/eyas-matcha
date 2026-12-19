gsap.registerPlugin(ScrollTrigger);
const races = gsap.utils.toArray(".races");

function getScrollAmount(race) {
  const container = race.parentElement;
  const styles = getComputedStyle(container);
  const horizontalPadding = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);

  return Math.max(0, race.scrollWidth - container.clientWidth + horizontalPadding);
}

gsap.fromTo(
  races,
  {
    x: (index, race) => (index === 0 ? 0 : -getScrollAmount(race)),
  },
  {
    x: (index, race) => (index === 0 ? -getScrollAmount(race) : 0),
    ease: "none",
    scrollTrigger: {
      trigger: "#menu",
      start: "top top",
      end: () => `+=${Math.max(...races.map(getScrollAmount))}`,
      scrub: 1,
      pin: true,
      invalidateOnRefresh: true,
    },
  }
);