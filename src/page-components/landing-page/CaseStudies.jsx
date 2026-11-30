
"use client";

import { useEffect, useRef } from "react";
import "./CaseStudies.css";
import UiStyleButton from "@/layout/hover-button/UiStyleButton";

const caseStudyColumns = [
  [
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img01.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img04.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img03.jpg", height: 276, slug: "provinyl" },
  ],
  [
    { type: "video", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/potrait-memate-provinyl.mp4", poster: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img02.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img05.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img06.jpg", height: 276 },
  ],
  [
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img07.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img08.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img09.jpg", height: 276 },
  ],
  [
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img10.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img11.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img14.jpg", height: 276 },
  ],
  [
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img13.jpg", height: 276 },
    { type: "video", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/assets/MeMate+x+Camerafix-vertical_1215-subs.mp4", poster: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img12.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img15.jpg", height: 276 },
  ],
  [
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img16.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img17.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img18.jpg", height: 276 },
  ],
  [
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img19.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img20.jpg", height: 276 },
    { type: "image", src: "https://memate-website.s3.ap-southeast-2.amazonaws.com/case-studies-gallerys/case-studies-img21.jpg", height: 276 },
  ],
];

export default function CaseStudies() {
  const galleryRef = useRef(null);

  useEffect(() => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    const columns = Array.from(
      gallery.querySelectorAll(".case-studies-column")
    );

    let rafId = null;

    const clamp = (value, min, max) =>
      Math.min(max, Math.max(min, value));

    // Target offsets for desktop, tablet and mobile.
    const getColumnOffsets = () => {
      const width = window.innerWidth;
      const count = columns.length;

      if (width <= 380) {
        return [0, 25, 0];
      }

      if (width <= 600) {
        return [0, 30, 30, 0];
      }

      if (width <= 991) {
        return [0, 30, 60, 90, 60, 30, 0];
      }

      return [0, 30, 60, 90, 60, 30, 0];
    };

    const updateGallery = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        const rect = gallery.getBoundingClientRect();

        // Animation begins when the gallery enters the viewport.
        const startPoint = window.innerHeight * 0.95;
        const animationDistance = window.innerHeight * 0.8;

        const progress = clamp(
          (startPoint - rect.top) / animationDistance,
          0,
          1
        );

        // Smooth easing
        const easedProgress =
          progress * progress * (3 - 2 * progress);

        const offsets = getColumnOffsets();

        // Animate only the top position of each column.
        columns.forEach((column, index) => {
          const targetOffset = offsets[index] || 0;

          const currentOffset =
            targetOffset * easedProgress;

          column.style.marginTop = `${currentOffset.toFixed(2)}px`;
        });
      });
    };

    updateGallery();

    window.addEventListener("scroll", updateGallery, {
      passive: true,
    });

    window.addEventListener("resize", updateGallery);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      window.removeEventListener("scroll", updateGallery);
      window.removeEventListener("resize", updateGallery);
    };
  }, []);

  return (
    <section className="case-studies-section">

      {/* Heading */}
      <div className="case-studies-heading">
        <h2>Case studies</h2>

        <p>
          Trades, agencies, workshops and service teams across Australia run
          their day on MeMate — from the first quote to the final invoice.
        </p>
      </div>

      {/* Scroll Animated Masonry Gallery */}
      <div
        className="case-studies-gallery"
        ref={galleryRef}
      >
        {caseStudyColumns.map((column, columnIndex) => (
          <div
            className="case-studies-column"
            key={columnIndex}
          >
            {column.map((item, index) => (
              <div
                className="case-study-card"
                key={`${columnIndex}-${index}`}
                style={{
                  height: item.height,
                }}
              >
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    controls={false}
                    controlsList="nodownload noplaybackrate nofullscreen noremoteplayback"
                  >
                    Your browser does not support video.
                  </video>
                ) : (
                  <img
                    src={item.src}
                    alt={`MeMate case study ${columnIndex + 1}-${index + 1}`}
                    loading="lazy"
                  />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="case-studies-cta">
        <h3>One demo you won't forget</h3>

        <p>
          Try it for yourself and see the difference - we'll set it up with
          you, one-to-one.
        </p>

        <UiStyleButton
          link1="https://app.memate.com.au/requestdemo"
          buttonTextdark="Book a Demo"
          showButton1={true}
          showButton2={false}
        />
      </div>

    </section>
  );
}
