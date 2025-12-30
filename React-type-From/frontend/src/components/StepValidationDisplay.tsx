import React from 'react';
import type { StepValidationError } from '../utils/stepValidation';

interface StepValidationDisplayProps {
  errors: StepValidationError[];
}

const StepValidationDisplay: React.FC<StepValidationDisplayProps> = ({ errors }) => {
  if (!errors || errors.length === 0) return null;

  const clean = (msg: string) => msg.replace(/^⚠️\s*/, '');

  return (
    <div
      style={{
        backgroundColor: '#f8d7da',
        border: '1px solid #f5c6cb',
        color: '#721c24',
        padding: '15px',
        borderRadius: '4px',
        marginBottom: '20px',
      }}
    >
      <strong> Please fix the following errors before proceeding:</strong>
      <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
        {errors.map((error, index) => (
          <li key={index} style={{ marginBottom: '5px' }}>
            {clean(error.message)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StepValidationDisplay;
