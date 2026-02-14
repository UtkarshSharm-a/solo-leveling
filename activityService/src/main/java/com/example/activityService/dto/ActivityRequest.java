package com.example.activityService.dto;

import com.example.activityService.Modal.ActivityType;
import lombok.Data;
import org.springframework.data.annotation.LastModifiedDate;

import java.time.LocalDateTime;
import java.util.Map;
@Data
public class ActivityRequest {

    private String userId;
    private ActivityType type;

    private Integer duration;          // minutes
    private Integer caloriesBurned;

    // ✅ NEW FIELDS
    private Double distance;            // km
    private String intensity;            // LOW, MEDIUM, HIGH
    private Integer avgHeartRate;        // bpm

    private LocalDateTime startTime;
    private Map<String, Object> additionalMetrices;
}
