import React from "react";
import { Container, Typography, Box, Button, useTheme } from "@mui/material";
import { Home, ArrowBack } from "@mui/icons-material";
import { Link } from "react-router-dom";

const NotFound = () => {
  const theme = useTheme();

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "/";
    }
  };

  const gradientBackground = `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`;

  return (
    <Container maxWidth="md" sx={{ py: 8, textAlign: "center" }}>
      <Typography
        variant="h1"
        component="h1"
        sx={{
          fontSize: { xs: "6rem", md: "8rem" },
          fontWeight: "bold",
          background: gradientBackground,
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          mb: 2,
        }}
      >
        404
      </Typography>
      <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        Page Not Found
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 500, mx: "auto" }}>
        The page you're looking for doesn't exist or has been moved.
      </Typography>
      <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/"
          startIcon={<Home />}
          sx={{
            background: gradientBackground,
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow: `0 6px 20px ${theme.palette.primary.main}80`,
            },
            transition: "all 0.3s ease",
            "&:focus-visible": {
              outline: `2px solid ${theme.palette.primary.main}`,
              outlineOffset: 2,
            },
          }}
          aria-label="Go to home page"
        >
          Go Home
        </Button>
        <Button
          variant="outlined"
          size="large"
          onClick={goBack}
          startIcon={<ArrowBack />}
          sx={{
            transition: "all 0.3s ease",
            "&:hover": {
              transform: "translateY(-2px)",
              borderColor: theme.palette.primary.main,
              backgroundColor: theme.palette.action.hover,
            },
            "&:focus-visible": {
              outline: `2px solid ${theme.palette.primary.main}`,
              outlineOffset: 2,
            },
          }}
          aria-label="Go back to previous page"
        >
          Go Back
        </Button>
      </Box>
    </Container>
  );
};

export default NotFound;
