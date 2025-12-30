// src/components/RequiredFieldsHelper.tsx
import React, { useState } from 'react';
import { getRequiredFieldsByStep, REQUIRED_FIELDS } from '../utils/validationHelpers';

interface RequiredFieldsHelperProps {
  step?: number;
  showAll?: boolean;
}

const RequiredFieldsHelper: React.FC<RequiredFieldsHelperProps> = ({ step, showAll = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const fieldsToShow = showAll ? REQUIRED_FIELDS : (step ? getRequiredFieldsByStep(step) : []);

  if (fieldsToShow.length === 0) return null;

  return (
    <div className="mb-4 p-4 bg-blue-50 border border-blue-300 rounded-lg">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between text-blue-800 font-semibold hover:text-blue-900"
      >
        <span>
          ℹ️ Required Fields 
          {showAll ? ` (${fieldsToShow.length} total)` : ` for this step (${fieldsToShow.length})`}
        </span>
        <span>{isExpanded ? '▼' : '▶'}</span>
      </button>

      {isExpanded && (
        <div className="mt-3 space-y-2">
          {fieldsToShow.map((field) => (
            <div key={field.fieldName} className="text-sm bg-white p-2 rounded border border-blue-200">
              <div className="font-semibold text-blue-900">{field.displayName}</div>
              <div className="text-gray-600 text-xs">{field.fieldName}</div>
              {field.description && (
                <div className="text-gray-500 text-xs italic">Example: {field.description}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RequiredFieldsHelper;
