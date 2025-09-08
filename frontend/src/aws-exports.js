// src/aws-exports.js
// Wraps your amplify_outputs.json for proper import in React

import amplifyOutputs from './amplify_outputs.json';

/**
 * Transform the outputs from Amplify Sandbox into a shape Amplify can use.
 * If your project only uses Auth, we can extract that specifically.
 */
const awsExports = {
  Auth: {
    // Replace these with the actual values from your amplify_outputs.json if they differ
    region: amplifyOutputs.auth?.region || 'us-east-1',
    userPoolId: amplifyOutputs.auth?.userPoolId,
    userPoolWebClientId: amplifyOutputs.auth?.userPoolClientId,
    authenticationFlowType: 'USER_PASSWORD_AUTH',
  },
  // Add other categories (API, Storage, etc.) here if needed
};

export default awsExports;
