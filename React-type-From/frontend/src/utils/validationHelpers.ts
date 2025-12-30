// Validation helpers and required fields mapping

export interface RequiredField {
  fieldName: string;
  displayName: string;
  step: number;
  description?: string;
}

export const REQUIRED_FIELDS: RequiredField[] = [
  // Step 1 - Personal Details
  { fieldName: 'FirstName', displayName: 'First Name', step: 1, description: 'Student\'s first name' },
  { fieldName: 'MiddleName', displayName: 'Middle Name', step: 1, description: 'Student\'s middle name' },
  { fieldName: 'LastName', displayName: 'Last Name', step: 1, description: 'Student\'s last name' },
  { fieldName: 'Email', displayName: 'Email', step: 1, description: 'Primary email address' },
  { fieldName: 'Gender', displayName: 'Gender', step: 1, description: 'Male / Female / Other' },
  { fieldName: 'PersonalDetails.DateOfBirth', displayName: 'Date of Birth', step: 1, description: 'YYYY-MM-DD format' },
  { fieldName: 'PersonalDetails.PlaceOfBirth', displayName: 'Place of Birth', step: 1, description: 'City/District name' },
  { fieldName: 'PersonalDetails.BloodGroup', displayName: 'Blood Group', step: 1, description: 'A+, A-, B+, B-, AB+, AB-, O+, O-' },
  { fieldName: 'PersonalDetails.MaritalStatus', displayName: 'Marital Status', step: 1, description: 'Single / Married / Divorced / Widowed' },
  { fieldName: 'PersonalDetails.Religion', displayName: 'Religion', step: 1, description: 'Hinduism / Buddhism / etc' },
  { fieldName: 'PersonalDetails.CitizenshipInfo.Nationality', displayName: 'Nationality', step: 1, description: 'Nepali / Indian / etc' },
  { fieldName: 'PersonalDetails.CitizenshipInfo.CitizenshipNumber', displayName: 'Citizenship Number', step: 1, description: '11-digit number' },
  { fieldName: 'PersonalDetails.CitizenshipInfo.CitizenshipIssueDate', displayName: 'Citizenship Issue Date', step: 1, description: 'YYYY-MM-DD format' },
  { fieldName: 'PersonalDetails.CitizenshipInfo.CitizenshipIssueDistrict', displayName: 'Citizenship Issue District', step: 1, description: 'District name' },

  // Step 2 - Contact & Address
  { fieldName: 'ContactInfo.PrimaryMobile', displayName: 'Primary Mobile', step: 2, description: '10-digit number (98xxxxxxxx)' },
  { fieldName: 'ContactInfo.SecondaryMobile', displayName: 'Secondary Mobile', step: 2, description: 'Optional' },
  { fieldName: 'ContactInfo.Email', displayName: 'Contact Email', step: 2, description: 'Valid email address' },
  { fieldName: 'ContactInfo.AlternateEmail', displayName: 'Alternate Email', step: 2, description: 'Optional' },
  { fieldName: 'Addresses[0].Province', displayName: 'Address - Province', step: 2, description: 'Bagmati / Gandaki / etc' },
  { fieldName: 'Addresses[0].District', displayName: 'Address - District', step: 2, description: 'Kathmandu / Lalitpur / etc' },
  { fieldName: 'Addresses[0].Municipality', displayName: 'Address - Municipality', step: 2, description: 'KMC / Bhaktapur / etc' },
  { fieldName: 'Addresses[0].Ward', displayName: 'Address - Ward', step: 2, description: 'Ward number (1-32)' },
  { fieldName: 'Addresses[0].Street', displayName: 'Address - Street', step: 2, description: 'Street name' },
  { fieldName: 'Addresses[0].HouseNumber', displayName: 'Address - House Number', step: 2, description: 'House/Building number' },

  // Step 3 - Guardian & Academic (Guardians is optional but Addresses must have at least 1)

  // Step 4 - Enrollment & Other
  { fieldName: 'Enrollment.Faculty', displayName: 'Faculty', step: 4, description: 'Engineering / Science / etc' },
  { fieldName: 'Enrollment.Program', displayName: 'Program', step: 4, description: 'Computer Science / Electronics / etc' },
  { fieldName: 'Enrollment.CourseLevel', displayName: 'Course Level', step: 4, description: 'Bachelor / Master' },
  { fieldName: 'Enrollment.AcademicYear', displayName: 'Academic Year', step: 4, description: '2025 / 2025-2026' },
  { fieldName: 'Enrollment.Semester', displayName: 'Semester', step: 4, description: '1 / 2 / Fall / Spring' },
  { fieldName: 'Enrollment.Section', displayName: 'Section', step: 4, description: 'A / B / C' },
  { fieldName: 'Enrollment.RollNumber', displayName: 'Roll Number', step: 4, description: 'CS001 / ENG101' },
  { fieldName: 'Enrollment.RegistrationNumber', displayName: 'Registration Number', step: 4, description: '2025001' },
  { fieldName: 'Enrollment.EnrollDate', displayName: 'Enrollment Date', step: 4, description: 'YYYY-MM-DD format' },
  { fieldName: 'Enrollment.AcademicStatus', displayName: 'Academic Status', step: 4, description: 'Active / On Hold / Completed' },
  { fieldName: 'EmergencyContact.ContactName', displayName: 'Emergency Contact Name', step: 4, description: 'Full name' },
  { fieldName: 'EmergencyContact.Relation', displayName: 'Emergency Contact Relation', step: 4, description: 'Father / Mother / etc' },
  { fieldName: 'EmergencyContact.ContactNumber', displayName: 'Emergency Contact Number', step: 4, description: '10-digit number' },
  { fieldName: 'Disability.Status', displayName: 'Disability Status', step: 4, description: 'None / Physical / Visual / Hearing / Other' },
  { fieldName: 'EthnicityInfo.Name', displayName: 'Ethnicity', step: 4, description: 'Brahmin / Chhetri / etc' },
  { fieldName: 'Transportation.Method', displayName: 'Transportation Method', step: 4, description: 'Walk / Bus / Private Vehicle' },
  { fieldName: 'Financial.FeeCategory', displayName: 'Fee Category', step: 4, description: 'Full Fee / Half Fee / etc' },
];

export const getRequiredFieldsByStep = (step: number): RequiredField[] => {
  return REQUIRED_FIELDS.filter(field => field.step === step);
};

export const getAllRequiredFields = (): RequiredField[] => {
  return REQUIRED_FIELDS;
};
