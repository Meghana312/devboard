// Navbar View Component (pure display component)
import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button, Menu, MenuItem } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { THEME_PALETTE } from '../defs/SharedTypes';

interface NavbarViewComponentProps {
  userName: string | null;
  onLogout: () => void;
}

export const NavbarViewComponent: React.FC<NavbarViewComponentProps> = ({ userName, onLogout }) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    onLogout();
  };

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: THEME_PALETTE.dark2,
        borderBottom: `1px solid ${THEME_PALETTE.border}`,
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: THEME_PALETTE.text,
            mr: 3,
          }}
        >
          📋 DevBoard
        </Typography>

        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            startIcon={<AccountCircleIcon />}
            onClick={handleMenuOpen}
            sx={{
              color: THEME_PALETTE.text,
              textTransform: 'none',
              fontSize: '1rem',
            }}
          >
            {userName || 'User'}
          </Button>

          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
            <MenuItem onClick={handleLogout} sx={{ color: THEME_PALETTE.error }}>
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
