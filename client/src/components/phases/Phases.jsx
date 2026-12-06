import { useEffect, useRef } from "react";
import { getTimeThemeName } from "../usefulFunctions/TimeTheme";

const CanvasComponent = ({ width = 600, height = 180 }) => {
  const canvasRef = useRef(null);
  const theme = getTimeThemeName();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");
    if (!context) return undefined;

    const drawScene = () => {
      context.clearRect(0, 0, width, height);
      const centerX = width / 2;
      const baseline = height - 12;
      const radius = width * 0.43;

      context.beginPath();
      context.arc(centerX, baseline, radius, Math.PI, 2 * Math.PI);
      context.strokeStyle = theme === "night"
        ? "rgba(185, 201, 255, 0.3)"
        : "rgba(215, 120, 63, 0.28)";
      context.lineWidth = 2;
      context.stroke();

      context.beginPath();
      context.moveTo(width * 0.08, baseline);
      context.lineTo(width * 0.92, baseline);
      context.strokeStyle = theme === "night"
        ? "rgba(185, 201, 255, 0.14)"
        : "rgba(31, 65, 75, 0.12)";
      context.stroke();

      const now = new Date();
      const daylightProgress = Math.min(1, Math.max(0, (now.getHours() - 6) / 12));
      const angle = Math.PI + daylightProgress * Math.PI;
      const x = centerX + radius * Math.cos(angle);
      const y = baseline + radius * Math.sin(angle);

      context.beginPath();
      context.arc(x, y, 10, 0, Math.PI * 2);
      context.fillStyle = theme === "night" ? "#c4d2ff" : "#e68e4d";
      context.shadowColor = context.fillStyle;
      context.shadowBlur = 18;
      context.fill();
      context.shadowBlur = 0;
    };

    drawScene();
    const intervalId = setInterval(drawScene, 60000);
    return () => clearInterval(intervalId);
  }, [height, theme, width]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      aria-label="Illustration of the sun's position across the sky"
      role="img"
    />
  );
};

export default CanvasComponent;
