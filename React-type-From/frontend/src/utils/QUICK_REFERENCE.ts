/**
 * QUICK REFERENCE - Copy & Paste Valid Student Payload
 * This is the MINIMUM valid payload for testing the API
 */

const QUICK_TEST_PAYLOAD = {
  FirstName: "Sabita",
  MiddleName: "Kumar",
  LastName: "Sharma",
  Email: "sabita@example.com",
  Gender: "Female",
  PersonalDetails: {
    DateOfBirth: "2001-05-15",
    PlaceOfBirth: "Kathmandu",
    BloodGroup: "O+",
    MaritalStatus: "Single",
    Religion: "Hinduism",
    CitizenshipInfo: {
      Nationality: "Nepali",
      CitizenshipNumber: "12345678901",
      CitizenshipIssueDate: "2019-01-15",
      CitizenshipIssueDistrict: "Kathmandu"
    }
  },
  ContactInfo: {
    PrimaryMobile: "9841234567",
    Email: "sabita@example.com"
  },
  Addresses: [
    {
      Type: "Permanent",
      Province: "Bagmati",
      District: "Kathmandu",
      Municipality: "KMC",
      Ward: "10",
      Street: "New Road",
      HouseNumber: "101"
    }
  ],
  Guardians: [],
  EmergencyContact: {
    ContactName: "Jane Sharma",
    Relation: "Mother",
    ContactNumber: "9811234567"
  },
  Enrollment: {
    Faculty: "Engineering",
    Program: "Computer Science",
    CourseLevel: "Bachelor",
    AcademicYear: "2025",
    Semester: "1",
    Section: "A",
    RollNumber: "CS001",
    RegistrationNumber: "2025001",
    EnrollDate: "2025-08-01",
    AcademicStatus: "Active"
  },
  Financial: {
    FeeCategory: "Full Fee"
  },
  Disability: {
    Status: "None"
  },
  EthnicityInfo: {
    Name: "Brahmin"
  },
  Transportation: {
    Method: "Bus"
  },
  Documents: [],
  Extracurriculars: [],
  Achievements: [],
  AcademicHistories: []
};

/**
 * FORMDATA EQUIVALENT
 * How this looks when sent as multipart/form-data:
 * 
 * FirstName: Sabita
 * MiddleName: Kumar
 * LastName: Sharma
 * Email: sabita@example.com
 * Gender: Female
 * PersonalDetails.DateOfBirth: 2001-05-15
 * PersonalDetails.PlaceOfBirth: Kathmandu
 * PersonalDetails.BloodGroup: O+
 * PersonalDetails.MaritalStatus: Single
 * PersonalDetails.Religion: Hinduism
 * PersonalDetails.CitizenshipInfo.Nationality: Nepali
 * PersonalDetails.CitizenshipInfo.CitizenshipNumber: 12345678901
 * PersonalDetails.CitizenshipInfo.CitizenshipIssueDate: 2019-01-15
 * PersonalDetails.CitizenshipInfo.CitizenshipIssueDistrict: Kathmandu
 * ContactInfo.PrimaryMobile: 9841234567
 * ContactInfo.Email: sabita@example.com
 * Addresses[0].Type: Permanent
 * Addresses[0].Province: Bagmati
 * Addresses[0].District: Kathmandu
 * Addresses[0].Municipality: KMC
 * Addresses[0].Ward: 10
 * Addresses[0].Street: New Road
 * Addresses[0].HouseNumber: 101
 * EmergencyContact.ContactName: Jane Sharma
 * EmergencyContact.Relation: Mother
 * EmergencyContact.ContactNumber: 9811234567
 * Enrollment.Faculty: Engineering
 * Enrollment.Program: Computer Science
 * Enrollment.CourseLevel: Bachelor
 * Enrollment.AcademicYear: 2025
 * Enrollment.Semester: 1
 * Enrollment.Section: A
 * Enrollment.RollNumber: CS001
 * Enrollment.RegistrationNumber: 2025001
 * Enrollment.EnrollDate: 2025-08-01
 * Enrollment.AcademicStatus: Active
 * Financial.FeeCategory: Full Fee
 * Disability.Status: None
 * EthnicityInfo.Name: Brahmin
 * Transportation.Method: Bus
 */

/**
 * POSTMAN SETUP
 * 
 * 1. Create new POST request to: https://localhost:7096/api/Students
 * 2. Go to Body tab
 * 3. Select "form-data" (radio button)
 * 4. Add these key-value pairs:
 * 
 * KEY                                          VALUE
 * ============================================ =====================================================
 * FirstName                                    Sabita
 * MiddleName                                   Kumar
 * LastName                                     Sharma
 * Email                                        sabita@example.com
 * Gender                                       Female
 * PersonalDetails.DateOfBirth                  2001-05-15
 * PersonalDetails.PlaceOfBirth                 Kathmandu
 * PersonalDetails.BloodGroup                   O+
 * PersonalDetails.MaritalStatus                Single
 * PersonalDetails.Religion                     Hinduism
 * PersonalDetails.CitizenshipInfo.Nationality  Nepali
 * PersonalDetails.CitizenshipInfo.CitizenshipNumber  12345678901
 * PersonalDetails.CitizenshipInfo.CitizenshipIssueDate  2019-01-15
 * PersonalDetails.CitizenshipInfo.CitizenshipIssueDistrict  Kathmandu
 * ContactInfo.PrimaryMobile                    9841234567
 * ContactInfo.Email                            sabita@example.com
 * Addresses[0].Type                            Permanent
 * Addresses[0].Province                        Bagmati
 * Addresses[0].District                        Kathmandu
 * Addresses[0].Municipality                    KMC
 * Addresses[0].Ward                            10
 * Addresses[0].Street                          New Road
 * Addresses[0].HouseNumber                     101
 * EmergencyContact.ContactName                 Jane Sharma
 * EmergencyContact.Relation                    Mother
 * EmergencyContact.ContactNumber               9811234567
 * Enrollment.Faculty                           Engineering
 * Enrollment.Program                           Computer Science
 * Enrollment.CourseLevel                       Bachelor
 * Enrollment.AcademicYear                      2025
 * Enrollment.Semester                          1
 * Enrollment.Section                           A
 * Enrollment.RollNumber                        CS001
 * Enrollment.RegistrationNumber                2025001
 * Enrollment.EnrollDate                        2025-08-01
 * Enrollment.AcademicStatus                    Active
 * Financial.FeeCategory                        Full Fee
 * Disability.Status                            None
 * EthnicityInfo.Name                           Brahmin
 * Transportation.Method                        Bus
 */

/**
 * COMMON FIELD VALUES REFERENCE
 * Use these as examples when filling the form:
 * 
 * Gender: "Male" | "Female" | "Other"
 * 
 * BloodGroup: "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-"
 * 
 * MaritalStatus: "Single" | "Married" | "Divorced" | "Widowed"
 * 
 * Religion: "Hinduism" | "Buddhism" | "Christianity" | "Islam" | "Other"
 * 
 * CourseLevel: "Bachelor" | "Master" | "Diploma" | "Certificate"
 * 
 * AcademicStatus: "Active" | "On Hold" | "Completed"
 * 
 * DisabilityStatus: "None" | "Physical" | "Visual" | "Hearing" | "Other"
 * 
 * TransportationMethod: "Walk" | "Bicycle" | "Bus" | "Private Vehicle"
 * 
 * GuardianType: "Father" | "Mother" | "Guardian" | "Other"
 * 
 * AddressType: "Permanent" | "Temporary"
 */

export default QUICK_TEST_PAYLOAD;
