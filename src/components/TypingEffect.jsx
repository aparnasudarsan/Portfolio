import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, useTheme } from "@mui/material";

const TypingEffect = ({
  texts = [],
  speed = 100,
  deleteSpeed = 50,
  delay = 2000,
  variant = "body1",
  color = "text.primary",
  cursorColor = "primary.main",
  gradient = false,
  sx = {},
}) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const theme = useTheme();

  const pauseRef = useRef(false);

  useEffect(() => {
    if (!texts.length) return;
    let timer;

    if (!pauseRef.current) {
      const current = texts[currentIndex];
      if (isDeleting) {
        if (currentText.length > 0) {
          timer = setTimeout(() => setCurrentText(current.slice(0, currentText.length - 1)), deleteSpeed);
        } else {
          setIsDeleting(false);
          setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
        }
      } else {
        if (currentText.length < current.length) {
          timer = setTimeout(() => setCurrentText(current.slice(0, currentText.length + 1)), speed);
        } else {
          pauseRef.current = true;
          timer = setTimeout(() => {
            pauseRef.current = false;
            setIsDeleting(true);
          }, delay);
        }
      }
    }
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentIndex, texts, speed, deleteSpeed, delay]);

  useEffect(() => {
    const cursorInterval = setInterval(() => setShowCursor((v) => !v), 530);
    return () => clearInterval(cursorInterval);
  }, []);

  const resolvedCursorColor = theme.palette[cursorColor]?.main 
    || theme.palette[cursorColor]?.primary 
    || cursorColor 
    || theme.palette.primary.main;

  return (
    <Box component="span" sx={{ display: "inline-flex", alignItems: "center", ...sx }}>
      <Typography
        variant={variant}
        component="span"
        color={color}
        sx={{
          fontWeight: 500,
          minHeight: "1.2em",
          ...(gradient && {
            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }),
        }}
      >
        {currentText}
      </Typography>
      <Box
        component="span"
        sx={{
          width: 2,
          height: "1.2em",
          backgroundColor: resolvedCursorColor,
          marginLeft: 0.5,
          opacity: showCursor ? 1 : 0,
          transition: "opacity 0.2s",
        }}
        aria-hidden="true"
      />
    </Box>
  );
};

export default TypingEffect;
