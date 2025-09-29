import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  useTheme,
  alpha,
} from "@mui/material";
import {
  ArrowForward,
  Code,
  Storage,
  Language,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import SocialLinks from "../components/SocialLinks";

const keyframes = {
  '@keyframes blink': {
    '0%, 50%': { borderColor: 'primary.main' },
    '51%, 100%': { borderColor: 'transparent' },
  },
  '@keyframes fadeInUp': {
    from: { transform: 'translateY(30px)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
  },
  '@keyframes slideInUp': {
    from: { transform: 'translateY(40px)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
  },
};

const TypingEffect = ({ texts, typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000 }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseTime);
      return () => clearTimeout(pauseTimer);
    }

    const current = texts[currentIndex];

    const timer = setTimeout(() => {
      if (!isDeleting && !isPaused) {
        if (currentText === current) {
          setIsPaused(true);
        } else {
          setCurrentText(current.substring(0, currentText.length + 1));
        }
      } else if (isDeleting && !isPaused) {
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
        } else {
          setCurrentText(currentText.substring(0, currentText.length - 1));
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, isPaused, currentIndex, texts, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <Box
      component="span"
      aria-label="typing text effect"
      sx={{
        color: 'primary.main',
        fontWeight: 'bold',
        minHeight: '1.2em',
        display: 'inline-block',
        borderRight: '2px solid',
        borderColor: 'primary.main',
        animation: 'blink 1s infinite',
        px: 0.5,
        ...keyframes['@keyframes blink'],
      }}
    >
      {currentText}
    </Box>
  );
};

const Home = () => {
  const theme = useTheme();

  const skills = [
    { 
      name: "Frontend Development", 
      icon: Language, 
      description: "React, Angular, HTML5, CSS3, JavaScript" 
    },
    { 
      name: "Backend Development", 
      icon: Storage, 
      description: "Node.js, Python, PHP" 
    },
    { 
      name: "Programming", 
      icon: Code, 
      description: "JavaScript, C++" 
    }
  ];

  const typingTexts = [
    "Full-Stack Developer",
    "React Enthusiast", 
    "Problem Solver",
    "Tech Explorer"
  ];

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          py: { xs: 8, md: 12, lg: 16 },
          background: theme.palette.mode === 'dark' 
            ? 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 50%, #2d1b69 100%)'
            : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          display: 'flex',
          alignItems: 'center',
          minHeight: '80vh',
          '@keyframes fadeInUp': keyframes['@keyframes fadeInUp'],
        }}
      >
        <Container maxWidth="lg">
          <Grid container justifyContent="center">
            <Grid item xs={12} md={10} lg={8}>
              <Box
                sx={{
                  textAlign: 'center',
                  animation: 'fadeInUp 0.8s ease-out',
                }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 'medium',
                    letterSpacing: 2,
                    fontSize: '0.75rem',
                    display: 'block',
                    mb: 3,
                  }}
                >
                  Welcome to my portfolio
                </Typography>
                
                <Typography
                  variant="h2"
                  component="h1"
                  sx={{
                    fontWeight: 'bold',
                    fontSize: { 
                      xs: '2.5rem', 
                      sm: '3rem', 
                      md: '3.5rem', 
                      lg: '4rem' 
                    },
                    lineHeight: 1.1,
                    mb: 3,
                  }}
                >
                  Hi, I'm{" "}
                  <Box
                    component="span"
                    sx={{
                      background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent',
                      display: 'inline-block',
                    }}
                  >
                    Aparna
                  </Box>
                </Typography>

                <Typography
                  variant="h4"
                  component="div"
                  sx={{
                    fontWeight: 'bold',
                    fontSize: { 
                      xs: '1.5rem', 
                      sm: '1.75rem', 
                      md: '2rem' 
                    },
                    lineHeight: 1.2,
                    mb: 3,
                    minHeight: '60px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: 1,
                  }}
                >
                  I'm a{" "}
                  <TypingEffect 
                    texts={typingTexts} 
                    typingSpeed={80}
                    deletingSpeed={40}
                    pauseTime={1500}
                  />
                </Typography>
                
                <Typography
                  variant="h6"
                  color="text.secondary"
                  sx={{
                    lineHeight: 1.7,
                    mb: 4,
                    fontSize: { 
                      xs: '1rem', 
                      md: '1.125rem' 
                    },
                    px: { xs: 2, sm: 0 },
                  }}
                >
                  Computer Science graduate passionate about building dynamic, scalable, 
                  and user-friendly web applications. Currently specializing in the MEA(R)N 
                  stack with hands-on experience in modern web technologies.
                </Typography>

                <Box 
                  sx={{ 
                    display: 'flex', 
                    flexDirection: { xs: 'column', sm: 'row' }, 
                    gap: 2, 
                    mb: 5, 
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    component={Link}
                    to="/projects"
                    endIcon={<ArrowForward />}
                    sx={{
                      px: 4,
                      py: 1.5,
                      minWidth: '200px',
                      background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: `0 8px 25px ${alpha(theme.palette.primary.main, 0.3)}`,
                      },
                      transition: 'all 0.3s ease',
                      fontSize: '1rem',
                      fontWeight: 600,
                    }}
                  >
                    View My Work
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    component={Link}
                    to="/contact"
                    sx={{
                      px: 4,
                      py: 1.5,
                      minWidth: '200px',
                      transition: 'all 0.3s ease',
                      fontSize: '1rem',
                      fontWeight: 600,
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        borderColor: 'primary.main',
                        backgroundColor: alpha(theme.palette.primary.main, 0.04),
                      },
                    }}
                  >
                    Get In Touch
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                  <SocialLinks size="large" />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          py: { xs: 8, md: 12 },
          backgroundColor: alpha(theme.palette.background.paper, 0.7),
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h3"
              component="h2"
              sx={{
                fontWeight: 'bold',
                mb: 3,
                fontSize: { xs: '2rem', md: '2.5rem' },
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              What I Do
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6,
                fontSize: { xs: '1rem', md: '1.125rem' },
                px: { xs: 2, sm: 0 },
              }}
            >
              Specialized in modern web technologies with a focus on creating 
              exceptional user experiences and robust backend solutions.
            </Typography>
          </Box>

          <Grid container spacing={3} justifyContent="center">
            {skills.map((skill, index) => (
              <Grid 
                item 
                xs={12} 
                sm={6} 
                md={4} 
                key={skill.name}
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <Card
                  sx={{
                    width: '100%',
                    maxWidth: '320px',
                    height: '100%',
                    background: theme.palette.mode === 'dark'
                      ? `linear-gradient(145deg, ${alpha(theme.palette.primary.dark, 0.1)} 0%, ${alpha(theme.palette.secondary.dark, 0.1)} 100%)`
                      : `linear-gradient(145deg, ${alpha(theme.palette.primary.light, 0.05)} 0%, ${alpha(theme.palette.secondary.light, 0.05)} 100%)`,
                    border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                    transition: 'all 0.4s ease',
                    animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 12px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                      borderColor: alpha(theme.palette.primary.main, 0.3),
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Box
                      sx={{
                        width: 70,
                        height: 70,
                        mx: 'auto',
                        background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3,
                        transition: 'all 0.3s ease',
                        '.MuiCard-root:hover &': {
                          transform: 'scale(1.1)',
                        },
                      }}
                    >
                      <skill.icon
                        sx={{
                          fontSize: 32,
                          color: 'white',
                        }}
                      />
                    </Box>

                    <Typography
                      variant="h6"
                      component="h3"
                      gutterBottom
                      sx={{ 
                        fontWeight: 600,
                        fontSize: '1.1rem',
                        mb: 2,
                      }}
                    >
                      {skill.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        lineHeight: 1.5,
                        fontSize: '0.9rem',
                      }}
                    >
                      {skill.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Box sx={{ 
        py: { xs: 8, md: 12 },
        background: theme.palette.mode === 'dark'
          ? `linear-gradient(135deg, ${alpha(theme.palette.primary.dark, 0.1)} 0%, ${alpha(theme.palette.secondary.dark, 0.1)} 100%)`
          : `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.05)} 0%, ${alpha(theme.palette.secondary.light, 0.05)} 100%)`,
      }}>
        <Container maxWidth="lg">
          <Grid 
            container 
            spacing={4} 
            justifyContent="center"
            alignItems="center"
          >
            <Grid item xs={12}>
              <Typography 
                variant="h4" 
                component="h3" 
                align="center"
                sx={{
                  fontWeight: 'bold',
                  mb: 4,
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                Ready to Build Something Amazing?
              </Typography>
              <Typography 
                variant="h6" 
                align="center" 
                color="text.secondary"
                sx={{ mb: 4 }}
              >
                Let's collaborate to bring your ideas to life with cutting-edge technology
              </Typography>
              <Box sx={{ textAlign: 'center' }}>
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  to="/contact"
                  endIcon={<ArrowForward />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: `0 8px 25px ${alpha(theme.palette.primary.main, 0.3)}`,
                    },
                    transition: 'all 0.3s ease',
                    fontSize: '1rem',
                    fontWeight: 600,
                  }}
                >
                  Start a Project
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
