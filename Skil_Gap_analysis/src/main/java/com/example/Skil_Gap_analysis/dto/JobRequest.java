package com.example.Skil_Gap_analysis.dto;

import jakarta.validation.constraints.NotBlank;
import java.util.Set;

public record JobRequest(
        @NotBlank String title,
        @NotBlank String company,
        @NotBlank String location,
        @NotBlank String employmentType,
        @NotBlank String workMode,
        String description,
        Set<String> tags,
        Boolean active
) {}

