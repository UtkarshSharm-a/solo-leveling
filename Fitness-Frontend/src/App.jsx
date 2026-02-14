import React, { useContext, useEffect, useState } from 'react'; // Add React import here
import { Box, Button, AppBar, Toolbar, Typography, Container, CssBaseline, ThemeProvider, createTheme } from "@mui/material"
import { AuthContext } from "react-oauth2-code-pkce"
import { useDispatch } from "react-redux";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router"
import { logout, setCredentials } from "./store/authSlice";
import ActivityDetail from "./components/ActivityDetail";
import ActivityList from "./components/ActivityList";
import ActivityForm from "./components/ActivityForm";
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

// Create a gamified dark theme with neon purple
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#a855f7', // Purple neon
      light: '#d8b4fe',
      dark: '#7e22ce',
    },
    secondary: {
      main: '#ec4899', // Pink neon
      light: '#f472b6',
      dark: '#be185d',
    },
    background: {
      default: '#0f0f1e',
      paper: '#1a1a2e',
    },
    success: {
      main: '#10b981',
    },
    error: {
      main: '#ef4444',
    },
  },
  typography: {
    fontFamily: '"Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: '2.5rem',
    },
    h4: {
      fontWeight: 700,
      textShadow: '0 0 10px rgba(168, 85, 247, 0.3)',
    },
    h5: {
      fontWeight: 600,
      textShadow: '0 0 8px rgba(168, 85, 247, 0.2)',
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          border: '1px solid rgba(168, 85, 247, 0.3)',
          boxShadow: '0 0 20px rgba(168, 85, 247, 0.15), inset 0 0 20px rgba(168, 85, 247, 0.05)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            boxShadow: '0 0 30px rgba(168, 85, 247, 0.3), inset 0 0 30px rgba(168, 85, 247, 0.1)',
            borderColor: 'rgba(168, 85, 247, 0.6)',
            transform: 'translateY(-4px)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 700,
          borderRadius: 12,
          padding: '10px 24px',
          transition: 'all 0.3s ease-in-out',
          position: 'relative',
          overflow: 'hidden',
        },
        contained: {
          background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
          boxShadow: '0 0 15px rgba(168, 85, 247, 0.4)',
          '&:hover': {
            boxShadow: '0 0 25px rgba(168, 85, 247, 0.6)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            color: '#fff',
            '& fieldset': {
              borderColor: 'rgba(168, 85, 247, 0.3)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(168, 85, 247, 0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#a855f7',
            },
          },
        },
      },
    },
  },
});

const ActivitiesPage = () => {
  return (
    <Box sx={{ 
      background: 'linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 100%)',
      minHeight: '100vh',
      py: 4,
    }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 5 }}>
          <Typography 
            variant="h4"
            sx={{
              fontWeight: 900,
              fontSize: '2.5rem',
              background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
              letterSpacing: '-1px',
            }}
          >
            ⚡ FITNESS QUEST LOG
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem' }}>
            Track your workouts and level up your fitness stats
          </Typography>
        </Box>

        {/* Activity Form */}
        <Box sx={{ mb: 5 }}>
          <ActivityForm onActivityAdded={() => window.location.reload()} />
        </Box>

        {/* Activity List */}
        <ActivityList />
      </Container>
    </Box>
  );
}

function App() {
  const { token, tokenData, logIn, logOut, isAuthenticated } = useContext(AuthContext);
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (token) {
      dispatch(setCredentials({ token, user: tokenData }));
      setAuthReady(true);
    }
  }, [token, tokenData, dispatch]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        {!token ? (
          <Box
            sx={{
              minHeight: '100vh',
              background: 'linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 50%, #2d1b42 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: '-50%',
                right: '-10%',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'rgba(168, 85, 247, 0.1)',
                filter: 'blur(80px)',
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: '-50%',
                left: '-10%',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'rgba(236, 72, 153, 0.1)',
                filter: 'blur(80px)',
              },
            }}
          >
            <Box
              sx={{
                position: 'relative',
                textAlign: 'center',
                maxWidth: 500,
                width: '90%',
                zIndex: 1,
              }}
            >
              <Typography 
                variant="h1" 
                sx={{ 
                  fontSize: '3.5rem',
                  background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 900,
                  mb: 2,
                  letterSpacing: '-2px',
                }}
              >
                FITTRACK
              </Typography>
              <Box sx={{ mb: 3 }}>
                <Typography 
                  sx={{ 
                    fontSize: '1.2rem',
                    color: '#d8b4fe',
                    mb: 2,
                    textShadow: '0 0 20px rgba(168, 85, 247, 0.3)',
                    fontWeight: 600,
                  }}
                >
                  Level Up Your Fitness Journey
                </Typography>
                <Typography variant="body1" color="rgba(255, 255, 255, 0.7)" sx={{ mb: 3, lineHeight: 1.8 }}>
                  Track activities, unlock achievements, and get AI-powered personalized recommendations. Transform your fitness with gamified progression.
                </Typography>
              </Box>
              <Button 
                variant="contained" 
                size="large"
                onClick={() => { logIn(); }}
                sx={{
                  px: 6,
                  py: 2,
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
                  boxShadow: '0 0 30px rgba(168, 85, 247, 0.4)',
                  '&:hover': {
                    boxShadow: '0 0 50px rgba(168, 85, 247, 0.6)',
                    transform: 'translateY(-3px)',
                  },
                }}
              >
                Start Your Adventure
              </Button>
            </Box>
          </Box>
        ) : (
          <Box sx={{ flexGrow: 1, background: 'linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 100%)', minHeight: '100vh' }}>
            <AppBar 
              position="static" 
              elevation={0}
              sx={{ 
                background: 'linear-gradient(90deg, #1a1a2e 0%, #2d1b42 100%)',
                borderBottom: '1px solid rgba(168, 85, 247, 0.2)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Toolbar>
                <FitnessCenterIcon sx={{ mr: 2, color: '#a855f7', fontSize: 32 }} />
                <Typography 
                  variant="h6" 
                  component="div" 
                  sx={{ 
                    flexGrow: 1, 
                    fontWeight: 900,
                    fontSize: '1.5rem',
                    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  FITTRACK
                </Typography>
                <Button 
                  variant="outlined" 
                  onClick={logOut}
                  sx={{
                    borderColor: 'rgba(168, 85, 247, 0.5)',
                    color: '#a855f7',
                    fontWeight: 600,
                    '&:hover': {
                      background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                      borderColor: '#a855f7',
                    },
                  }}
                >
                  Logout
                </Button>
              </Toolbar>
            </AppBar>
            <Routes>
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/activities/:id" element={<ActivityDetail />} />
              <Route path="/" element={token ? <Navigate to="/activities" replace /> : <div>Welcome! Please login</div>} />
            </Routes>
          </Box>
        )}
      </Router>
    </ThemeProvider>
  );
}

export default App