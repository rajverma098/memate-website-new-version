"use client";

import { useEffect, useRef, useState } from "react";
import "./StickyFeatures.css";
import UiStyleButton from "@/layout/hover-button/UiStyleButton";

const MOBILE_QUERY = "(max-width: 767.98px)";

// How far (as a fraction of one scroll step) the user must pass a boundary
// before the mobile view switches. Stops flicker when resting on a boundary.
const HYSTERESIS = 0.08;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function StickyFeatures({
  features = [],
  title = "meMate",
  subtitle = "features",
  // Distance from the top of the mobile viewport. Use your header height
  // if the header is fixed, e.g. 70 or "calc(60px + env(safe-area-inset-top))".
  mobileStickyTop = 10,
}) {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const listRef = useRef(null);
  const trackRef = useRef(null);
  const activeRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);

  /* ------------------------------------------
     Mobile: "overflow: hidden" on any parent
     stops position: sticky. Swap it for "clip",
     which still clips but allows sticky.
     Restored on desktop and on unmount.
  ------------------------------------------ */
  useEffect(() => {
    if (!features.length || !window.CSS?.supports?.("overflow", "clip")) return;

    const mobile = window.matchMedia(MOBILE_QUERY);
    let changed = [];

    const restore = () => {
      changed.forEach(([node, property, value]) => {
        node.style.setProperty(property, value[0], value[1]);
      });
      changed = [];
    };

    const apply = () => {
      restore();
      if (!mobile.matches) return;

      let node = sectionRef.current?.parentElement;

      while (node) {
        const style = window.getComputedStyle(node);
        const isRoot =
          node === document.body || node === document.documentElement;

        // On html / body only touch the x axis, so menu or popup
        // scroll locks keep working.
        const properties = isRoot ? ["overflow-x"] : ["overflow-x", "overflow-y"];

        const hidden = properties.filter(
          (property) => style.getPropertyValue(property) === "hidden"
        );

        hidden.forEach((property) => {
          changed.push([
            node,
            property,
            [
              node.style.getPropertyValue(property),
              node.style.getPropertyPriority(property),
            ],
          ]);
          node.style.setProperty(property, "clip", "important");
        });

        node = node.parentElement;
      }
    };

    apply();
    mobile.addEventListener?.("change", apply);

    return () => {
      mobile.removeEventListener?.("change", apply);
      restore();
    };
  }, [features.length]);

  /* ------------------------------------------
     Scroll position -> active feature
  ------------------------------------------ */
  useEffect(() => {
    const count = features.length;
    if (!count) return;

    const mobile = window.matchMedia(MOBILE_QUERY);
    let frame = 0;

    const getMobileIndex = (section, rect) => {
      const sticky = stickyRef.current;
      const stickyTop = parseFloat(window.getComputedStyle(sticky).top) || 0;

      // Distance travelled while the panel is stuck.
      const runway = section.offsetHeight - sticky.offsetHeight;
      if (runway <= 0) return 0;

      const position = clamp((stickyTop - rect.top) / runway, 0, 1) * count;
      const previous = Math.min(activeRef.current, count - 1);

      const staysPut =
        position >= previous - HYSTERESIS &&
        position < previous + 1 + HYSTERESIS;

      return staysPut ? previous : clamp(Math.floor(position), 0, count - 1);
    };

    // Same calculation as the original desktop / tablet code.
    const getDesktopIndex = (section, rect) => {
      const scrollableDistance = section.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);

      const progress =
        scrollableDistance > 0
          ? Math.min(1, scrolled / scrollableDistance)
          : 0;

      return Math.min(count - 1, Math.floor(progress * count));
    };

    const update = () => {
      frame = 0;

      const section = sectionRef.current;
      if (!section || !stickyRef.current) return;

      const rect = section.getBoundingClientRect();

      const next = mobile.matches
        ? getMobileIndex(section, rect)
        : getDesktopIndex(section, rect);

      if (next !== activeRef.current) {
        activeRef.current = next;
        setActiveIndex(next);
      }
    };

    // At most one measurement per animation frame.
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("orientationchange", requestUpdate);
    // Restores the right feature after back/forward navigation.
    window.addEventListener("pageshow", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("orientationchange", requestUpdate);
      window.removeEventListener("pageshow", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [features.length]);

  /* ------------------------------------------
     Keep the active title centred (mobile).
     Writes a CSS variable, so no extra renders.
     Only the mobile CSS reads it.
  ------------------------------------------ */
  useEffect(() => {
    const list = listRef.current;
    const track = trackRef.current;
    if (!list || !track) return;

    const centre = () => {
      const item = track.children[activeIndex];
      if (!item) return;

      const shift =
        list.clientHeight / 2 - (item.offsetTop + item.offsetHeight / 2);

      track.style.setProperty("--mm-title-shift", `${Math.round(shift)}px`);
    };

    centre();

    // Covers rotation, resizing and late web font loading.
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", centre);
      return () => window.removeEventListener("resize", centre);
    }

    const observer = new ResizeObserver(centre);
    observer.observe(list);
    observer.observe(track);

    return () => observer.disconnect();
  }, [activeIndex, features.length]);

  if (!features.length) return null;

  return (
    <>
      <div className="mwebmemate-features-head">
        <h2>{title}</h2>
        <span className="smokeyGradient">{subtitle}</span>
      </div>

      <section
        className="mwebmemate-features-section"
        ref={sectionRef}
        style={{
          "--mm-feature-count": features.length,
          "--mm-top":
            typeof mobileStickyTop === "number"
              ? `${mobileStickyTop}px`
              : mobileStickyTop,
        }}
      >
        <div className="mwebmemate-features-sticky" ref={stickyRef}>
          <div className="mwebmemate-features-layout">

            {/* LEFT CONTENT (top box on mobile) */}
            <div className="mwebmemate-features-left">
              <div className="mwebmemate-features-list" ref={listRef}>
                <div
                  className="mwebmemate-features-track"
                  ref={trackRef}
                  style={{
                    transform: `translateY(calc(50% - ${
                      activeIndex * 56
                    }px - 28px))`,
                  }}
                >
                  {features.map((feature, index) => (
                    <div
                      key={feature.id || index}
                      className={`mwebmemate-feature-item ${
                        index === activeIndex ? "active" : ""
                      }`}
                      aria-current={index === activeIndex ? "true" : undefined}
                    >
                      {feature.title}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE AND CONTENT (bottom box on mobile) */}
            <div className="mwebmemate-features-right">
              {features.map((feature, index) => (
                <div
                  key={feature.id || index}
                  className={`mwebmemate-feature-${
                    feature.id || index
                  } mwebmemate-feature-image ${
                    index === activeIndex ? "active" : ""
                  }`}
                >
                  <div className="gridImageContent">
                    <div className="gridImageWrap">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        loading={index === 0 ? "eager" : "lazy"}
                        draggable="false"
                      />
                    </div>

                    <div className="gridImageContentwrap">
                      <h3>{feature.heading}</h3>

                      <p>{feature.description}</p>

                      {feature.showButton && (
                        <UiStyleButton
                          link1={feature.link}
                          buttonTextdark={feature.button}
                          showButton1={true}
                          className="alignLeft"
                          showButton2={false}
                        />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        <div className="mwebmemate-features-bottom"></div>
      </section>
    </>
  );
}
