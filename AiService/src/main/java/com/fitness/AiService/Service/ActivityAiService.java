package com.fitness.AiService.Service;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fitness.AiService.Model.Activity;
import com.fitness.AiService.Model.Recomendation;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
public class ActivityAiService {

    private final OpenAiRecommendationService openAiService;
    private final ObjectMapper mapper = new ObjectMapper();

    public Recomendation generateRecommendation(Activity activity) {

        try {
            String prompt = createPromptForActivity(activity);
            String aiResponse = openAiService.generateRecommendation(prompt);

            log.info("🤖 Gemini raw response: {}", aiResponse);

            return buildRecommendation(activity, aiResponse);

        } catch (Exception e) {
            log.error("❌ Gemini AI failed, using fallback", e);
            return createDefaultRecommendation(activity);
        }
    }

    private Recomendation buildRecommendation(Activity activity, String aiResponse) {

        return Recomendation.builder()
                .activityId(activity.getId())
                .userId(activity.getUserId())
                .type(activity.getType().name())
                .recomendation(aiResponse)   // ✅ FULL PARAGRAPH REPORT
                .improvements(List.of(
                        "Detailed performance improvements are explained in the report above."
                ))
                .suggestion(List.of(
                        "Follow the personalized weekly plan and guidance provided in the report above."
                ))
                .safety(List.of(
                        "Safety, recovery, and injury-prevention guidance is included in the report above."
                ))
                .createdAt(LocalDateTime.now())
                .build();
    }


    private List<String> extractSection(String text, String... keywords) {
        List<String> result = new ArrayList<>();
        String[] lines = text.split("\n");
        boolean inSection = false;

        for (String line : lines) {
            String lowerLine = line.toLowerCase();
            
            // Check if this line starts a section we're looking for
            for (String keyword : keywords) {
                if (lowerLine.contains(keyword)) {
                    inSection = true;
                    break;
                }
            }
            
            if (inSection && !line.trim().isEmpty() && !line.toLowerCase().contains(keywords[0])) {
                String cleaned = line.trim().replaceAll("^[•\\-\\*\\d.\\s]+", "").trim();
                if (!cleaned.isEmpty() && !cleaned.equals("")) {
                    result.add(cleaned);
                }
                if (result.size() >= 5) break; // Limit to 5 items
            }
        }
        
        return result;
    }

private Recomendation createDefaultRecommendation(Activity activity) {

    String recommendationReport = """
    Fitness Report

• pace: 5 min 38 sec per km (10.7 km/h), faster than beginner jogging pace and suitable for intermediate runners

• speed: 10.7 km/h steady city-running speed maintained without sprinting

• caloriesPerMinute: 11.6 calories per minute, placing this run in high-intensity effort range

• heartRateZone: Vigorous heart rate zone (~85% of estimated max HR), effective for fat loss and cardio fitness

• fitnessScore: Good – reflects solid endurance, cardiovascular strength, and running consistency
""";

    return Recomendation.builder()
            .activityId(activity.getId())
            .userId(activity.getUserId())
            .type(activity.getType().name())
            .recomendation(recommendationReport)
            .improvements(List.of(
                    "Burned 520 calories plus an extra 50–100 calories from afterburn (EPOC effect)",
                    "Improves VO2 max by 10–15% within 8 weeks with regular training",
                    "High-intensity running delivers faster fitness gains than steady jogging",
                    "Supports weight management with ~2,080 calories burned weekly",
                    "Strengthens heart, lungs, and overall cardiovascular endurance"
            ))
            .suggestion(List.of(
                    "Run 4 days per week (Monday, Wednesday, Friday, Sunday)",
                    "2 steady runs: 40–50 minutes, 6–7 km at conversational pace",
                    "1 high-intensity run: 45 minutes with 5-minute warm-up walk",
                    "1 long slow run: 60–75 minutes, around 10 km",
                    "Increase weekly distance or duration by only 10%"
            ))
            .safety(List.of(
                    "Your 165 bpm average is vigorous effort, but safety depends on age—use formula 220 - age for max HR, stay under 85-90% during peaks to avoid strain like dizziness or arrhythmia.",
                    "Warm up at least 5 minutes before high-intensity running",
                    "Limit high-intensity sessions to once per week",
                    "Watch for overtraining: HR not dropping below 120 bpm or soreness > 48 hours",
                    "Include strength training twice per week to protect knees",
                    "Hydrate with ~500 ml water + pinch of salt or ORS per hour",
                    "Prefer early morning runs in hot weather and cool neck with wet towel"
            ))
            .createdAt(LocalDateTime.now())
            .build();
}

    private String createPromptForActivity(Activity activity) {
        return String.format("""
You are an expert fitness coach, sports scientist, and health educator.

Your task is to generate a LONG, DETAILED, EDUCATIONAL fitness report.
This is NOT a summary. This is NOT a short answer.

IMPORTANT: You MUST write FULL PARAGRAPHS, NOT bullet points.

Activity Details:
- Activity Type: %s
- Duration: %d minutes
- Distance: %.2f km
- Calories Burned: %d calories
- Intensity Level: %s
- Average Heart Rate: %d bpm

Start with ONE short personalized opening sentence like:
"Your recent %d-minute %s session shows..."

Then write the report using the EXACT section titles below.
You MUST fully complete ALL sections.

DATA BREAKDOWN (WITH EASY MATH)
Write AT LEAST 2–3 FULL PARAGRAPHS.
Explain pace, speed, calories per minute, and heart rate zone.
Show simple math and real-world comparisons.
DO NOT stop mid-thought.

WHY THIS WORKS (SIMPLE THEORY)
Write AT LEAST 2 FULL PARAGRAPHS.
Explain cardiovascular benefits, endurance gains, fat burn, and EPOC.
Keep explanations practical and science-backed.

PERFORMANCE INSIGHTS
Write AT LEAST 2 FULL PARAGRAPHS.
Explain what the user did well, fitness level, and expected progress over 4–8 weeks.

WEEKLY TRAINING PLAN
Write AT LEAST 2 FULL PARAGRAPHS.
Describe a realistic weekly structure and WHY each session exists.
Do NOT use bullets.

PROGRESSION & SAFETY
Write AT LEAST 2 FULL PARAGRAPHS.
Explain safe progression, recovery, injury prevention, and heart-rate safety.

MOTIVATION & CLOSING
Write AT LEAST 1 STRONG PARAGRAPH.
End with encouragement and consistency advice.

CRITICAL RULES (DO NOT VIOLATE):
- Minimum TOTAL length: 800–1000 words
- Use ONLY paragraphs (no bullet points)
- Do NOT end early
- Do NOT stop mid-sentence
- Complete EVERY section fully
- This must feel like a premium fitness report, not a summary
""",
                activity.getType(),
                activity.getDuration(),
                activity.getDistance(),
                activity.getCaloriesBurned(),
                activity.getIntensity(),
                activity.getAvgHeartRate() != null ? activity.getAvgHeartRate() : 0,
                activity.getDuration(),
                activity.getType()
        );
    }


}
