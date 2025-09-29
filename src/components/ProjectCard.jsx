import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Chip,
  Box,
  CardActions,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import { Launch, GitHub } from "@mui/icons-material";

const ProjectCard = ({
  title,
  description,
  image,
  technologies = [],
  liveUrl,
  githubUrl,
  highlights = [],
}) => {
  const theme = useTheme();

  return (
    <Card
      sx={{
        minHeight: 400,
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease-in-out",
        background: theme.palette.mode === "dark"
          ? "linear-gradient(145deg, rgba(30,30,30,0.8) 0%, rgba(45,45,45,0.8) 100%)"
          : "linear-gradient(145deg, rgba(255,255,255,0.9) 0%, rgba(245,245,245,0.9) 100%)",
        border: `1px solid ${theme.palette.divider}`,
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: 6,
          borderColor: theme.palette.primary.main,
        },
        overflow: "hidden",
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={image}
        alt={`Preview of ${title}`}
        sx={{
          objectFit: "cover",
          transition: "transform 0.3s ease-in-out",
          "&:hover": {
            transform: "scale(1.05)",
          },
        }}
      />

      <CardContent sx={{ flexGrow: 1, p: { xs: 2, sm: 3 } }}>
        <Typography
          variant="h5"
          component="h3"
          gutterBottom
          sx={{
            fontWeight: 600,
            color: theme.palette.text.primary,
            transition: "color 0.3s ease",
            "&:hover": {
              color: theme.palette.primary.main,
            },
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          paragraph
          sx={{ lineHeight: 1.6, mb: 2 }}
        >
          {description}
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
          {technologies.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              variant="outlined"
              sx={{
                fontSize: "0.75rem",
                borderColor: theme.palette.primary.main,
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: theme.palette.primary.main,
                  color: theme.palette.primary.contrastText,
                  borderColor: theme.palette.primary.main,
                },
              }}
            />
          ))}
        </Box>

        {!!highlights?.length && (
          <Box sx={{ mt: 2 }}>
            <Typography
              variant="subtitle2"
              color="text.secondary"
              gutterBottom
              sx={{ fontWeight: 600 }}
            >
              Key Features:
            </Typography>
            <List dense sx={{ py: 0 }}>
              {highlights.map((highlight, index) => (
                <ListItem key={highlight + index} sx={{ py: 0.25, px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 24 }}>
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        backgroundColor: theme.palette.primary.main,
                      }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography variant="body2" color="text.secondary">
                        {highlight}
                      </Typography>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        )}
      </CardContent>

      <CardActions sx={{ p: { xs: 2, sm: 3 }, pt: 0 }}>
        <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
          {!!liveUrl && (
            <Button
              variant="contained"
              size="small"
              startIcon={<Launch />}
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo for ${title}`}
              sx={{
                flex: 1,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: `0 4px 12px ${theme.palette.primary.main}40`,
                },
              }}
            >
              Live Demo
            </Button>
          )}
          {!!githubUrl && (
            <Button
              variant="outlined"
              size="small"
              startIcon={<GitHub />}
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${title}`}
              sx={{
                flex: 1,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  borderColor: theme.palette.primary.main,
                },
              }}
            >
              Code
            </Button>
          )}
        </Box>
      </CardActions>
    </Card>
  );
};

export default ProjectCard;
