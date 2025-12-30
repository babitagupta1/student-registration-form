// src/components/forms/types.ts
import type { IStudentProfile } from "../../types/Student";
import type { StepValidationError } from "../../utils/stepValidation";

export interface FormProps {
  formData: IStudentProfile;
  updateFormData: (newData: Partial<IStudentProfile>) => void;
  onNext: () => void;
  onBack: () => void;
  fieldErrors?: StepValidationError[];
}