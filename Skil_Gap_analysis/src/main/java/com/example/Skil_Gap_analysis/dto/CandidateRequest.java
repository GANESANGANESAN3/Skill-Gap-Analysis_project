package com.example.Skil_Gap_analysis.dto;

import jakarta.validation.constraints.*;
import java.util.Set;

public record CandidateRequest(
        @NotBlank String name,
        @Email @NotBlank String email,
        @Pattern(regexp="^[0-9]{10}$") String phone,
        String state,
        String city,
        @NotBlank String degree,
        String degreeOther,
        @NotBlank String branch,
        @NotBlank String university,
        Integer gradYear,
        Double experience,
        String preferredRole,
        String secondaryRole,
        @NotBlank String employmentType,
        @NotBlank String workMode,
        Set<String> interests,
        String notes
) {}
