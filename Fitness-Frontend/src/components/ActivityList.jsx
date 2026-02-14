import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router';
import { 
  Card, 
  CardContent, 
  Grid, 
  Typography, 
  Container,
  Box,
  Chip,
  CircularProgress,
  Alert,
  Button
} from '@mui/material';
import { getActivities } from '../service/api';
import {
  AccessTime,
  LocalFireDepartment,
  CalendarToday,
  TrendingUp
} from '@mui/icons-material';

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const response = await getActivities();
      setActivities(response.data);
    } catch (error) {
      console.error(error);
      setError('Failed to load activities');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchActivities();
  }, []);

  const getActivityColor = (type) => {
    const colors = {
      RUNNING: '#10b981',
      WALKING: '#3b82f6',
      CYCLING: '#8b5cf6'
    };
    return colors[type] || '#6b7280';
  };

  const getActivityIcon = (type) => {
    const icons = {
      RUNNING: '🏃',
      WALKING: '🚶',
      CYCLING: '🚴'
    };
    return icons[type] || '🏃';
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
        <CircularProgress 
          sx={{ 
            color: '#a855f7',
            mb: 2,
            '& circle': {
              strokeLinecap: 'round',
            },
          }} 
          size={50}
        />
        <Typography sx={{ color: '#a855f7', fontWeight: 700, textAlign: 'center' }}>
          Loading your activities...
        </Typography>
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', mt: 1 }}>
          Preparing your XP data ✨
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert 
        severity="error" 
        sx={{ 
          mb: 2,
          background: 'rgba(239, 68, 68, 0.1)',
          borderColor: '#ef4444',
          color: '#fca5a5',
        }}
      >
        {error}
      </Alert>
    );
  }

  if (activities.length === 0) {
    return (
      <Card sx={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        border: '2px dashed rgba(168, 85, 247, 0.3)',
        padding: 4,
      }}>
        <CardContent sx={{ textAlign: 'center', py: 5 }}>
          <TrendingUp sx={{ fontSize: 64, color: '#a855f7', mb: 2, opacity: 0.5 }} />
          <Typography 
            variant="h6" 
            sx={{
              color: '#d8b4fe',
              fontWeight: 700,
              mb: 1,
            }}
          >
            🎮 No Activities Yet - Start Your Quest!
          </Typography>
          <Typography variant="body2" color="rgba(255,255,255,0.6)" sx={{ mb: 3 }}>
            Log your first activity to begin your fitness journey and earn XP points!
          </Typography>
          <Button
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
              boxShadow: '0 0 20px rgba(168, 85, 247, 0.4)',
              '&:hover': {
                boxShadow: '0 0 30px rgba(168, 85, 247, 0.6)',
              },
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Log Your First Activity
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box>
      <Typography 
        variant="h4" 
        gutterBottom 
        sx={{ 
          fontWeight: 800, 
          mb: 4,
          background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textTransform: 'uppercase',
          letterSpacing: '1px',
        }}
      >
        🏆 Your Activity Log
      </Typography>
      
      <Grid container spacing={3}>
        {activities.map((activity, index) => (
          <Grid item xs={12} sm={6} lg={4} key={activity.id} sx={{
            animation: `slide-in 0.5s ease-out ${index * 0.1}s both`,
          }}>
            <Card 
              sx={{ 
                cursor: 'pointer',
                height: '100%',
                transition: 'all 0.3s ease-in-out',
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left:'-100%',
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent 0%, rgba(168, 85, 247, 0.1) 50%, transparent 100%)',
                  transition: 'left 0.5s ease',
                },
                '&:hover::before': {
                  left: '100%',
                },
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 0 30px rgba(168, 85, 247, 0.3)',
                  borderColor: 'rgba(168, 85, 247, 0.5)',
                },
              }}
              onClick={() => navigate(`/activities/${activity.id}`)}
              className="activity-item"
            >
              <CardContent sx={{ p: 2.5, flex: 1, position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Typography sx={{ fontSize: '2rem' }}>
                      {getActivityIcon(activity.type)}
                    </Typography>
                    <Box>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 700,
                          color: '#d8b4fe',
                        }}
                      >
                        {activity.type}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                        {new Date(activity.createdAt || Date.now()).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>
                  <Chip 
                    label={activity.intensity || 'MEDIUM'} 
                    size="small"
                    sx={{ 
                      background: activity.intensity === 'HIGH' 
                        ? 'rgba(244, 63, 94, 0.2)'
                        : activity.intensity === 'MEDIUM'
                        ? 'rgba(251, 146, 60, 0.2)'
                        : 'rgba(34, 197, 94, 0.2)',
                      borderColor: activity.intensity === 'HIGH' 
                        ? '#f43f5e'
                        : activity.intensity === 'MEDIUM'
                        ? '#fb923c'
                        : '#22c55e',
                      border: '1px solid',
                      color: activity.intensity === 'HIGH' 
                        ? '#f43f5e'
                        : activity.intensity === 'MEDIUM'
                        ? '#fb923c'
                        : '#22c55e',
                      fontWeight: 600,
                    }}
                  />
                </Box>
                
                <Box sx={{ mb: 2, space: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <AccessTime sx={{ fontSize: 16, color: '#a855f7', mr: 1.5 }} />
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">
                      {activity.duration} min
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <LocalFireDepartment sx={{ fontSize: 16, color: '#ef4444', mr: 1.5 }} />
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">
                      {activity.caloriesBurned} cal
                    </Typography>
                  </Box>

                  {activity.distance && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <TrendingUp sx={{ fontSize: 16, color: '#10b981', mr: 1.5 }} />
                      <Typography variant="body2" color="rgba(255,255,255,0.7)">
                        {activity.distance} km
                      </Typography>
                    </Box>
                  )}

                  {activity.avgHeartRate && (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ fontSize: 16, mr: 1.5, color: '#ec4899' }}>❤️</Box>
                      <Typography variant="body2" color="rgba(255,255,255,0.7)">
                        {activity.avgHeartRate} bpm
                      </Typography>
                    </Box>
                  )}
                </Box>

                <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(168, 85, 247, 0.2)' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                      XP Earned
                    </Typography>
                    <Typography 
                      sx={{ 
                        fontWeight: 700, 
                        color: '#a855f7',
                        fontSize: '0.95rem',
                      }}
                    >
                      +{Math.floor(activity.caloriesBurned / 5)} XP
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default ActivityList;
