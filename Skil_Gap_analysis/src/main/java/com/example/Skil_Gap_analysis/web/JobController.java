package com.example.Skil_Gap_analysis.web;
import java.util.List;
import com.example.Skil_Gap_analysis.dto.PrepResponse;

import com.example.Skil_Gap_analysis.dto.JobRequest;
import com.example.Skil_Gap_analysis.model.Job;
import com.example.Skil_Gap_analysis.repo.JobRepository;
import jakarta.validation.Valid;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:3000"}) // remove/adjust if using global CORS
public class JobController {

    private final JobRepository repo;
    public JobController(JobRepository repo) { this.repo = repo; }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Job create(@Valid @RequestBody JobRequest req) {
        Job j = new Job();
        j.setTitle(req.title());
        j.setCompany(req.company());
        j.setLocation(req.location());
        j.setEmploymentType(req.employmentType());
        j.setWorkMode(req.workMode());
        j.setDescription(req.description());
        j.setTags(req.tags());
        if (req.active() != null) j.setActive(req.active());
        return repo.save(j);
    }

    @GetMapping
    public Page<Job> list(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String employmentType,
            @RequestParam(required = false) String workMode,
            @RequestParam(required = false) String domain,     // ← NEW
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "postedAt,DESC") String sort
    ) {
        String[] parts = sort.split(",", 2);
        String sortField = (parts.length > 0 && !parts[0].isBlank()) ? parts[0] : "postedAt";
        Sort.Direction dir = (parts.length > 1 && "ASC".equalsIgnoreCase(parts[1])) ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sortField));
        return repo.search(
                (q == null || q.isBlank()) ? null : q.trim(),
                (location == null || location.isBlank()) ? null : location.trim(),
                (employmentType == null || employmentType.isBlank()) ? null : employmentType.trim(),
                (workMode == null || workMode.isBlank()) ? null : workMode.trim(),
                (domain == null || domain.isBlank()) ? null : domain.trim(),           // ← NEW
                pageable
        );
    }


    @GetMapping("/{id}")
    public Job get(@PathVariable Long id) {
        return repo.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));
    }

    @PutMapping("/{id}")
    public Job update(@PathVariable Long id, @Valid @RequestBody JobRequest req) {
        Job j = repo.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));

        j.setTitle(req.title());
        j.setCompany(req.company());
        j.setLocation(req.location());
        j.setEmploymentType(req.employmentType());
        j.setWorkMode(req.workMode());
        j.setDescription(req.description());
        j.setTags(req.tags());
        if (req.active() != null) j.setActive(req.active());

        return repo.save(j);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found");
        }
        repo.deleteById(id);
    }
    @GetMapping("/{id}/prep")
    public PrepResponse prep(@PathVariable Long id) {
        Job j = repo.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));

        // infer domain from first tag (or from title if tags empty)
        String domain = (j.getTags() != null && !j.getTags().isEmpty())
                ? j.getTags().iterator().next().toLowerCase()
                : inferDomainFromText((j.getTitle() + " " + j.getDescription()).toLowerCase());

        // Default fallbacks
        List<String> core = List.of("Problem Solving", "Git", "REST APIs");
        List<String> plus = List.of("System Design basics", "Communication");
        List<String> roadmap = List.of("Understand role requirements", "Fill skill gaps", "Build a project", "Mock interview");
        List<PrepResponse.Resource> resources = List.of(
                new PrepResponse.Resource("Interview Prep – DS/Algo Handbook",
                        "https://neetcode.io/", "NeetCode", "All")
        );
        PrepResponse.CourseCount cc = new PrepResponse.CourseCount(4, 8, 3, 15);

        switch (domain) {
            case "web" -> {
                core = List.of("HTML/CSS", "JavaScript/TypeScript", "React", "HTTP/REST", "Basic SQL");
                plus = List.of("Node.js", "Vite", "Testing (Jest)", "CI/CD basics");
                roadmap = List.of(
                        "Revise JS/TS and modern React (hooks, state, effects)",
                        "Build 2 portfolio apps (auth + CRUD + filters/sort/pagination)",
                        "Connect to a Spring Boot API, handle errors & loading",
                        "Add tests and deploy (Render/Netlify/Vercel)"
                );
                resources = List.of(
                        new PrepResponse.Resource("Full Modern React Guide", "https://react.dev/learn", "React", "Beginner-Intermediate"),
                        new PrepResponse.Resource("Spring Boot + REST", "https://spring.io/guides", "Spring", "Beginner"),
                        new PrepResponse.Resource("Frontend System Design", "https://frontendmasters.com", "Frontend Masters", "Intermediate")
                );
                cc = new PrepResponse.CourseCount(5, 12, 2, 19);
            }
            case "embedded" -> {
                core = List.of("C Programming", "MCU Basics (STM32/AVR)", "RTOS basics", "I2C/SPI/UART", "Debugging with JTAG");
                plus = List.of("FreeRTOS", "CAN/CANopen", "Basic PCB awareness");
                roadmap = List.of("Refresh C & pointers", "Work with a dev board (blinky→sensors)", "RTOS tasks & queues", "Project: sensor-to-CAN gateway");
                resources = List.of(
                        new PrepResponse.Resource("FreeRTOS Fundamentals", "https://freertos.org", "FreeRTOS", "Beginner"),
                        new PrepResponse.Resource("STM32 Cube HAL Workshop", "https://stm32world.com", "STM", "Beginner-Intermediate")
                );
                cc = new PrepResponse.CourseCount(3, 9, 4, 16);
            }
            case "iot" -> {
                core = List.of("ESP32/ESP-IDF", "MQTT", "HTTP/REST", "JSON", "Cloud IoT (AWS/GCP/Azure) basics");
                plus = List.of("Node-RED", "Grafana", "InfluxDB");
                roadmap = List.of("ESP32 + sensors", "MQTT pub/sub to broker", "Cloud rules/visualization", "Project: smart monitoring");
                resources = List.of(
                        new PrepResponse.Resource("MQTT Essentials", "https://www.hivemq.com/mqtt-essentials/", "HiveMQ", "Beginner"),
                        new PrepResponse.Resource("AWS IoT Core Workshop", "https://catalog.workshops.aws/", "AWS", "Intermediate")
                );
                cc = new PrepResponse.CourseCount(4, 10, 3, 17);
            }
            case "ai-ml" -> {
                core = List.of("Python", "NumPy/Pandas", "Scikit-learn", "Model evaluation", "Basic stats");
                plus = List.of("TensorFlow/PyTorch", "Experiment tracking");
                roadmap = List.of("Data prep & EDA", "Classical ML pipeline", "Deploy simple inference API", "Project: end-to-end model");
                resources = List.of(
                        new PrepResponse.Resource("ML Crash Course", "https://developers.google.com/machine-learning/crash-course", "Google", "Beginner"),
                        new PrepResponse.Resource("Fast.ai Practical Deep Learning", "https://course.fast.ai/", "fast.ai", "Intermediate")
                );
                cc = new PrepResponse.CourseCount(6, 15, 4, 25);
            }
            case "mobile" -> {
                core = List.of("React Native Basics", "State mgmt", "Navigation", "APIs", "Store/Notifications");
                plus = List.of("Native modules", "Play Store/TestFlight");
                roadmap = List.of("RN fundamentals", "Build 2 screens + API", "Auth + offline cache", "Publish a test build");
                resources = List.of(
                        new PrepResponse.Resource("React Native Docs", "https://reactnative.dev/docs/getting-started", "Meta", "Beginner"),
                        new PrepResponse.Resource("Expo Guide", "https://docs.expo.dev/", "Expo", "Beginner-Intermediate")
                );
                cc = new PrepResponse.CourseCount(3, 9, 0, 12);
            }
            case "cloud" -> {
                core = List.of("Linux CLI", "Docker", "Basic AWS (EC2/S3/IAM)", "CI/CD", "Monitoring");
                plus = List.of("Kubernetes basics", "Terraform");
                roadmap = List.of("Containerize an app", "Deploy on VM", "Add CI/CD", "Observability (logs/metrics)");
                resources = List.of(
                        new PrepResponse.Resource("Docker Get Started", "https://docs.docker.com/get-started/", "Docker", "Beginner"),
                        new PrepResponse.Resource("AWS Skill Builder – Foundations", "https://skillbuilder.aws/", "AWS", "Beginner")
                );
                cc = new PrepResponse.CourseCount(5, 11, 2, 18);
            }
            default -> { /* keep defaults */ }
        }

        return new PrepResponse(
                j.getId(),
                j.getTitle(),
                core, plus, roadmap, resources, cc
        );
    }

    private String inferDomainFromText(String s) {
        if (s.contains("react") || s.contains("frontend") || s.contains("web")) return "web";
        if (s.contains("stm32") || s.contains("embedded") || s.contains("firmware")) return "embedded";
        if (s.contains("esp32") || s.contains("mqtt") || s.contains("iot")) return "iot";
        if (s.contains("ml") || s.contains("machine learning") || s.contains("data")) return "ai-ml";
        if (s.contains("android") || s.contains("react native") || s.contains("mobile")) return "mobile";
        if (s.contains("docker") || s.contains("k8s") || s.contains("cloud") || s.contains("devops")) return "cloud";
        return "web";
    }

}
