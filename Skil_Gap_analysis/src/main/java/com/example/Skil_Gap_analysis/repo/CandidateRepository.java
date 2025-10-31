package com.example.Skil_Gap_analysis.repo;

import com.example.Skil_Gap_analysis.model.CandidateProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CandidateRepository extends JpaRepository<CandidateProfile, Long> {
    Optional<CandidateProfile> findByEmail(String email);
}
