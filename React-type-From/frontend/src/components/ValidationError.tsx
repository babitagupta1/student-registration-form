import React from 'react';

interface ValidationErrorProps {
  errors: Record<string, string[]> | null;
  title?: string;
}

const ValidationError: React.FC<ValidationErrorProps> = ({ errors, title = 'Validation Errors' }) => {
  if (!errors || Object.keys(errors).length === 0) {
    return null;
  }

  const clean = (msg: string) => msg.replace(/^⚠️\s*/, '');

  const errorCount = Object.keys(errors).length;

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      maxWidth: '450px',
      backgroundColor: '#fee',
      border: '2px solid #d32f2f',
      borderRadius: '8px',
      padding: '16px',
      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
      zIndex: 50,
      maxHeight: '80vh',
      overflowY: 'auto'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px'
      }}>
        <div style={{
          fontSize: '24px',
          flexShrink: 0
        }}></div>
        
        <div style={{ flex: 1 }}>
          <h4 style={{
            fontWeight: 'bold',
            color: '#b71c1c',
            margin: '0 0 12px 0',
            fontSize: '16px'
          }}>
            {title} ({errorCount})
          </h4>
          
          {/* Error List */}
          <div style={{ fontSize: '14px' }}>
            {Object.entries(errors).map(([field, messages]) => (
              <div key={field} style={{
                marginBottom: '10px',
                padding: '8px',
                backgroundColor: '#ffebee',
                borderRadius: '4px',
                borderLeft: '3px solid #d32f2f'
              }}>
                <div style={{
                  fontWeight: 'bold',
                  color: '#c62828',
                  marginBottom: '4px'
                }}>
                  {formatFieldName(field)}
                </div>
                <ul style={{
                  margin: '0',
                  paddingLeft: '20px',
                  listStyle: 'disc'
                }}>
                  {messages.map((msg, idx) => (
                    <li key={idx} style={{ color: '#d32f2f', marginBottom: '3px' }}>
                      {clean(msg)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Helpful hint */}
      <div style={{
        marginTop: '12px',
        paddingTop: '12px',
        borderTop: '1px solid #ef9a9a',
        fontSize: '12px',
        color: '#b71c1c',
        fontStyle: 'italic'
      }}>
         Please fill all required fields marked with * in the form
      </div>
    </div>
  );
};

/**
 * Format field names from API response (e.g., "PersonalDetails.CitizenshipInfo.CitizenshipNumber" -> "Citizenship Number")
 */
const formatFieldName = (field: string): string => {
  return field
    .split('.')
    .pop()
    ?.replace(/([A-Z])/g, ' $1')
    .trim() || field;
};

export default ValidationError;
