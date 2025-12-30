import React from 'react';

// Remove leading warning emoji from any validation message
const cleanMessage = (msg: string) => msg.replace(/^⚠️\s*/, '');

interface FieldErrorProps {
  fieldName: string;
  errors: Record<string, string[]> | null;
  label?: string;
}


const FieldError: React.FC<FieldErrorProps> = ({ fieldName, errors }) => {
  if (!errors || !errors[fieldName]) {
    return null;
  }

  const errorMessages = errors[fieldName];

  return (
    <div style={{
      marginTop: '4px',
      paddingLeft: '4px',
      borderLeft: '3px solid #d32f2f',
      backgroundColor: '#ffebee'
    }}>
      {errorMessages.map((msg, idx) => (
        <div
          key={idx}
          style={{
            fontSize: '13px',
            color: '#d32f2f',
            marginBottom: idx < errorMessages.length - 1 ? '4px' : '0'
          }}
        >
          {cleanMessage(msg)}
        </div>
      ))}
    </div>
  );
};

interface FieldInputProps {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  errors: Record<string, string[]> | null;
  placeholder?: string;
  type?: string;
  required?: boolean;
}


export const ValidatedInput: React.FC<FieldInputProps> = ({
  name,
  label,
  value,
  onChange,
  errors,
  placeholder,
  type = 'text',
  required = false
}) => {
  const hasError = errors && errors[name] && errors[name].length > 0;

  return (
    <div style={{ marginBottom: '16px' }}>
      <label style={{
        display: 'block',
        marginBottom: '6px',
        fontWeight: 'bold',
        color: hasError ? '#d32f2f' : '#333'
      }}>
        {label}
        {required && <span style={{ color: '#d32f2f', marginLeft: '4px' }}>*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '8px 12px',
          border: hasError ? '2px solid #d32f2f' : '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '14px',
          boxSizing: 'border-box',
          backgroundColor: hasError ? '#ffebee' : 'white'
        }}
      />
      <FieldError fieldName={name} errors={errors} />
    </div>
  );
};

interface ValidationSummaryProps {
  errors: Record<string, string[]> | null;
  title?: string;
}


export const ValidationSummary: React.FC<ValidationSummaryProps> = ({
  errors,
  title = 'Validation Errors'
}) => {
  if (!errors || Object.keys(errors).length === 0) {
    return null;
  }

  const errorCount = Object.keys(errors).length;

  return (
    <div style={{
      backgroundColor: '#fee',
      border: '2px solid #d32f2f',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '20px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px'
      }}>
        <div style={{ fontSize: '24px' }}></div>
        
        <div style={{ flex: 1 }}>
          <h3 style={{
            margin: '0 0 12px 0',
            color: '#b71c1c',
            fontSize: '16px',
            fontWeight: 'bold'
          }}>
            {title} ({errorCount})
          </h3>

          <div style={{ fontSize: '14px' }}>
            {Object.entries(errors).map(([field, messages]) => (
              <div
                key={field}
                style={{
                  marginBottom: '10px',
                  paddingBottom: '10px',
                  borderBottom: '1px solid #ef9a9a'
                }}
              >
                <strong style={{ color: '#c62828' }}>
                  {formatFieldName(field)}
                </strong>
                <ul style={{
                  margin: '4px 0 0 0',
                  paddingLeft: '20px',
                  listStyle: 'disc'
                }}>
                  {messages.map((msg, idx) => (
                    <li
                      key={idx}
                      style={{
                        color: '#d32f2f',
                        marginBottom: '2px',
                        fontSize: '13px'
                      }}
                    >
                      {cleanMessage(msg)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


const formatFieldName = (field: string): string => {
  return field
    .split('.')
    .pop()
    ?.replace(/([A-Z])/g, ' $1')
    .trim() || field;
};

export default {
  FieldError,
  ValidatedInput,
  ValidationSummary
};
