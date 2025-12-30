import React from 'react';
import type { StepValidationError } from '../utils/stepValidation';

interface InlineFieldErrorProps {
  fieldName: string;
  errors?: StepValidationError[];
  label?: string;
}


const InlineFieldError: React.FC<InlineFieldErrorProps> = ({ fieldName, errors = [] }) => {
  const fieldError = errors.find(err => err.field === fieldName);

  if (!fieldError) return null;

  // Remove any leading warning icons/emoji from messages so only the text shows
  const message = fieldError.message.replace(/^⚠️\s*/, '');

  return (
    <div
      style={{
        color: '#dc3545',
        fontSize: '12px',
        marginTop: '4px',
        paddingLeft: '4px',
        borderLeft: '2px solid #dc3545',
       
      }}
    >
       {message}
    </div>
  );
};

export default InlineFieldError;
