// --- ENUMS & TYPES ---
export type AddressType = 'Permanent' | 'Temporary';
export type GuardianType = 'Father' | 'Mother' | 'Guardian' | 'Other';
export type AcademicStatus = 'Active' | 'On Hold' | 'Completed';
export type DisabilityStatus = 'None' | 'Physical' | 'Visual' | 'Hearing' | 'Other';
export type Gender = 'Male' | 'Female' | 'Other';
export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type MaritalStatus = 'Single' | 'Married' | 'Divorced' | 'Widowed';
export type Religion = 'Hinduism' | 'Buddhism' | 'Christianity' | 'Islam' | 'Other';
export type TransportationMethod = 'Walk' | 'Bicycle' | 'Bus' | 'Private Vehicle';

// --- CHILD ENTITIES ---
export interface IAcademicHistory {
  Qualification: string;
  BoardUniversity: string;
  InstitutionName: string;
  PassedYear: string;
  DivisionGPA: string;
  MarksheetPath?: string;
}

export interface IAchievement {
  Title: string;
  Organization: string;
  Year: number;
}

export interface IAddress {
  Type: AddressType;
  Province: string;
  District: string;
  Municipality: string;
  Ward: string;
  Street: string;
  HouseNumber: string;
}

export interface ICitizenshipInfo {
  Nationality: string;
  CitizenshipNumber: string;
  CitizenshipIssueDate: string; 
  CitizenshipIssueDistrict: string;
}

export interface IContactInfo {
  PrimaryMobile: string;
  SecondaryMobile?: string;
  Email: string;
  AlternateEmail?: string;
}

export interface IDisability {
  Status: DisabilityStatus;
  Percentage?: number;
}

export interface IDocument {
  Type: string;
  File?: File;  // For upload
  FilePath?: string;  // For display after save
}

export interface IEmergencyContact {
  ContactName: string;
  Relation: string;
  ContactNumber: string;
}

export interface IEnrollment {
  Faculty: string;
  Program: string;
  CourseLevel: string;
  AcademicYear: string;
  Semester: string;
  Section: string;
  RollNumber: string;
  RegistrationNumber: string;
  EnrollDate: string;
  AcademicStatus: AcademicStatus;
}

export interface IEthnicityInfo {
  Name: string;
}

export interface IExtracurricular {
  Activity: string;
}

export interface IScholarship {
  Type: string;
  ProviderName: string;
  Amount: number;
  AccountHolder: string;
  BankName: string;
  AccountNumber: string;
  Branch: string;
}

export interface IFinancial {
  FeeCategory: string;
  Scholarship?: IScholarship;
  Photo?: string;
}

export interface IGuardian {
  GuardianName: string;
  GuardianMobile: string;
  GuardianRelation: string;
  GuardianType: GuardianType;
  Occupation?: string;
}

export interface IPersonalDetails {
  DateOfBirth: string;
  PlaceOfBirth: string;
  BloodGroup: BloodGroup | string;
  MaritalStatus: MaritalStatus | string;
  Religion: Religion | string;
  CitizenshipInfo: ICitizenshipInfo;
}

export interface ITransportation {
  Method: TransportationMethod | string;
}

// --- MAIN STUDENT PROFILE INTERFACE ---
export interface IStudentProfile {
  Id?: number;  // <-- 
  FirstName: string;
  MiddleName: string;
  LastName: string;
  Email: string;
  Gender: Gender;

  PersonalDetails: IPersonalDetails;
  ContactInfo: IContactInfo;
  Addresses: IAddress[];
  Guardians: IGuardian[];
  EmergencyContact: IEmergencyContact;
  Enrollment: IEnrollment;
  Documents: IDocument[];
  Photo?: File | string;  // File for upload, string for display
  Financial?: IFinancial; 
  Disability: IDisability; 
  EthnicityInfo: IEthnicityInfo; 
  Transportation: ITransportation; 
  Extracurriculars: IExtracurricular[];
  Achievements: IAchievement[];
  AcademicHistories: IAcademicHistory[];
}

// Form type (for add only)
export type IStudentForm = IStudentProfile;
