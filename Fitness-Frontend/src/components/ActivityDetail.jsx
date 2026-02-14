import {
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Container,
  Divider
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getRecommendationByActivityId } from "../service/api";
import { Lightbulb } from "@mui/icons-material";

const ActivityDetail = () => {
  const { id } = useParams();

  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let interval;

    const fetchRecommendation = async () => {
      try {
        const res = await getRecommendationByActivityId(id);

        if (res.status === 200 && res.data) {
          setRecommendation(res.data);
          setLoading(false);
          clearInterval(interval);
        }
      } catch (err) {
        // 204 → AI still processing
      }
    };

    fetchRecommendation();
    interval = setInterval(fetchRecommendation, 2000);

    return () => clearInterval(interval);
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" fontWeight={700}>
            {recommendation.type}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography>{recommendation.recomendation}</Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6">Improvements</Typography>
          {recommendation.improvements.map((i, idx) => (
            <Typography key={idx}>• {i}</Typography>
          ))}

          <Typography variant="h6" sx={{ mt: 2 }}>
            Suggestions
          </Typography>
          {recommendation.suggestion.map((s, idx) => (
            <Typography key={idx}>• {s}</Typography>
          ))}

          <Typography variant="h6" sx={{ mt: 2 }}>
            Safety
          </Typography>
          {recommendation.safety.map((s, idx) => (
            <Alert key={idx} severity="info" sx={{ mb: 1 }}>
              {s}
            </Alert>
          ))}
        </CardContent>
      </Card>
    </Container>
  );
};

export default ActivityDetail;
