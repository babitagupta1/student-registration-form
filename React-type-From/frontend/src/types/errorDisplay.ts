import { z } from 'zod';
import type { IStudentForm } from './Student';
import { StudentValidationSchema } from './studentValidation';

/**
 * Display zod validation errors in readable format
 * Logs to console and returns formatted errors
 */
export const showValidationErrors = (data: IStudentForm) => {
  try {
    StudentValidationSchema.parse(data);
    console.log('✅ Validation passed - No errors');
    return null;
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedErrors: Record<string, string[]> = {};

      console.group('❌ Validation Errors Found:');
      console.log(`Total errors: ${error.issues.length}`);
      console.log('-----------------------------------');

      // Process and display each error
      error.issues.forEach((err: z.ZodIssue, index: number) => {
        const fieldPath = err.path.join('.');
        const message = err.message;

        // Format for UI
        if (!formattedErrors[fieldPath]) {
          formattedErrors[fieldPath] = [];
        }
        formattedErrors[fieldPath].push(message);

        // Log to console
        console.log(`${index + 1}. Field: ${fieldPath}`);
        console.log(`   Error: ${message}`);
        console.log(`   Code: ${err.code}`);
        console.log('');
      });

      console.log('-----------------------------------');
      console.log('Formatted for UI:');
      console.table(formattedErrors);
      console.groupEnd();

      return formattedErrors;
    }
    return null;
  }
};

/**
 * Log individual error details
 * Usage: logErrorDetails(error.errors[0])
 */
export const logErrorDetails = (err: z.ZodIssue) => {
  console.group('Error Details:');
  console.log('Field Path:', err.path.join('.'));
  console.log('Message:', err.message);
  console.log('Code:', err.code);
  console.log('Full Error:', err);
  console.groupEnd();
};

/**
 * Display errors in a table format
 * Usage: displayErrorsTable(validationErrors)
 */
export const displayErrorsTable = (errors: Record<string, string[]> | null) => {
  if (!errors || Object.keys(errors).length === 0) {
    console.log('✅ No validation errors');
    return;
  }

  console.group('📋 Validation Errors Table');
  
  const tableData = Object.entries(errors).map(([field, messages]) => ({
    Field: field,
    'Error Count': messages.length,
    'Messages': messages.join(', ')
  }));

  console.table(tableData);
  console.groupEnd();
};

/**
 * Pretty print error object
 * Usage: prettyPrintErrors(errors)
 */
export const prettyPrintErrors = (errors: Record<string, string[]> | null) => {
  if (!errors) {
    console.log('✅ No errors');
    return;
  }

  console.log('%c❌ VALIDATION ERRORS', 'color: #d32f2f; font-size: 16px; font-weight: bold');
  
  Object.entries(errors).forEach(([field, messages], index) => {
    console.log(`\n${index + 1}. ${field}`);
    messages.forEach((msg, msgIndex) => {
      console.log(`   ${msgIndex + 1}. ${msg}`);
    });
  });
};

/**
 * Example output in console:
 * 
 * showValidationErrors(formData)
 * 
 * Output:
 * ❌ Validation Errors Found:
 * Total errors: 3
 * -----------------------------------
 * 1. Field: FirstName
 *    Error: First name is required
 *    Code: too_small
 * 
 * 2. Field: PersonalDetails.CitizenshipNumber
 *    Error: Citizenship number is required
 *    Code: too_small
 * 
 * 3. Field: Enrollment.Program
 *    Error: Program is required
 *    Code: too_small
 * -----------------------------------
 */
