import React from "react";
import { Box, Container, Typography, useTheme } from "@mui/material";
import { Favorite } from "@mui/icons-material";

const Footer = () => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        borderTop: `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.palette.background.paper,
        py: 3,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            color: theme.palette.text.secondary,
            textAlign: 'center'
          }}
        >
          <Typography variant="body2">
            {"\u00A9"} {currentYear} Aparna Sudarsan.
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="body2" component="span">
              Made with
            </Typography>
            <Favorite
              fontSize="small"
              sx={{ mx: 0.5, color: theme.palette.error.main }}
              aria-label="love"
            />
            <Typography variant="body2" component="span">
              and React
            </Typography>
          </Box>
          <Typography variant="body2">
            | Full-Stack Developer
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
