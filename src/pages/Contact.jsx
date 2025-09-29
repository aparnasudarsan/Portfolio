import React, { useState, useCallback } from "react";
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  CardHeader,
  Button,
  TextField,
  Grid,
  useTheme,
  alpha,
  CircularProgress,
  Alert,
  Snackbar,
} from "@mui/material";
import { Email, LocationOn, AccessTime, Send } from "@mui/icons-material";
import SocialLinks from "../components/SocialLinks";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const theme = useTheme();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const showSnackbar = useCallback((message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const validateForm = () => {
    const { name, email, subject, message } = formData;

    if (!name.trim()) {
      showSnackbar("Please enter your name.", "error");
      return false;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showSnackbar("Please enter a valid email address.", "error");
      return false;
    }
    if (!subject.trim()) {
      showSnackbar("Please enter a subject.", "error");
      return false;
    }
    if (!message.trim() || message.length < 10) {
      showSnackbar("Please enter a message with at least 10 characters.", "error");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      showSnackbar("Thank you for reaching out. I'll get back to you soon!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      showSnackbar("Something went wrong. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Email,
      label: "Email",
      value: "aparnasudarsan670@gmail.com",
      href: "mailto:aparnasudarsan670@gmail.com",
    },
    {
      icon: LocationOn,
      label: "Location",
      value: "Kerala, India",
      href: "#",
    },
    {
      icon: AccessTime,
      label: "Response Time",
      value: "Within 24 hours",
      href: "#",
    },
  ];

  const handleSnackbarClose = () => setSnackbar((s) => ({ ...s, open: false }));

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
          Get In Touch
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
          I'm always excited to connect with fellow developers, discuss new opportunities,
          or collaborate on interesting projects. Let's create something amazing together!
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} lg={8}>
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
            <CardHeader
              title={
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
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
                    <Send sx={{ fontSize: 24, color: "white" }} />
                  </Box>
                  <Typography
                    variant="h4"
                    component="h2"
                    sx={{
                      fontWeight: 600,
                      background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    Send Me a Message
                  </Typography>
                </Box>
              }
            />
            <CardContent>
              <form onSubmit={handleSubmit} noValidate>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Full Name *"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          transition: "all 0.3s ease",
                          "&:hover fieldset": {
                            borderColor: theme.palette.primary.main,
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: theme.palette.primary.main,
                            boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
                          },
                        },
                        "& .MuiInputLabel-root.Mui-focused": {
                          color: theme.palette.primary.main,
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address *"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          transition: "all 0.3s ease",
                          "&:hover fieldset": {
                            borderColor: theme.palette.primary.main,
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: theme.palette.primary.main,
                            boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
                          },
                        },
                        "& .MuiInputLabel-root.Mui-focused": {
                          color: theme.palette.primary.main,
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Subject *"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What would you like to discuss?"
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          transition: "all 0.3s ease",
                          "&:hover fieldset": {
                            borderColor: theme.palette.primary.main,
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: theme.palette.primary.main,
                            boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
                          },
                        },
                        "& .MuiInputLabel-root.Mui-focused": {
                          color: theme.palette.primary.main,
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Message *"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project or idea..."
                      multiline
                      rows={6}
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          transition: "all 0.3s ease",
                          "&:hover fieldset": {
                            borderColor: theme.palette.primary.main,
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: theme.palette.primary.main,
                            boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
                          },
                        },
                        "& .MuiInputLabel-root.Mui-focused": {
                          color: theme.palette.primary.main,
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      disabled={isSubmitting}
                      startIcon={isSubmitting ? <CircularProgress size={20} /> : <Send />}
                      sx={{
                        py: 1.5,
                        background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                        fontWeight: 600,
                        fontSize: "1rem",
                        borderRadius: 2,
                        "&:hover": {
                          transform: "translateY(-3px)",
                          boxShadow: `0 12px 30px ${alpha(theme.palette.primary.main, 0.4)}`,
                        },
                        "&:disabled": {
                          background: theme.palette.action.disabled,
                          transform: "none",
                          boxShadow: "none",
                        },
                        transition: "all 0.3s ease",
                      }}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Card
              sx={{
                background:
                  theme.palette.mode === "dark"
                    ? `linear-gradient(135deg, ${alpha(
                        theme.palette.primary.dark,
                        0.08
                      )} 0%, ${alpha(theme.palette.secondary.dark, 0.08)} 100%)`
                    : `linear-gradient(135deg, ${alpha(
                        theme.palette.primary.light,
                        0.04
                      )} 0%, ${alpha(theme.palette.secondary.light, 0.04)} 100%)`,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.12)}`,
                  borderColor: alpha(theme.palette.primary.main, 0.2),
                },
              }}
            >
              <CardHeader
                title={
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontWeight: 600,
                      background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    Contact Information
                  </Typography>
                }
              />
              <CardContent>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  {contactInfo.map((info) => (
                    <Box
                      key={info.label}
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <info.icon sx={{ fontSize: 22, color: "white" }} />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontWeight: 500 }}
                        >
                          {info.label}
                        </Typography>
                        {info.href && info.href !== "#" ? (
                          <Typography
                            component="a"
                            href={info.href}
                            sx={{
                              fontWeight: 600,
                              color: "primary.main",
                              textDecoration: "none",
                              fontSize: "0.95rem",
                              "&:hover": {
                                color: "secondary.main",
                              },
                              transition: "color 0.3s ease",
                            }}
                          >
                            {info.value}
                          </Typography>
                        ) : (
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.95rem",
                            }}
                          >
                            {info.value}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>

            <Card
              sx={{
                background:
                  theme.palette.mode === "dark"
                    ? `linear-gradient(135deg, ${alpha(
                        theme.palette.primary.dark,
                        0.08
                      )} 0%, ${alpha(theme.palette.secondary.dark, 0.08)} 100%)`
                    : `linear-gradient(135deg, ${alpha(
                        theme.palette.primary.light,
                        0.04
                      )} 0%, ${alpha(theme.palette.secondary.light, 0.04)} 100%)`,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.12)}`,
                  borderColor: alpha(theme.palette.primary.main, 0.2),
                },
              }}
            >
              <CardHeader
                title={
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontWeight: 600,
                      background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    Connect With Me
                  </Typography>
                }
              />
              <CardContent>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 3, lineHeight: 1.6 }}
                >
                  Follow me on social media for updates on my latest projects and tech insights.
                </Typography>
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <SocialLinks size="large" />
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{
            width: "100%",
            background:
              snackbar.severity === "success"
                ? `linear-gradient(45deg, ${alpha(theme.palette.success.main, 0.9)}, ${alpha(
                    theme.palette.success.light,
                    0.9
                  )})`
                : `linear-gradient(45deg, ${alpha(theme.palette.error.main, 0.9)}, ${alpha(
                    theme.palette.error.light,
                    0.9
                  )})`,
            color: "white",
            fontWeight: 500,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Contact;
