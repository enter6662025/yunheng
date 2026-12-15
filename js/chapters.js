(() => {
    const stories = [...document.querySelectorAll(".reading-story")].map(story => {
        const nav = story.querySelector(".reading-nav");
        return {
            story,
            nav,
            links: [...nav.querySelectorAll("a")],
            chapters: [...story.querySelectorAll(":scope > :is(.reading-chapter, .reading-intro)")],
            active: null,
        };
    });
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;

    function updateReadingChapter() {
        frame = 0;
        const view = stories.find(({ story }) => !story.hidden);
        if (!view) return;
        const { story, nav, links, chapters } = view;
        const navBottom = nav.getBoundingClientRect().bottom;
        const readingHeight = innerHeight - navBottom;
        const readingLine = navBottom + readingHeight * .32;
        let start = -Infinity;
        let end = Infinity;
        let active = chapters[0];
        for (const chapter of chapters) {
            if (chapter.hidden) continue;
            const top = chapter.getBoundingClientRect().top;
            if (top > readingLine) {
                end = top;
                break;
            }
            if (chapter !== chapters[0]) start = top;
            active = chapter;
        }
        if (motion.matches) {
            const distance = Math.min(readingLine - start, end - readingLine);
            const fade = easeBetween(distance, 0, Math.max(1, readingHeight * .2));
            active.style.setProperty("--reading-fade", fade.toFixed(3));
        }
        if (active === view.active) return;
        view.active?.classList.remove("reading-current");
        active.classList.add("reading-current");
        view.active = active;
        story.classList.add("reading-ready");

        const group = active.dataset.readingGroup || active.id;
        links.forEach(link => {
            const [, , anchor] = link.hash.split("/");
            if ((anchor || "") === group) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    }

    function schedule() {
        if (!frame) frame = requestAnimationFrame(updateReadingChapter);
    }

    for (const event of ["scroll", "resize", "hashchange", "pageshow"]) {
        window.addEventListener(event, schedule, { passive: true });
    }
    motion.addEventListener("change", schedule);
    if ("ResizeObserver" in window) {
        const observer = new ResizeObserver(schedule);
        stories.forEach(({ story }) => observer.observe(story));
    }
    schedule();
})();
