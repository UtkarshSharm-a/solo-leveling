import {
  Box,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Card,
  CardContent,
  Grid,
  Typography,
  CircularProgress
} from "@mui/material";
import React, { useState } from "react";
import { addActivity } from "../service/api";

const ActivityForm = ({ onActivityAdded }) => {
  const [activity, setActivity] = useState({
    type: "RUNNING",
    duration: "",
    distance: "",
    caloriesBurned: "",
    intensity: "MEDIUM",
    avgHeartRate: ""
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!activity.duration || !activity.caloriesBurned) {
      alert("Duration and Calories are required");
      return;
    }

    try {
      setLoading(true);

      await addActivity({
        ...activity,
        duration: Number(activity.duration),
        distance: activity.distance ? Number(activity.distance) : null,
        caloriesBurned: Number(activity.caloriesBurned),
        avgHeartRate: activity.avgHeartRate
          ? Number(activity.avgHeartRate)
          : null
      });

      // Reset form
      setActivity({
        type: "RUNNING",
        duration: "",
        distance: "",
        caloriesBurned: "",
        intensity: "MEDIUM",
        avgHeartRate: ""
      });

      onActivityAdded();
    } catch (err) {
      console.error(err);
      alert("Failed to add activity");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card 
      sx={{ 
        mb: 4,
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        border: '2px solid rgba(168, 85, 247, 0.3)',
        boxShadow: '0 0 30px rgba(168, 85, 247, 0.15)',
        '&:hover': {
          boxShadow: '0 0 40px rgba(168, 85, 247, 0.25)',
          borderColor: 'rgba(168, 85, 247, 0.5)',
        },
      }}
      className="game-card"
    >
      <CardContent sx={{ p: 3 }}>
        <Typography 
          variant="h5" 
          fontWeight={800} 
          mb={3}
          sx={{
            background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          ⚡ Log Activity & Earn XP
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2.5}>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Activity Type</InputLabel>
                <Select
                  label="Activity Type"
                  value={activity.type}
                  onChange={(e) =>
                    setActivity({ ...activity, type: e.target.value })
                  }
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(168, 85, 247, 0.3)',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(168, 85, 247, 0.5)',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#a855f7',
                    },
                  }}
                >
                  <MenuItem value="RUNNING">🏃 Running</MenuItem>
                  <MenuItem value="WALKING">🚶 Walking</MenuItem>
                  <MenuItem value="CYCLING">🚴 Cycling</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="Duration (min)"
                type="number"
                fullWidth
                required
                placeholder="45"
                value={activity.duration}
                onChange={(e) =>
                  setActivity({ ...activity, duration: e.target.value })
                }
                InputLabelProps={{
                  sx: { color: 'rgba(255,255,255,0.7)' }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="Distance (km)"
                type="number"
                fullWidth
                placeholder="5.2"
                value={activity.distance}
                onChange={(e) =>
                  setActivity({ ...activity, distance: e.target.value })
                }
                InputLabelProps={{
                  sx: { color: 'rgba(255,255,255,0.7)' }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="Calories Burned"
                type="number"
                fullWidth
                required
                placeholder="500"
                value={activity.caloriesBurned}
                onChange={(e) =>
                  setActivity({
                    ...activity,
                    caloriesBurned: e.target.value
                  })
                }
                InputLabelProps={{
                  sx: { color: 'rgba(255,255,255,0.7)' }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="Avg Heart Rate (bpm)"
                type="number"
                fullWidth
                placeholder="140"
                value={activity.avgHeartRate}
                onChange={(e) =>
                  setActivity({
                    ...activity,
                    avgHeartRate: e.target.value
                  })
                }
                InputLabelProps={{
                  sx: { color: 'rgba(255,255,255,0.7)' }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Intensity</InputLabel>
                <Select
                  label="Intensity"
                  value={activity.intensity}
                  onChange={(e) =>
                    setActivity({
                      ...activity,
                      intensity: e.target.value
                    })
                  }
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(168, 85, 247, 0.3)',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(168, 85, 247, 0.5)',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#a855f7',
                    },
                  }}
                >
                  <MenuItem value="LOW">🟢 Low</MenuItem>
                  <MenuItem value="MEDIUM">🟡 Medium</MenuItem>
                  <MenuItem value="HIGH">🔴 High</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Button
                variant="contained"
                type="submit"
                disabled={loading}
                fullWidth
                startIcon={loading ? <CircularProgress size={18} sx={{ color: '#fff' }} /> : '✨'}
                sx={{
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
                  boxShadow: '0 0 20px rgba(168, 85, 247, 0.4)',
                  '&:hover': {
                    boxShadow: '0 0 30px rgba(168, 85, 247, 0.6)',
                    transform: 'translateY(-2px)',
                  },
                  '&:disabled': {
                    opacity: 0.7,
                  },
                }}
              >
                {loading ? "Submitting..." : "Add Activity & Earn XP"}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ActivityForm;
