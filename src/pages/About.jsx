import React, { useCallback } from "react";
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  useTheme,
  alpha,
  Button,
} from "@mui/material";
import {
  School,
  Code,
  CalendarToday,
  LocationOn,
  Download,
} from "@mui/icons-material";

const About = () => {
  const theme = useTheme();

  const education = [
    {
      degree: "BSc in Computer Science",
      institution: "Mahatma Gandhi University",
      year: "2025",
      status: "Graduate",
    },
    {
      degree: "MEA(R)N Stack Web Development Expert Program",
      institution: "Luminar Technolab",
      year: "Ongoing",
      status: "Specializing in Angular and React",
    },
    {
      degree: "C++ Programming Course",
      institution: "G-TEC Computer Education",
      year: "2022",
      status: "Foundation in Programming",
    },
  ];

  const ResumeSection = () => (
  <section>
    <h2>My Resume</h2>
    <a
      href="https://portfolio-ruddy-seven-44.vercel.app/images/Resume%20-%20Luminar%20Technolab%20%C2%A0Full%20Stack%20Developer%20Intern.jpg"
      target="_blank"
      rel="noopener noreferrer"
      download="AparnaSudarsan_Resume.jpg"
    >
      <img
        src="https://portfolio-ruddy-seven-44.vercel.app/images/Resume%20-%20Luminar%20Technolab%20%C2%A0Full%20Stack%20Developer%20Intern.jpg"
        alt="Resume of Aparna Sudarsan - Luminar Technolab Full Stack Developer Intern"
        style={{ maxWidth: "100%", height: "auto", cursor: 'pointer' }}
        loading="lazy"
      />
    </a>
  </section>
);

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ textAlign: "center", mb: 8 }}>
        <Typography
          variant="h2"
          component="h1"
          sx={{
            fontWeight: "bold",
            mb: 2,
            fontSize: { xs: "2.5rem", md: "3rem" },
            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          About Me
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            maxWidth: 800,
            mx: "auto",
            lineHeight: 1.6,
            fontSize: { xs: "1rem", md: "1.25rem" },
            mb: 4,
          }}
        >
          A passionate full-stack developer with a strong foundation in computer science
          and a growing expertise in modern web technologies. I love turning ideas into
          interactive, user-friendly applications.
        </Typography>

        <Button
          variant="contained"
          size="large"
          startIcon={<Download />}
          onClick={handleDownloadResume}
          sx={{
            px: 4,
            py: 1.5,
            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            fontWeight: 600,
            fontSize: "1rem",
            borderRadius: 2,
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow: `0 8px 25px ${alpha(theme.palette.primary.main, 0.4)}`,
            },
            transition: "all 0.3s ease",
          }}
        >
          Download Resume
        </Button>
      </Box>

      <Box
        component="section"
        aria-label="My Journey"
        sx={{ mb: 8 }}
      >
        <Card
          sx={{
            background:
              theme.palette.mode === "dark"
                ? `linear-gradient(135deg, ${alpha(
                    theme.palette.primary.dark,
                    0.1
                  )} 0%, ${alpha(theme.palette.secondary.dark, 0.1)} 100%)`
                : `linear-gradient(135deg, ${alpha(
                    theme.palette.primary.light,
                    0.05
                  )} 0%, ${alpha(theme.palette.secondary.light, 0.05)} 100%)`,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.1)}`,
            transition: "all 0.3s ease",
            "&:hover": {
              boxShadow: `0 12px 48px ${alpha(theme.palette.primary.main, 0.15)}`,
              borderColor: alpha(theme.palette.primary.main, 0.3),
            },
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 4 }}>
              <Box
                sx={{
                  width: 50,
                  height: 50,
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Code sx={{ fontSize: 24, color: "white" }} />
              </Box>
              <Typography variant="h4" component="h2" sx={{ fontWeight: 600 }}>
                My Journey
              </Typography>
            </Box>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 1.8, mb: 2 }}
                >
                  My tech journey began in 2022 with a C++ course at G-TEC Computer Education,
                  which sparked my passion for programming and problem-solving. This foundational
                  experience opened my eyes to the endless possibilities in software development.
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 1.8 }}
                >
                  After completing my BSc in Computer Science from Mahatma Gandhi University in 2025,
                  I decided to specialize in modern web technologies. I'm currently pursuing the
                  MEA(R)N Stack Web Development Expert Program at Luminar Technolab, with a focus
                  on Angular and React.
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 1.8, mb: 2 }}
                >
                  Through two valuable internships - a PHP-focused mini-project at CADD Centre
                  and a Python main project at Soften Technologies - I've gained practical
                  experience in both frontend and backend development.
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 1.8 }}
                >
                  I'm passionate about building dynamic, scalable, and user-friendly applications.
                  I enjoy learning new tools, experimenting with frameworks, and staying ahead
                  in the ever-evolving tech landscape.
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>

      <Box component="section" aria-label="Education">
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 4 }}>
          <Box
            sx={{
              width: 50,
              height: 50,
              background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <School sx={{ fontSize: 24, color: "white" }} />
          </Box>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600 }}>
            Education
          </Typography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {education.map((edu) => (
            <Card
              key={`${edu.degree}-${edu.institution}`}
              sx={{
                background:
                  theme.palette.mode === "dark"
                    ? `linear-gradient(135deg, ${alpha(theme.palette.primary.dark, 0.08)} 0%, ${alpha(
                        theme.palette.secondary.dark,
                        0.08
                      )} 100%)`
                    : `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.04)} 0%, ${alpha(
                        theme.palette.secondary.light,
                        0.04
                      )} 100%)`,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.12)}`,
                  borderColor: alpha(theme.palette.primary.main, 0.2),
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}
                    >
                      {edu.degree}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1 }}>
                      <LocationOn sx={{ fontSize: 16, color: "secondary.main" }} />
                      <Typography variant="body2" color="text.secondary">
                        {edu.institution}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {edu.status}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      color: "secondary.main",
                    }}
                  >
                    <CalendarToday sx={{ fontSize: 16 }} />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {edu.year}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Container>
  );
};

export default About;
