"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const images = [
  "https://picsum.photos/800/500?1",
  "https://picsum.photos/800/500?2",
  "https://picsum.photos/800/500?3",
  "https://picsum.photos/800/500?4",
  "https://picsum.photos/800/500?5",
];

export default function PremiumCarousel() {
  const [index, setIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024,
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getImageStyle = (position) => {
    const isMobile = windowWidth < 640;

    let scale = 0.62;
    let y = 55;
    let z = 0;
    let opacity = 0;

    if (position === 0) {
      scale = 1;
      y = 0;
      z = 30;
      opacity = 1;
    } else if (position === 1 || position === images.length - 1) {
      scale = isMobile ? 0.85 : 0.82;
      y = isMobile ? 20 : 26;
      z = 15;
      opacity = 1;
    } else if (position === 2 || position === images.length - 2) {
      scale = isMobile ? 0.7 : 0.65;
      y = isMobile ? 40 : 50;
      z = 5;
      opacity = 0.55;
    }

    return { scale, y, z, opacity };
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        padding: "0 8px",
        userSelect: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          height: windowWidth < 640 ? "400px" : "500px",
          width: "100%",
          maxWidth: "100vw",
        }}
      >
        {images.map((img, i) => {
          const position = (i - index + images.length) % images.length;
          const { scale, y, z, opacity } = getImageStyle(position);

          const isVisible =
            position === 0 ||
            position === 1 ||
            position === images.length - 1 ||
            (!windowWidth < 640 &&
              (position === 2 || position === images.length - 2));
          if (!isVisible) return null;

          const left =
            position === 0
              ? "50%"
              : position === 1
                ? "65%"
                : position === images.length - 1
                  ? "35%"
                  : position === 2
                    ? "80%"
                    : "20%";

          return (
            <motion.div
              key={i}
              style={{
                position: "absolute",
                zIndex: z,
                left,
                transform: "translateX(-50%)",
              }}
              animate={{ scale, y, opacity }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              whileHover={position === 0 ? { scale: scale * 1.05 } : {}}
            >
              <img
                src={img}
                alt={`Slide ${i + 1}`}
                style={{
                  width: windowWidth < 640 ? "220px" : "400px",
                  height: "auto",
                  borderRadius: "16px",
                  objectFit: "cover",
                  boxShadow:
                    position === 0
                      ? "0 20px 50px rgba(168,85,247,0.45), 0 0 30px rgba(168,85,247,0.2)"
                      : "0 10px 30px rgba(168,85,247,0.2)",
                  border:
                    position === 0
                      ? "1.5px solid rgba(216,180,254,0.35)"
                      : "1px solid rgba(168,85,247,0.15)",
                  display: "block",
                  transition: "box-shadow 0.3s ease",
                }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
