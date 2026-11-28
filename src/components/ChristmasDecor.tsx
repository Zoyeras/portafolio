import type { CSSProperties } from "react";

const SNOWFLAKES = [
  { left: "4%", size: 6, delay: -2, duration: 17, drift: 30, opacity: 0.5 },
  { left: "11%", size: 4, delay: 3.2, duration: 21, drift: -24, opacity: 0.35 },
  { left: "19%", size: 8, delay: -6.5, duration: 15, drift: 18, opacity: 0.55 },
  { left: "27%", size: 5, delay: 1.4, duration: 19, drift: -32, opacity: 0.4 },
  { left: "34%", size: 7, delay: -8.1, duration: 16, drift: 26, opacity: 0.5 },
  { left: "42%", size: 4, delay: 4.6, duration: 22, drift: -18, opacity: 0.3 },
  { left: "49%", size: 6, delay: -10.2, duration: 18, drift: 34, opacity: 0.45 },
  { left: "57%", size: 9, delay: 2.3, duration: 14, drift: -26, opacity: 0.6 },
  { left: "64%", size: 5, delay: -7.4, duration: 20, drift: 22, opacity: 0.4 },
  { left: "71%", size: 7, delay: -12.1, duration: 16, drift: -30, opacity: 0.5 },
  { left: "78%", size: 4, delay: 5.5, duration: 23, drift: 16, opacity: 0.3 },
  { left: "85%", size: 8, delay: -9.3, duration: 15, drift: -22, opacity: 0.55 },
  { left: "92%", size: 5, delay: 0.8, duration: 19, drift: 28, opacity: 0.4 },
  { left: "97%", size: 6, delay: -6.1, duration: 17, drift: -16, opacity: 0.45 },
];

export const Snowfall = () => (
  <div className="snowfall" aria-hidden="true">
    {SNOWFLAKES.map((flake, index) => (
      <span
        key={index}
        className="snowfall__flake"
        style={
          {
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            "--snow-drift": `${flake.drift}px`,
          } as CSSProperties
        }
      />
    ))}
  </div>
);

export const ChristmasLights = () => (
  <div className="christmas-lights" aria-hidden="true">
    {Array.from({ length: 18 }, (_, index) => (
      <span
        key={index}
        className="christmas-lights__bulb"
        style={{ animationDelay: `${(index % 6) * 0.4}s` }}
      />
    ))}
  </div>
);

export const SantaHat = () => (
  <div className="santa-hat" aria-hidden="true">
    <span className="santa-hat__cone" />
    <span className="santa-hat__brim" />
    <span className="santa-hat__pom" />
  </div>
);

export const ChristmasTree = () => (
  <div className="christmas-tree" aria-hidden="true">
    <span className="christmas-tree__star">✦</span>
    <span className="christmas-tree__layer christmas-tree__layer--one" />
    <span className="christmas-tree__layer christmas-tree__layer--two" />
    <span className="christmas-tree__layer christmas-tree__layer--three" />
    <span className="christmas-tree__trunk" />
  </div>
);
