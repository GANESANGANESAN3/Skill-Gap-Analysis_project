package com.example.Skil_Gap_analysis.dto;

import java.util.List;

public record PrepResponse(
        Long jobId,
        String role,
        List<String> coreSkills,
        List<String> niceToHave,
        List<String> roadmap,
        List<Resource> resources,
        CourseCount courses
) {
    public record Resource(String title, String url, String provider, String level) {}
    public record CourseCount(Integer coursera, Integer udemy, Integer nptel, Integer total) {}
}
