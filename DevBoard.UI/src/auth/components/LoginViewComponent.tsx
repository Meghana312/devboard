import React from 'react';
import {
  Box, Card, CardContent, Button, Alert, Typography,
  TextField, Tabs, Tab
} from '@mui/material';
import { THEME_PALETTE } from '../../shared/defs/SharedTypes';

interface LoginViewComponentProps {
  activeTab: number;
  email: string;
  password: string;
  username: string;
  role: string;
  confirmPassword: string;
  isLoading: boolean;
  error: string | null;
  onTabChange: (tab: number) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onUsernameChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
  onLoginSubmit: (e: React.FormEvent) => void;
  onRegisterSubmit: (e: React.FormEvent) => void;
}

const ROLES = ['Manager', 'Developer', 'QA', 'Admin', 'Team Lead', 'Product Owner'];

const inputSx = {
  mb: 2,
  '& .MuiOutlinedInput-notchedOutline': { borderColor: THEME_PALETTE.border },
  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: THEME_PALETTE.peach },
  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: THEME_PALETTE.peach },
  input: { color: THEME_PALETTE.text },
  label: { color: THEME_PALETTE.textDim },
};

export const LoginViewComponent: React.FC<LoginViewComponentProps> = ({
  activeTab,
  email,
  password,
  username,
  role,
  confirmPassword,
  isLoading,
  error,
  onTabChange,
  onEmailChange,
  onPasswordChange,
  onUsernameChange,
  onRoleChange,
  onConfirmPasswordChange,
  onLoginSubmit,
  onRegisterSubmit,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: THEME_PALETTE.dark1,
        backgroundImage: `linear-gradient(135deg, ${THEME_PALETTE.dark1} 0%, ${THEME_PALETTE.dark2} 100%)`,
        padding: 2,
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: 460,
          backgroundColor: THEME_PALETTE.dark2,
          border: `1px solid ${THEME_PALETTE.border}`,
          borderRadius: '16px',
        }}
      >
        <CardContent sx={{ padding: 4 }}>

          {/* Header */}
          <Box sx={{ mb: 3, textAlign: 'center' }}>
            <Typography
              sx={{
                color: THEME_PALETTE.peach,
                fontSize: '2rem',
                fontWeight: 800,
                fontFamily: 'Nunito, sans-serif',
                mb: 0.5,
              }}
            >
              📋 DevBoard
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: THEME_PALETTE.textDim, fontFamily: 'Nunito, sans-serif' }}
            >
              Project management for your team
            </Typography>
          </Box>

          {/* Tabs */}
          <Tabs
            value={activeTab}
            onChange={(_, val) => onTabChange(val)}
            variant="fullWidth"
            sx={{
              mb: 3,
              '& .MuiTab-root': {
                color: THEME_PALETTE.textDim,
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '0.95rem',
              },
              '& .Mui-selected': { color: `${THEME_PALETTE.peach} !important` },
              '& .MuiTabs-indicator': { backgroundColor: THEME_PALETTE.peach },
              borderBottom: `1px solid ${THEME_PALETTE.border}`,
            }}
          >
            <Tab label="Sign In" />
            <Tab label="Register" />
          </Tabs>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Login Tab */}
          {activeTab === 0 && (
            <form onSubmit={onLoginSubmit}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                disabled={isLoading}
                sx={inputSx}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                disabled={isLoading}
                sx={inputSx}
              />
              <Button
                variant="contained"
                fullWidth
                type="submit"
                disabled={isLoading}
                sx={{
                  mt: 1,
                  py: 1.5,
                  fontWeight: 700,
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '1rem',
                  backgroundColor: THEME_PALETTE.peach,
                  color: THEME_PALETTE.dark1,
                  borderRadius: '10px',
                  '&:hover': { backgroundColor: THEME_PALETTE.salmon },
                }}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>

              <Box sx={{ mt: 2, p: 1.5, backgroundColor: 'rgba(240,195,142,0.08)', borderRadius: '8px', border: `1px solid rgba(240,195,142,0.2)` }}>
                <Typography variant="caption" sx={{ color: THEME_PALETTE.peach, fontWeight: 700, display: 'block', mb: 0.5 }}>
                  💡 Test credentials
                </Typography>
                <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim, display: 'block' }}>
                  test-user@devboard.com · test
                </Typography>
              </Box>
            </form>
          )}

          {/* Register Tab */}
          {activeTab === 1 && (
            <form onSubmit={onRegisterSubmit}>
              <TextField
                fullWidth
                label="Username"
                value={username}
                onChange={(e) => onUsernameChange(e.target.value)}
                disabled={isLoading}
                sx={inputSx}
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                disabled={isLoading}
                sx={inputSx}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                disabled={isLoading}
                sx={inputSx}
              />
              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => onConfirmPasswordChange(e.target.value)}
                disabled={isLoading}
                sx={inputSx}
              />

              {/* Role selector */}
              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim, mb: 1, display: 'block', fontFamily: 'Nunito, sans-serif' }}>
                  Select Role
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {ROLES.map((r) => (
                    <Box
                      key={r}
                      onClick={() => onRoleChange(r)}
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        borderRadius: '20px',
                        border: `1px solid ${role === r ? THEME_PALETTE.peach : THEME_PALETTE.border}`,
                        backgroundColor: role === r ? 'rgba(240,195,142,0.15)' : 'transparent',
                        color: role === r ? THEME_PALETTE.peach : THEME_PALETTE.textDim,
                        fontSize: '0.8rem',
                        fontFamily: 'Nunito, sans-serif',
                        fontWeight: role === r ? 700 : 400,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {r}
                    </Box>
                  ))}
                </Box>
              </Box>

              <Button
                variant="contained"
                fullWidth
                type="submit"
                disabled={isLoading}
                sx={{
                  mt: 1,
                  py: 1.5,
                  fontWeight: 700,
                  fontFamily: 'Nunito, sans-serif',
                  fontSize: '1rem',
                  backgroundColor: THEME_PALETTE.salmon,
                  color: THEME_PALETTE.dark1,
                  borderRadius: '10px',
                  '&:hover': { backgroundColor: THEME_PALETTE.peach },
                }}
              >
                {isLoading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>
          )}

        </CardContent>
      </Card>
    </Box>
  );
};