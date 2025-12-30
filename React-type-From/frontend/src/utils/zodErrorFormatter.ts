import { validateStudentForm } from '../types/studentValidation';
import type { IStudentForm } from '../types/Student';


export const formatZodErrors = (data: IStudentForm) => {
  const result = validateStudentForm(data);
  
  if (!result.success && result.errors) {
    return result.errors;
  }
  
  return null;
};


export default { formatZodErrors };
