import { Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";

function AutoScaleText({
  children,
  // width
  defaultFontSize = 16,
  min = 5
}: {
  children: React.ReactNode;
  defaultFontSize?: number;
  min?: number;
  max?: number;
  // width: number;
}) {
  const containerRef = useRef(null);
  const [fontSize, setFontSize] = useState(defaultFontSize);

  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      const container = containerRef.current;
      if (container) {
        const { offsetWidth, scrollWidth } = container;
        if (fontSize === min) return;
        if (scrollWidth > offsetWidth) {
          setFontSize((prev) => Math.max(prev - 1, min)); // Minimum font size of min
        }
      }
    });

    if (containerRef.current) resizeObserver.observe(containerRef.current);

    return () => resizeObserver.disconnect();
  }, [fontSize]);

  return (
    <Typography
      ref={containerRef}
      sx={{
        fontSize: `${fontSize}px`,
        whiteSpace: "nowrap",
        overflow: "hidden",
        width: "100%",
        textAlign: "center"
      }}
    >
      {children}
    </Typography>
  );
}

export default AutoScaleText;
