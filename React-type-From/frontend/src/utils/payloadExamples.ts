/**
 * COMPLETE VALID JSON PAYLOAD EXAMPLE
 * This is a fully populated student record with all required fields
 * Copy this as a reference when testing your API
 */

export const VALID_STUDENT_PAYLOAD = {
  // Basic Information
  FirstName: "Sabita",
  MiddleName: "Kumar",
  LastName: "Sharma",
  Email: "sabita.sharma@example.com",
  Gender: "Female",

  // Personal Details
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

  // Contact Information
  ContactInfo: {
    PrimaryMobile: "9841234567",
    SecondaryMobile: "9851234567",
    Email: "sabita.sharma@example.com",
    AlternateEmail: "sabita.alt@example.com"
  },

  // Addresses (must have at least 1)
  Addresses: [
    {
      Type: "Permanent",
      Province: "Bagmati",
      District: "Kathmandu",
      Municipality: "Kathmandu Metropolitan City",
      Ward: "10",
      Street: "Naya Road",
      HouseNumber: "101"
    }
  ],

  // Guardians (optional, can be empty array)
  Guardians: [
    {
      GuardianName: "Ram Kumar Sharma",
      GuardianMobile: "9801234567",
      GuardianRelation: "Father",
      GuardianType: "Father",
      Occupation: "Business"
    }
  ],

  // Emergency Contact
  EmergencyContact: {
    ContactName: "Sita Sharma",
    Relation: "Mother",
    ContactNumber: "9811234567"
  },

  // Enrollment Information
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

  // Financial Information
  Financial: {
    FeeCategory: "Full Fee",
    Scholarship: {
      Type: "Merit",
      ProviderName: "Government of Nepal",
      Amount: 5000,
      AccountHolder: "Sabita Sharma",
      BankName: "Nepal Bank",
      AccountNumber: "123456789",
      Branch: "Kathmandu Branch"
    }
  },

  // Disability Information
  Disability: {
    Status: "None",
    Percentage: 0
  },

  // Ethnicity Information
  EthnicityInfo: {
    Name: "Brahmin"
  },

  // Transportation
  Transportation: {
    Method: "Bus"
  },

  // Documents (optional - files uploaded separately via FormData)
  Documents: [],

  // Extracurricular Activities (optional)
  Extracurriculars: [
    {
      Activity: "Football"
    },
    {
      Activity: "Debate Club"
    }
  ],

  // Achievements (optional)
  Achievements: [
    {
      Title: "Science Fair Winner",
      Organization: "ABC College",
      Year: 2023
    }
  ],

  // Academic History (optional)
  AcademicHistories: [
    {
      Qualification: "SEE",
      BoardUniversity: "NEB",
      InstitutionName: "ABC School",
      PassedYear: "2017",
      DivisionGPA: "A",
      MarksheetPath: "/files/see.pdf"
    },
    {
      Qualification: "+2 Science",
      BoardUniversity: "NEB",
      InstitutionName: "XYZ College",
      PassedYear: "2019",
      DivisionGPA: "B+",
      MarksheetPath: "/files/plus2.pdf"
    }
  ]
};

/**
 * MINIMAL VALID PAYLOAD
 * Bare minimum fields required to create a student
 */
export const MINIMAL_STUDENT_PAYLOAD = {
  FirstName: "John",
  MiddleName: "Kumar",
  LastName: "Doe",
  Email: "john@example.com",
  Gender: "Male",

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
    Email: "john@example.com"
  },

  Addresses: [
    {
      Type: "Permanent",
      Province: "Bagmati",
      District: "Kathmandu",
      Municipality: "KMC",
      Ward: "10",
      Street: "Road",
      HouseNumber: "101"
    }
  ],

  Guardians: [],

  EmergencyContact: {
    ContactName: "Jane Doe",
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
 * USAGE EXAMPLES:
 * 
 * // Use full payload
 * const formData = new FormData();
 * Object.entries(VALID_STUDENT_PAYLOAD).forEach(([key, value]) => {
 *   formData.append(key, JSON.stringify(value));
 * });
 * 
 * // Or use as reference in your form
 * const [studentData, setStudentData] = useState(MINIMAL_STUDENT_PAYLOAD);
 */
