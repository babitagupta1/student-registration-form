
export const formDataToObject = (formData: FormData): Record<string, any> => {
  const obj: Record<string, any> = {};
  
  for (const [key, value] of formData.entries()) {
    if (value instanceof File) {
      obj[key] = `[File: ${value.name}]`;
    } else {
      // Handle nested keys like "PersonalDetails.FirstName" or "Addresses[0].Province"
      if (key.includes('.') || key.includes('[')) {
        setNestedValue(obj, key, value);
      } else {
        obj[key] = value;
      }
    }
  }
  
  return obj;
};


const setNestedValue = (obj: Record<string, any>, path: string, value: any): void => {
  const keys = path.split(/\.|\[|\]/).filter(Boolean);
  let current = obj;
  
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!current[key]) {
      current[key] = isNaN(Number(keys[i + 1])) ? {} : [];
    }
    current = current[key];
  }
  
  current[keys[keys.length - 1]] = value;
};

/**
 * Log FormData contents to console
 */
export const logFormData = (formData: FormData, label = 'FormData'): void => {
  console.group(`📋 ${label}`);
  
  for (const [key, value] of formData.entries()) {
    if (value instanceof File) {
      console.log(`  ${key}: [File] ${value.name} (${value.size} bytes)`);
    } else {
      console.log(`  ${key}: ${value}`);
    }
  }
  
  console.groupEnd();
  
  // Also log as structured object
  console.group(`📊 ${label} (Structured)`);
  console.table(formDataToObject(formData));
  console.groupEnd();
};

/**
 * Validate FormData has required fields
 */
export const validateFormData = (formData: FormData, requiredFields: string[]): string[] => {
  const errors: string[] = [];
  const presentFields = new Set([...formData.keys()]);
  
  for (const field of requiredFields) {
    if (!presentFields.has(field)) {
      errors.push(`Missing required field: ${field}`);
    }
  }
  
  return errors;
};

/**
 * Compare FormData with expected structure
 */
export const compareFormData = (
  actual: FormData,
  expected: Record<string, any>,
  label = 'Comparison'
): void => {
  console.group(`🔍 ${label}`);
  
  const actualObj = formDataToObject(actual);
  const expectedObj = expected;
  
  console.log('Expected:');
  console.table(expectedObj);
  
  console.log('Actual:');
  console.table(actualObj);
  
  const differences = findDifferences(expectedObj, actualObj);
  if (differences.length > 0) {
    console.warn('⚠️ Differences found:');
    differences.forEach(diff => console.warn(`  - ${diff}`));
  } else {
    console.log('✅ FormData matches expected structure');
  }
  
  console.groupEnd();
};

/**
 * Find differences between two objects
 */
const findDifferences = (
  expected: Record<string, any>,
  actual: Record<string, any>,
  path = ''
): string[] => {
  const differences: string[] = [];
  
  for (const key in expected) {
    const fullPath = path ? `${path}.${key}` : key;
    
    if (!(key in actual)) {
      differences.push(`Missing: ${fullPath}`);
    } else if (typeof expected[key] === 'object' && expected[key] !== null) {
      const subDiffs = findDifferences(expected[key], actual[key] || {}, fullPath);
      differences.push(...subDiffs);
    } else if (expected[key] !== actual[key]) {
      differences.push(`Mismatch at ${fullPath}: expected "${expected[key]}", got "${actual[key]}"`);
    }
  }
  
  return differences;
};

/**
 * Export debug logs to file (for sharing with developers)
 */
export const exportDebugLogs = (
  formData: FormData,
  error: Error | null = null,
  filename = 'debug-logs.json'
): void => {
  const logs = {
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href,
    formData: formDataToObject(formData),
    error: error ? {
      message: error.message,
      stack: error.stack,
    } : null,
  };
  
  const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  console.log(`✅ Debug logs exported to ${filename}`);
};
