package com.localproblems.os.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

/**
 * Request DTO for officer/admin registration
 */
public class OfficerRegistrationRequest {
    
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    @Pattern(regexp = "^[a-zA-Z0-9._%+-]+@gov\\.in$", message = "Must be a government email (@gov.in)")
    private String email;
    
    @NotBlank(message = "Password is required")
    private String password;
    
    @NotBlank(message = "Name is required")
    private String name;
    
    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+]?[0-9]{10,15}$", message = "Invalid phone number format")
    private String phone;
    
    @NotBlank(message = "Government ID is required")
    private String governmentId;
    
    @NotBlank(message = "Government ID type is required")
    private String governmentIdType; // EMPLOYEE_ID, BADGE_NUMBER, AADHAAR, PAN
    
    @NotNull(message = "Department ID is required")
    private Long departmentId;
    
    @NotBlank(message = "Designation is required")
    private String designation;
    
    private String officeAddress;
    
    @NotBlank(message = "Office phone is required")
    private String officePhone;
    
    private String reportingOfficer;
    
    // Constructors
    public OfficerRegistrationRequest() {
    }
    
    // Getters and Setters
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getPassword() {
        return password;
    }
    
    public void setPassword(String password) {
        this.password = password;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getPhone() {
        return phone;
    }
    
    public void setPhone(String phone) {
        this.phone = phone;
    }
    
    public String getGovernmentId() {
        return governmentId;
    }
    
    public void setGovernmentId(String governmentId) {
        this.governmentId = governmentId;
    }
    
    public String getGovernmentIdType() {
        return governmentIdType;
    }
    
    public void setGovernmentIdType(String governmentIdType) {
        this.governmentIdType = governmentIdType;
    }
    
    public Long getDepartmentId() {
        return departmentId;
    }
    
    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }
    
    public String getDesignation() {
        return designation;
    }
    
    public void setDesignation(String designation) {
        this.designation = designation;
    }
    
    public String getOfficeAddress() {
        return officeAddress;
    }
    
    public void setOfficeAddress(String officeAddress) {
        this.officeAddress = officeAddress;
    }
    
    public String getOfficePhone() {
        return officePhone;
    }
    
    public void setOfficePhone(String officePhone) {
        this.officePhone = officePhone;
    }
    
    public String getReportingOfficer() {
        return reportingOfficer;
    }
    
    public void setReportingOfficer(String reportingOfficer) {
        this.reportingOfficer = reportingOfficer;
    }
}
