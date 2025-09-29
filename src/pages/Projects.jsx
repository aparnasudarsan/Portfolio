import React from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  useTheme,
  alpha,
} from "@mui/material";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";

const fadeInUpKeyframe = {
  '@keyframes fadeInUp': {
    from: { transform: 'translateY(40px)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
  },
};

const Projects = () => {
  const theme = useTheme();

  const projects = [
    {
      title: "Click2Dine - Restaurant Website",
      description:
        "A responsive restaurant website that marks my entry into web development. Features an interactive food menu with hover effects, chef showcase section, customer testimonials, and contact form with location mapping.",
      image: "https://images.pexels.com/photos/31321857/pexels-photo-31321857.jpeg",
      technologies: ["HTML5", "CSS3", "Flexbox", "Grid", "Font Awesome"],
      liveUrl: "https://aparnasudarsan.github.io/Click2Dine/",
      githubUrl: "https://github.com/aparnasudarsan/Click2Dine",
      category: "Frontend",
      highlights: [
        "Single-page application with pure HTML5 and CSS3",
        "Interactive food menu with smooth transitions",
        "Chef showcase with professional profiles",
        "Fully responsive design across all devices",
        "Customer testimonials section",
      ],
    },
    {
      title: "Wanderlust Adventures - Travel Blog",
      description:
        "A responsive travel blogging website built with Bootstrap 5. Features immersive homepage with carousel, categorized blog sections, destination guides with accordion navigation, and team profiles.",
      image: "https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg",
      technologies: ["HTML5", "CSS3", "Bootstrap 5", "Google Fonts", "JavaScript"],
      liveUrl: "https://travel-website-pink-six.vercel.app/",
      githubUrl: "https://github.com/aparnasudarsan/Travel-Website",
      category: "Frontend",
      highlights: [
        "Bootstrap carousel for hero banners",
        "Categorized blog (Adventure, Cultural, Food & Drink)",
        "Accordion-style destination guides",
        "Responsive grid layouts with Bootstrap",
        "Social media integration",
      ],
    },
    {
      title: "Craft Haven - E-commerce Platform",
      description:
        "A handmade crafts e-commerce website celebrating artisan crafts. Features product showcases, shopping cart functionality, about us page highlighting artisan stories, and integrated Google Maps for contact.",
      image: "https://images.pexels.com/photos/7216835/pexels-photo-7216835.jpeg",
      technologies: ["HTML5", "CSS3", "JavaScript", "Google Fonts", "CSS Grid"],
      liveUrl: "https://craft-haven.vercel.app/",
      githubUrl: "https://github.com/aparnasudarsan/Craft-Haven",
      category: "Frontend",
      highlights: [
        "Custom CSS Grid and Flexbox layouts",
        "Shopping cart functionality with order summary",
        "Product pages for Clay Pottery, Baskets, Mugs, Necklaces",
        "Warm, earthy color palette design",
        "Google Maps integration",
      ],
    },
    {
      title: "Modern Web Calculator",
      description:
        "A stylish, responsive calculator with glass morphism design and smooth functionality. Features keyboard support, percentage calculations, backspace functionality, and handles edge cases like division by zero.",
      image: "https://wallpapers.com/images/featured/calculator-background-9idet8pma9adeqd5.jpg",
      technologies: ["HTML5", "CSS3", "JavaScript ES6", "Glass Morphism"],
      liveUrl: "https://aparnasudarsan.github.io/calculator/",
      githubUrl: "https://github.com/aparnasudarsan/calculator",
      category: "Frontend",
      highlights: [
        "Glass morphism design with glowing accents",
        "Object-oriented JavaScript with DOM events",
        "Keyboard input support for faster calculations",
        "Context-aware percentage logic",
        "Mobile-first responsive approach",
      ],
    },
  ];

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
          My Projects
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            maxWidth: 800,
            mx: "auto",
            lineHeight: 1.6,
            fontSize: { xs: "1rem", md: "1.25rem" },
          }}
        >
          A showcase of my web development journey, featuring responsive websites,
          interactive applications, and modern UI/UX implementations.
        </Typography>
      </Box>

      <Grid container spacing={4} sx={fadeInUpKeyframe}>
        {projects.map((project, index) => (
          <Grid
            item
            xs={12}
            md={6}
            key={project.title}
            sx={{
              animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
            }}
          >
            <ProjectCard {...project} />
          </Grid>
        ))}
      </Grid>

      <Box
        sx={{
          textAlign: "center",
          py: 8,
          mb: 8,
          background:
            theme.palette.mode === "dark"
              ? `linear-gradient(135deg, ${alpha(theme.palette.primary.dark, 0.1)} 0%, ${alpha(
                  theme.palette.secondary.dark,
                  0.1
                )} 100%)`
              : `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.05)} 0%, ${alpha(
                  theme.palette.secondary.light,
                  0.05
                )} 100%)`,
          borderRadius: 4,
          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
        }}
      >
        <Typography
          variant="h3"
          component="h2"
          sx={{
            fontWeight: "bold",
            mb: 2,
            fontSize: { xs: "2rem", md: "2.5rem" },
            background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Let's Build Something Amazing Together
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            maxWidth: 600,
            mx: "auto",
            mb: 4,
            lineHeight: 1.6,
            fontSize: { xs: "1rem", md: "1.125rem" },
          }}
        >
          I'm always excited to work on new projects and collaborate with fellow developers.
          Have an idea you'd like to bring to life?
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/contact"
            sx={{
              px: 4,
              py: 1.5,
              minWidth: "180px",
              background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              fontWeight: 600,
              fontSize: "1rem",
              borderRadius: 2,
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: `0 12px 30px ${alpha(theme.palette.primary.main, 0.4)}`,
              },
              transition: "all 0.3s ease",
            }}
          >
            Start a Project
          </Button>
          <Button
            variant="outlined"
            size="large"
            href="https://github.com/aparnasudarsan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View GitHub profile"
            sx={{
              px: 4,
              py: 1.5,
              minWidth: "180px",
              fontWeight: 600,
              fontSize: "1rem",
              borderRadius: 2,
              borderColor: alpha(theme.palette.primary.main, 0.6),
              color: theme.palette.primary.main,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-2px)",
                borderColor: theme.palette.primary.main,
                backgroundColor: alpha(theme.palette.primary.main, 0.08),
                boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.2)}`,
              },
            }}
          >
            View GitHub
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Projects;
