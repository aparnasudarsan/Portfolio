import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  useTheme,
  alpha,
  useScrollTrigger,
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

function HideOnScroll({ children, ...props }) {
  const trigger = useScrollTrigger(props);
  return (
    <div
      style={{
        transform: trigger ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 0.3s ease-in-out',
      }}
    >
      {children}
    </div>
  );
}

const Header = () => {
  const location = useLocation();
  const theme = useTheme();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <HideOnScroll>
      <AppBar
        position="sticky"
        sx={{
          backgroundColor: 'rgba(0,0,0,0.9)',
          backdropFilter: 'blur(10px)',
          borderBottom: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
          boxShadow: '0 2px 20px rgba(0, 0, 0, 0.3)',
          backgroundImage: 'none',
        }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              fontSize: '1.4rem',
              letterSpacing: '0.5px',
              textDecoration: 'none',
              '&:hover': {
                background: `linear-gradient(45deg, ${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
              },
            }}
          >
            &lt;Aparna S/&gt;
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1 } }}>
            {navigation.map((item) => (
              <Button
                key={item.name}
                color="inherit"
                component={Link}
                to={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                sx={{
                  mx: 0.5,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  color: isActive(item.href) ? theme.palette.primary.main : '#ffffff',
                  backgroundColor: isActive(item.href)
                    ? alpha(theme.palette.primary.main, 0.15)
                    : 'transparent',
                  fontWeight: isActive(item.href) ? 600 : 400,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    transform: 'translateY(-1px)',
                    color: theme.palette.secondary.main,
                  },
                }}
              >
                {item.name}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
    </HideOnScroll>
  );
};

export default Header;
