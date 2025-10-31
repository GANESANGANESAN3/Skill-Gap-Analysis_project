package com.example.Skil_Gap_analysis.repo;

import com.example.Skil_Gap_analysis.model.Job;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;

public interface JobRepository extends JpaRepository<Job, Long> {

    @Query("""
     SELECT DISTINCT j FROM Job j
     LEFT JOIN j.tags t
     WHERE j.active = true
       AND (:q IS NULL OR LOWER(j.title) LIKE LOWER(CONCAT('%', :q, '%'))
                         OR LOWER(j.company) LIKE LOWER(CONCAT('%', :q, '%')))
       AND (:location IS NULL OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%')))
       AND (:employmentType IS NULL OR j.employmentType = :employmentType)
       AND (:workMode IS NULL OR j.workMode = :workMode)
       AND (:domain IS NULL OR LOWER(t) = LOWER(:domain))
     """)
    Page<Job> search(@Param("q") String q,
                     @Param("location") String location,
                     @Param("employmentType") String employmentType,
                     @Param("workMode") String workMode,
                     @Param("domain") String domain,
                     Pageable pageable);
}
