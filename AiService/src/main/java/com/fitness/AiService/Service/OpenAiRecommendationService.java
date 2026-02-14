package com.fitness.AiService.Service;

import com.fitness.AiService.dto.GeminiRequest;
import com.fitness.AiService.dto.GeminiResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.Duration;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class OpenAiRecommendationService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final WebClient webClient;

    public String generateRecommendation(String prompt) {
        log.info("Sending request to Google Gemini API");

        // -------- PART --------
        GeminiRequest.Part part = new GeminiRequest.Part();
        part.setText(prompt);

        // -------- CONTENT --------
        GeminiRequest.Content content = new GeminiRequest.Content();
        content.setRole("user");            // ✅ REQUIRED
        content.setParts(List.of(part));

        GeminiRequest.GenerationConfig config = new GeminiRequest.GenerationConfig();
        config.setTemperature(0.8);
        config.setMaxOutputTokens(1600);

        GeminiRequest request = new GeminiRequest();
        request.setContents(List.of(content));
        request.setGenerationConfig(config);

        try {
            GeminiResponse response = webClient.post()
                    .uri("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + apiKey)
                    .header("Content-Type", "application/json")
                    .bodyValue(request)
                    .retrieve()
                    .bodyToMono(GeminiResponse.class)
                    .timeout(Duration.ofSeconds(60))
                    .block();

            if (response == null ||
                    response.getCandidates() == null ||
                    response.getCandidates().isEmpty() ||
                    response.getCandidates().get(0).getContent() == null ||
                    response.getCandidates().get(0).getContent().getParts() == null ||
                    response.getCandidates().get(0).getContent().getParts().isEmpty()) {

                throw new RuntimeException("Empty or invalid response from Gemini API");
            }

            String result =
                    response.getCandidates()
                            .get(0)
                            .getContent()
                            .getParts()
                            .get(0)
                            .getText();

            log.info("Gemini API response received successfully");
            return result;

        } catch (Exception e) {
            log.error("Gemini API call failed", e);
            throw new RuntimeException("Failed to get response from Gemini API", e);
        }
    }
}
