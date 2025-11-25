package com.example.taskmanager.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;

import java.util.Map;

@Service
public class AiService {

    private final String API_URL = "https://api.deepinfra.com/v1/openai/chat/completions"; 
    private final String API_KEY = "YOUR_API_KEY"; // keep in env variable ideally

    private RestTemplate restTemplate = new RestTemplate();

    public String generateSummary(String text) {

        Map<String, Object> payload = Map.of(
            "model", "meta-llama/Meta-Llama-3-8B-Instruct",
            "messages", new Object[]{
                Map.of("role", "user", "content", "Summarize this task in one line: " + text)
            }
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(API_KEY);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(payload, headers);

        Map response = restTemplate.postForObject(API_URL, request, Map.class);

        var choices = (java.util.List<Map<String, Object>>) response.get("choices");
        return (String) ((Map) choices.get(0).get("message")).get("content");
    }

    public String predictPriority(String text) {

        Map<String, Object> payload = Map.of(
            "model", "meta-llama/Meta-Llama-3-8B-Instruct",
            "messages", new Object[]{
                Map.of("role", "user", "content", """
                    Classify this task as LOW, MEDIUM, or HIGH priority.
                    Respond with only the label.
                    Task: """ + text)
            }
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(API_KEY);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(payload, headers);

        Map response = restTemplate.postForObject(API_URL, request, Map.class);

        var choices = (java.util.List<Map<String, Object>>) response.get("choices");
        return (String) ((Map) choices.get(0).get("message")).get("content");
    }
}
