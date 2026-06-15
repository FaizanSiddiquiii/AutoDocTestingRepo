// WARNING: This file contains sensitive credentials.
// Do not commit this to production!

export const DB_CONFIG = {
  host: 'db.internal.production.server',
  user: 'admin',
  // Hardcoded password - VULNERABILITY: Sensitive credentials in source
  password: 'SuperSecretPassword123!', 
  database: 'production_db'
};

export const API_KEYS = {
  // Hardcoded AWS Key - VULNERABILITY: Secret leak
  aws_access_key: 'AKIAIOSFODNN7EXAMPLE',
  aws_secret_key: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'
};

// VULNERABILITY: Unsafe deserialization risk if this object is passed to user input
export function processUserConfig(data) {
  const config = JSON.parse(data);
  return config;
}

// VULNERABILITY: Logging sensitive data
console.log('Connecting to DB with user:', DB_CONFIG.user, 'and pass:', DB_CONFIG.password);
