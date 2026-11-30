
"use client";

import { useEffect, useRef, useState } from "react";
import "./StickyFeatures.css";
import UiStyleButton from "@/layout/hover-button/UiStyleButton";

export default function StickyFeatures({
  features = [],
  title = "meMate",
  subtitle = "features",
}) {
  const sectionRef = useRef(null);
  const tickingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);


useEffect(() => {
  if (!features.length) return;

  const updateActiveFeature = () => {
    if (!sectionRef.current) return;

    const section = sectionRef.current;
    const rect = section.getBoundingClientRect();

    let index = 0;

    if (window.innerWidth <= 767) {
      const featureItems = section.querySelectorAll(
        ".mwebmemate-feature-item"
      );

      const triggerPoint = window.innerHeight * 0.45;

      let closestIndex = 0;
      let closestDistance = Infinity;

      featureItems.forEach((item, i) => {
        const itemRect = item.getBoundingClientRect();

        const distance = Math.abs(
          itemRect.top + itemRect.height / 2 - triggerPoint
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = i;
        }
      });

      index = closestIndex;
    } else {
      const scrollableDistance =
        section.offsetHeight - window.innerHeight;

      const scrolled = Math.max(0, -rect.top);

      const progress =
        scrollableDistance > 0
          ? Math.min(1, scrolled / scrollableDistance)
          : 0;

      index = Math.min(
        features.length - 1,
        Math.floor(progress * features.length)
      );
    }

    setActiveIndex((previous) =>
      previous !== index ? index : previous
    );

    tickingRef.current = false;
  };

  const handleScroll = () => {
    if (!tickingRef.current) {
      window.requestAnimationFrame(updateActiveFeature);
      tickingRef.current = true;
    }
  };

  updateActiveFeature();

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  window.addEventListener("resize", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", handleScroll);
  };
}, [features.length]);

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
      >
        <div className="mwebmemate-features-sticky">
          <div className="mwebmemate-features-layout">

            {/* LEFT CONTENT */}
            <div className="mwebmemate-features-left">
              <div className="mwebmemate-features-list">
                <div
                  className="mwebmemate-features-track"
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
                    >
                      {feature.title}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE AND CONTENT */}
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
                    <img
                      src={feature.image}
                      alt={feature.title}
                      loading={index === 0 ? "eager" : "lazy"}
                      draggable="false"
                    />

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
