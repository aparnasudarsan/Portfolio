import React from "react";
import { Box, IconButton, Tooltip } from "@mui/material";
import {
  GitHub,
  LinkedIn,
  Email
} from "@mui/icons-material";

const SocialLinks = ({
  size = "medium",
  color = "inherit"
}) => {
  const socialData = [
    {
      name: "GitHub",
      icon: GitHub,
      url: "https://github.com/aparnasudarsan",
      external: true
    },
    {
      name: "LinkedIn",
      icon: LinkedIn,
      url: "https://www.linkedin.com/in/aparnasudarsan",
      external: true
    },
    {
      name: "Email",
      icon: Email,
      url: "mailto:aparnasudarsan670@gmail.com",
      external: false
    }
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1
      }}
    >
      {socialData.map((social) => (
        <Tooltip key={social.name} title={social.name} arrow>
          <IconButton
            component="a"
            size={size}
            color={color}
            href={social.url}
            aria-label={social.name}
            {...(social.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            tabIndex={0}
          >
            {React.createElement(social.icon, { fontSize: size })}
          </IconButton>
        </Tooltip>
      ))}
    </Box>
  );
};

export default SocialLinks;
