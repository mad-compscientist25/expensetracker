import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource'; // include the subfolder

export const backend = defineBackend({
  auth,
});
