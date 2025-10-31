package com.example.Skil_Gap_analysis.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.util.Set;

@Entity
@Table(name = "candidates")
public class CandidateProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ---------- Personal ----------
    @NotBlank
    private String name;

    @Email
    @NotBlank
    private String email;

    @NotBlank
    private String phone;

    private String state;
    private String city;

    // ---------- Education ----------
    @NotBlank
    private String degree;

    private String degreeOther;

    @NotBlank
    private String branch;

    @NotBlank
    private String university;

    private Integer gradYear;
    private Double experience;

    // ---------- Role Preferences ----------
    @NotBlank
    private String preferredRole;

    private String secondaryRole;

    @NotBlank
    private String employmentType;

    @NotBlank
    private String workMode;

    // ---------- Interests ----------
    @ElementCollection
    @CollectionTable(
            name = "candidate_interests",
            joinColumns = @JoinColumn(name = "candidate_id")
    )
    @Column(name = "interest")
    private Set<String> interests;

    @Column(length = 1000)
    private String notes;

    // ---------- Getters and Setters ----------
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getDegree() { return degree; }
    public void setDegree(String degree) { this.degree = degree; }

    public String getDegreeOther() { return degreeOther; }
    public void setDegreeOther(String degreeOther) { this.degreeOther = degreeOther; }

    public String getBranch() { return branch; }
    public void setBranch(String branch) { this.branch = branch; }

    public String getUniversity() { return university; }
    public void setUniversity(String university) { this.university = university; }

    public Integer getGradYear() { return gradYear; }
    public void setGradYear(Integer gradYear) { this.gradYear = gradYear; }

    public Double getExperience() { return experience; }
    public void setExperience(Double experience) { this.experience = experience; }

    public String getPreferredRole() { return preferredRole; }
    public void setPreferredRole(String preferredRole) { this.preferredRole = preferredRole; }

    public String getSecondaryRole() { return secondaryRole; }
    public void setSecondaryRole(String secondaryRole) { this.secondaryRole = secondaryRole; }

    public String getEmploymentType() { return employmentType; }
    public void setEmploymentType(String employmentType) { this.employmentType = employmentType; }

    public String getWorkMode() { return workMode; }
    public void setWorkMode(String workMode) { this.workMode = workMode; }

    public Set<String> getInterests() { return interests; }
    public void setInterests(Set<String> interests) { this.interests = interests; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
