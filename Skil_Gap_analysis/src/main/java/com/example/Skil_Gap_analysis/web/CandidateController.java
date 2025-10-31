package com.example.Skil_Gap_analysis.web;

import com.example.Skil_Gap_analysis.dto.CandidateRequest;
import com.example.Skil_Gap_analysis.model.CandidateProfile;
import com.example.Skil_Gap_analysis.repo.CandidateRepository;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/candidates")
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:3000"})
public class CandidateController {

    private final CandidateRepository repo;

    public CandidateController(CandidateRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public CandidateProfile register(@Valid @RequestBody CandidateRequest req) {
        // upsert by email
        CandidateProfile c = repo.findByEmail(req.email()).orElse(new CandidateProfile());

        c.setName(req.name());
        c.setEmail(req.email());
        c.setPhone(req.phone());
        c.setState(req.state());
        c.setCity(req.city());

        c.setDegree(req.degree());
        c.setDegreeOther(req.degreeOther());
        c.setBranch(req.branch());
        c.setUniversity(req.university());
        c.setGradYear(req.gradYear());
        c.setExperience(req.experience());

        c.setPreferredRole(req.preferredRole());
        c.setSecondaryRole(req.secondaryRole());
        c.setEmploymentType(req.employmentType());
        c.setWorkMode(req.workMode());

        c.setInterests(req.interests());
        c.setNotes(req.notes());

        return repo.save(c);
    }

    @GetMapping("/{id}")
    public CandidateProfile get(@PathVariable Long id) {
        return repo.findById(id).orElseThrow();
    }
}
