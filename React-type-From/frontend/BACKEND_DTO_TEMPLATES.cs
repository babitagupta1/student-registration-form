/**
 * QUICK COPY-PASTE TEMPLATE
 * 
 * Use this template structure for all your DTO files
 * Just replace PropertyName and error messages
 */

// ============================================================================
// TEMPLATE FOR ALL STRING PROPERTIES
// ============================================================================

[Required(ErrorMessage = "Field name is required.")]
[StringLength(100)]  // Adjust max length as needed
public string PropertyName { get; set; } = null!;


// ============================================================================
// TEMPLATE FOR EMAIL
// ============================================================================

[Required(ErrorMessage = "Email is required.")]
[EmailAddress(ErrorMessage = "Invalid email format.")]
public string Email { get; set; } = null!;


// ============================================================================
// TEMPLATE FOR PHONE
// ============================================================================

[Required(ErrorMessage = "Phone is required.")]
[Phone(ErrorMessage = "Invalid phone format.")]
[RegularExpression(@"^\d{10}$", ErrorMessage = "Phone must be 10 digits.")]
public string PrimaryMobile { get; set; } = null!;


// ============================================================================
// TEMPLATE FOR DATE
// ============================================================================

[Required(ErrorMessage = "Date is required.")]
public DateTime DateOfBirth { get; set; }


// ============================================================================
// TEMPLATE FOR NUMERIC
// ============================================================================

[Required(ErrorMessage = "Amount is required.")]
[Range(0, double.MaxValue, ErrorMessage = "Must be greater than 0.")]
public decimal Amount { get; set; }


// ============================================================================
// TEMPLATE FOR NESTED OBJECT
// ============================================================================

[Required(ErrorMessage = "Personal details are required.")]
public PersonalDetailsDto PersonalDetails { get; set; } = null!;


// ============================================================================
// TEMPLATE FOR COLLECTION (List)
// ============================================================================

[Required(ErrorMessage = "At least one item is required.")]
[MinLength(1, ErrorMessage = "At least one item is required.")]
public List<AddressDto> Addresses { get; set; } = new List<AddressDto>();


// ============================================================================
// TEMPLATE FOR OPTIONAL PROPERTIES
// ============================================================================

public string? SecondaryMobile { get; set; }  // No [Required]

public GuardianDto? Guardian { get; set; }  // No [Required]


// ============================================================================
// FULL EXAMPLE DTO
// ============================================================================

using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace Student_From_using_API.DTOs
{
    public class StudentCreationDto
    {
        // -------- BASIC INFO (ALL REQUIRED) --------
        
        [Required(ErrorMessage = "First name is required.")]
        [StringLength(100)]
        public string FirstName { get; set; } = null!;

        [Required(ErrorMessage = "Middle name is required.")]
        [StringLength(100)]
        public string MiddleName { get; set; } = null!;

        [Required(ErrorMessage = "Last name is required.")]
        [StringLength(100)]
        public string LastName { get; set; } = null!;

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress]
        public string Email { get; set; } = null!;

        [Required(ErrorMessage = "Gender is required.")]
        public string Gender { get; set; } = null!;


        // -------- NESTED OBJECTS (ALL REQUIRED) --------
        
        [Required(ErrorMessage = "Personal details are required.")]
        public PersonalDetailsDto PersonalDetails { get; set; } = null!;

        [Required(ErrorMessage = "Contact information is required.")]
        public ContactInfoDto ContactInfo { get; set; } = null!;

        [Required(ErrorMessage = "Emergency contact is required.")]
        public EmergencyContactDto EmergencyContact { get; set; } = null!;

        [Required(ErrorMessage = "Enrollment information is required.")]
        public EnrollmentDto Enrollment { get; set; } = null!;

        [Required(ErrorMessage = "Financial information is required.")]
        public FinancialDto Financial { get; set; } = null!;

        [Required(ErrorMessage = "Disability information is required.")]
        public DisabilityDto Disability { get; set; } = null!;

        [Required(ErrorMessage = "Ethnicity information is required.")]
        public EthnicityInfoDto EthnicityInfo { get; set; } = null!;

        [Required(ErrorMessage = "Transportation information is required.")]
        public TransportationDto Transportation { get; set; } = null!;


        // -------- COLLECTIONS --------
        
        [Required(ErrorMessage = "At least one address is required.")]
        [MinLength(1, ErrorMessage = "At least one address is required.")]
        public List<AddressDto> Addresses { get; set; } = new List<AddressDto>();

        public List<GuardianDto> Guardians { get; set; } = new List<GuardianDto>();  // Optional
        public List<ExtracurricularDto> Extracurriculars { get; set; } = new List<ExtracurricularDto>();  // Optional
        public List<AchievementDto> Achievements { get; set; } = new List<AchievementDto>();  // Optional
        public List<AcademicHistoryDto> AcademicHistories { get; set; } = new List<AcademicHistoryDto>();  // Optional


        // -------- FILES --------
        
        public List<IFormFile>? Documents { get; set; }  // Optional
        public IFormFile? Photo { get; set; }  // Optional
    }
}


// ============================================================================
// VALIDATION ATTRIBUTES REFERENCE
// ============================================================================

/*
┌─────────────────────────────────────────────────────────────────────────┐
│ ATTRIBUTE                          USAGE                                  │
├─────────────────────────────────────────────────────────────────────────┤
│ [Required]                         Field must have a value               │
│ [StringLength(50)]                 Max 50 characters                     │
│ [MinLength(5)]                     Min 5 characters                      │
│ [EmailAddress]                     Valid email format                    │
│ [Phone]                            Valid phone format                    │
│ [RegularExpression(@"^\d{10}$")]   Exactly 10 digits                     │
│ [Range(0, 100)]                    Numeric range 0-100                   │
│ [MinLength(1)]                     Collection has at least 1 item        │
└─────────────────────────────────────────────────────────────────────────┘
*/


// ============================================================================
// COMMON REGEX PATTERNS
// ============================================================================

/*
Phone (10 digits):              @"^\d{10}$"
Phone (10 digits with +):       @"^\+?977\d{10}$"
Citizenship (11 digits):        @"^\d{11}$"
Numeric only:                   @"^\d+$"
Alphanumeric:                   @"^[a-zA-Z0-9]+$"
Email-like:                     @"^[^\@\s]+@[^\@\s]+\.[^\@\s]+$"
*/


// ============================================================================
// STEP-BY-STEP FOR EACH DTO FILE
// ============================================================================

/*
1. OPEN StudentCreationDto.cs
   ✅ Add all [Required] for main properties
   ✅ Add [Required] for nested objects
   ✅ Add [Required][MinLength(1)] for Addresses

2. OPEN PersonalDetailsDto.cs
   ✅ Add [Required] for all properties
   ✅ Add [Required] for CitizenshipInfo nested object

3. OPEN CitizenshipInfoDto.cs
   ✅ Add [Required] for all properties
   ✅ Add [RegularExpression] for CitizenshipNumber

4. OPEN ContactInfoDto.cs
   ✅ Add [Required] for PrimaryMobile and Email
   ✅ Add [Phone] for phone numbers
   ✅ Add [EmailAddress] for emails
   ✅ Leave secondary/alternate as optional

5. OPEN AddressDto.cs
   ✅ Add [Required] for ALL properties

6. OPEN EmergencyContactDto.cs
   ✅ Add [Required] for ALL properties

7. OPEN EnrollmentDto.cs
   ✅ Add [Required] for ALL properties

8. OPEN FinancialDto.cs
   ✅ Add [Required] for FeeCategory
   ✅ Leave Scholarship as optional

9. OPEN DisabilityDto.cs
   ✅ Add [Required] for Status

10. OPEN EthnicityInfoDto.cs
    ✅ Add [Required] for Name

11. OPEN TransportationDto.cs
    ✅ Add [Required] for Method

12. LEAVE THESE OPTIONAL:
    ❌ GuardianDto.cs
    ❌ AcademicHistoryDto.cs
    ❌ ExtracurricularDto.cs
    ❌ AchievementDto.cs

13. TEST
    ✅ Rebuild solution
    ✅ Submit form with empty fields
    ✅ Check validation errors
*/
