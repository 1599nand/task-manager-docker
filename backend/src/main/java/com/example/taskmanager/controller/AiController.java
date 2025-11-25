package com.example.taskmanager.controller;

import com.example.taskmanager.service.AiService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ai")
@CrossOrigin(origins = "http://localhost:5174")
public class AiController {

    private final AiService aiService;

    public AiController(AiService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/summarize")
    public String summarize(@RequestBody String text) {
        return aiService.generateSummary(text);
    }

    @PostMapping("/priority")
    public String priority(@RequestBody String text) {
        return aiService.predictPriority(text);
    }
}
