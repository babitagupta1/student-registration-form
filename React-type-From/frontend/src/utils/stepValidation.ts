
import type { IStudentForm } from "../types/Student";

export interface StepValidationError {
  field: string;
  message: string;
}


export const validateStep1 = (data: IStudentForm): StepValidationError[] => {
  const errors: StepValidationError[] = [];

  // Basic info
  if (!data.FirstName?.trim()) errors.push({ field: 'FirstName', message: 'First Name is required' });
  if (!data.MiddleName?.trim()) errors.push({ field: 'MiddleName', message: 'Middle Name is required' });
  if (!data.LastName?.trim()) errors.push({ field: 'LastName', message: 'Last Name is required' });
  if (!data.Email?.trim()) errors.push({ field: 'Email', message: 'Email is required' });
  if (!data.Email?.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errors.push({ field: 'Email', message: 'Email format is invalid' });
  if (!data.Gender) errors.push({ field: 'Gender', message: 'Gender is required' });

  // Personal Details
  if (!data.PersonalDetails?.DateOfBirth?.trim()) errors.push({ field: 'DateOfBirth', message: 'Date of Birth is required' });
  if (!data.PersonalDetails?.PlaceOfBirth?.trim()) errors.push({ field: 'PlaceOfBirth', message: 'Place of Birth is required' });
  if (!data.PersonalDetails?.BloodGroup?.trim()) errors.push({ field: 'BloodGroup', message: 'Blood Group is required' });
  if (!data.PersonalDetails?.MaritalStatus?.trim()) errors.push({ field: 'MaritalStatus', message: 'Marital Status is required' });
  if (!data.PersonalDetails?.Religion?.trim()) errors.push({ field: 'Religion', message: 'Religion is required' });

  // Citizenship Info
  if (!data.PersonalDetails?.CitizenshipInfo?.Nationality?.trim()) errors.push({ field: 'Nationality', message: 'Nationality is required' });
  if (!data.PersonalDetails?.CitizenshipInfo?.CitizenshipNumber?.trim()) errors.push({ field: 'CitizenshipNumber', message: 'Citizenship Number is required' });
  if (!data.PersonalDetails?.CitizenshipInfo?.CitizenshipIssueDate?.trim()) errors.push({ field: 'CitizenshipIssueDate', message: 'Citizenship Issue Date is required' });
  if (!data.PersonalDetails?.CitizenshipInfo?.CitizenshipIssueDistrict?.trim()) errors.push({ field: 'CitizenshipIssueDistrict', message: 'Citizenship Issue District is required' });

  return errors;
};


export const validateStep2 = (data: IStudentForm): StepValidationError[] => {
  const errors: StepValidationError[] = [];

  // Contact Info
  if (!data.ContactInfo?.PrimaryMobile?.trim()) errors.push({ field: 'PrimaryMobile', message: 'Primary Mobile is required' });
  if (data.ContactInfo?.PrimaryMobile && !/^\d{10}$/.test(data.ContactInfo.PrimaryMobile.replace(/\D/g, ''))) {
    errors.push({ field: 'PrimaryMobile', message: 'Primary Mobile must be 10 digits' });
  }
  if (!data.ContactInfo?.Email?.trim()) errors.push({ field: 'ContactEmail', message: 'Contact Email is required' });

  // Address
  if (!data.Addresses || data.Addresses.length === 0) {
    errors.push({ field: 'Address', message: 'At least one address is required' });
  } else {
    const addr = data.Addresses[0];
    if (!addr.Type) errors.push({ field: 'AddressType', message: 'Address Type is required' });
    if (!addr.Province?.trim()) errors.push({ field: 'Province', message: 'Province is required' });
    if (!addr.District?.trim()) errors.push({ field: 'District', message: 'District is required' });
    if (!addr.Municipality?.trim()) errors.push({ field: 'Municipality', message: 'Municipality is required' });
    if (!addr.Ward?.trim()) errors.push({ field: 'Ward', message: 'Ward is required' });
    if (!addr.Street?.trim()) errors.push({ field: 'Street', message: 'Street is required' });
    if (!addr.HouseNumber?.trim()) errors.push({ field: 'HouseNumber', message: 'House Number is required' });
  }

  return errors;
};


export const validateStep3 = (data: IStudentForm): StepValidationError[] => {
  const errors: StepValidationError[] = [];

  // If guardians exist, validate them
  if (data.Guardians && data.Guardians.length > 0) {
    data.Guardians.forEach((guardian, index) => {
      if (!guardian.GuardianName?.trim()) {
        errors.push({ field: `Guardian${index}Name`, message: `Guardian ${index + 1} Name is required` });
      }
      if (!guardian.GuardianMobile?.trim()) {
        errors.push({ field: `Guardian${index}Mobile`, message: `Guardian ${index + 1} Mobile is required` });
      }
      if (!guardian.GuardianType) {
        errors.push({ field: `Guardian${index}Type`, message: `Guardian ${index + 1} Type is required` });
      }
    });
  }

  // Academic histories if present should have required fields
  if (data.AcademicHistories && data.AcademicHistories.length > 0) {
    data.AcademicHistories.forEach((history, index) => {
      if (!history.Qualification?.trim()) {
        errors.push({ field: `AcademicHistory${index}Qualification`, message: `Qualification ${index + 1} is required` });
      }
      if (!history.BoardUniversity?.trim()) {
        errors.push({ field: `AcademicHistory${index}BoardUniversity`, message: `Board/University ${index + 1} is required` });
      }
      if (!history.InstitutionName?.trim()) {
        errors.push({ field: `AcademicHistory${index}InstitutionName`, message: `Institution ${index + 1} is required` });
      }
    });
  }

  return errors;
};


export const validateStep4 = (data: IStudentForm): StepValidationError[] => {
  const errors: StepValidationError[] = [];

  // Enrollment
  if (!data.Enrollment?.Faculty?.trim()) errors.push({ field: 'Faculty', message: 'Faculty is required' });
  if (!data.Enrollment?.Program?.trim()) errors.push({ field: 'Program', message: 'Program is required' });
  if (!data.Enrollment?.CourseLevel?.trim()) errors.push({ field: 'CourseLevel', message: 'Course Level is required' });
  if (!data.Enrollment?.AcademicYear?.trim()) errors.push({ field: 'AcademicYear', message: 'Academic Year is required' });
  if (!data.Enrollment?.Semester?.trim()) errors.push({ field: 'Semester', message: 'Semester is required' });
  if (!data.Enrollment?.Section?.trim()) errors.push({ field: 'Section', message: 'Section is required' });
  if (!data.Enrollment?.RollNumber?.trim()) errors.push({ field: 'RollNumber', message: 'Roll Number is required' });
  if (!data.Enrollment?.RegistrationNumber?.trim()) errors.push({ field: 'RegistrationNumber', message: 'Registration Number is required' });
  if (!data.Enrollment?.EnrollDate?.trim()) errors.push({ field: 'EnrollDate', message: 'Enrollment Date is required' });
  if (!data.Enrollment?.AcademicStatus) errors.push({ field: 'AcademicStatus', message: 'Academic Status is required' });

  // Emergency Contact
  if (!data.EmergencyContact?.ContactName?.trim()) errors.push({ field: 'EmergencyContactName', message: 'Emergency Contact Name is required' });
  if (!data.EmergencyContact?.Relation?.trim()) errors.push({ field: 'EmergencyContactRelation', message: 'Emergency Contact Relation is required' });
  if (!data.EmergencyContact?.ContactNumber?.trim()) errors.push({ field: 'EmergencyContactNumber', message: 'Emergency Contact Number is required' });

  // Disability
  if (!data.Disability?.Status) errors.push({ field: 'DisabilityStatus', message: 'Disability Status is required' });

  // Ethnicity
  if (!data.EthnicityInfo?.Name?.trim()) errors.push({ field: 'EthnicityName', message: 'Ethnicity is required' });

  // Transportation
  if (!data.Transportation?.Method?.trim()) errors.push({ field: 'TransportationMethod', message: 'Transportation Method is required' });

  return errors;
};


export const validateStep5 = (data: IStudentForm): StepValidationError[] => {
  const errors: StepValidationError[] = [];

  // Financial (handled on Step 5 UI)
  if (!data.Financial?.FeeCategory?.trim()) {
    errors.push({ field: 'FeeCategory', message: 'Fee Category is required' });
  }

  return errors;
};

/**
 * Main validation dispatcher
 */
export const validateStep = (step: number, data: IStudentForm): StepValidationError[] => {
  switch (step) {
    case 1:
      return validateStep1(data);
    case 2:
      return validateStep2(data);
    case 3:
      return validateStep3(data);
    case 4:
      return validateStep4(data);
    case 5:
      return validateStep5(data);
    default:
      return [];
  }
};
