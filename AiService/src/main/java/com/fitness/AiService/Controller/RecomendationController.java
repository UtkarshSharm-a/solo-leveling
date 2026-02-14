package com.fitness.AiService.Controller;

import com.fitness.AiService.Model.Recomendation;
import com.fitness.AiService.Service.RecomendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/recomendation")
public class RecomendationController {

    private final RecomendationService recomendationService;

    // ✅ Get all recommendations for a user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Recomendation>> getUserRecomendation(
            @PathVariable String userId) {

        return ResponseEntity.ok(
                recomendationService.getUserRecomendation(userId)
        );
    }

    // ✅ SAFE: never returns 500
    @GetMapping("/activity/{activityId}")
    public ResponseEntity<?> getActivityRecomendation(
            @PathVariable String activityId) {

        return recomendationService
                .getActivityRecomendation(activityId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.noContent().build());
    }
}
