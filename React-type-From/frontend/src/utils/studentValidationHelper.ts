import { StudentValidationSchema } from '../types/studentValidation';
import type { IStudentForm } from '../types/Student';


export const validateStudentData = (data: IStudentForm): Record<string, string[]> | null => {
  try {
    StudentValidationSchema.parse(data);
    return null; // No errors
  } catch (error: any) {
    if (error.errors) {
      const formattedErrors: Record<string, string[]> = {};
      
      // Format zod errors same as backend errors
      error.errors.forEach((err: any) => {
        const fieldPath = err.path.join('.');
        
        if (!formattedErrors[fieldPath]) {
          formattedErrors[fieldPath] = [];
        }
        
        formattedErrors[fieldPath].push(err.message);
      });
      
      return formattedErrors;
    }
    return null;
  }
};

/**
 * Get error for a specific field
 * Usage: const error = getStudentFieldError('FirstName', errors);
 */
export const getStudentFieldError = (fieldName: string, errors: Record<string, string[]> | null): string | null => {
  if (!errors) return null;
  return errors[fieldName]?.[0] || null;
};

/**
 * Check if field has validation error
 * Usage: if (hasStudentFieldError('FirstName', errors)) { ... }
 */
export const hasStudentFieldError = (fieldName: string, errors: Record<string, string[]> | null): boolean => {
  if (!errors) return false;
  return fieldName in errors && errors[fieldName].length > 0;
};


export const getStudentFieldErrors = (fieldName: string, errors: Record<string, string[]> | null): string[] => {
  if (!errors || !errors[fieldName]) return [];
  return errors[fieldName];
};

/**
 * Example usage in form:
 * 
 * const errors = validateStudentData(formData);
 * 
 * // Check single field
 * const firstNameError = getStudentFieldError('FirstName', errors);
 * 
 * // Check if field has error
 * if (hasStudentFieldError('FirstName', errors)) {
 *   // Show error styling
 * }
 * 
 * // Display in form
 * <input
 *   type="text"
 *   value={formData.FirstName}
 *   onChange={...}
 *   style={{
 *     borderColor: hasStudentFieldError('FirstName', errors) ? 'red' : 'gray'
 *   }}
 * />
 * {getStudentFieldError('FirstName', errors) && (
 *   <span style={{ color: 'red' }}>
 *     {getStudentFieldError('FirstName', errors)}
 *   </span>
 * )}
 */
