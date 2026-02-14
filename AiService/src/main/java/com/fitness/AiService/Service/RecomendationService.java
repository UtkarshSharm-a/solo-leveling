package com.fitness.AiService.Service;

import com.fitness.AiService.Model.Recomendation;
import com.fitness.AiService.Repo.RecomendationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class RecomendationService {

    private final RecomendationRepository recomendationRepository;

    public List<Recomendation> getUserRecomendation(String userId) {
        return recomendationRepository.findByUserId(userId);
    }

    public Optional<Recomendation> getActivityRecomendation(String activityId) {
        return recomendationRepository.findByActivityId(activityId);
    }
}
