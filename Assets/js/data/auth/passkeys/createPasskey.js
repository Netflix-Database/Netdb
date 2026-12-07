import { auth, token } from '../../../auth.js';

import { createCreds, isWebAuthnPossible } from '../../../util/webauthn';

export async function createPasskey() {
  if (!isWebAuthnPossible()) {
    console.warn('WebAuthn is not supported');
    return;
  }

  const optionsReq = await fetch(`${LoginManager.apiUrl}/passkey/options`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
    },
  });

  if (optionsReq.status === 401) {
    await auth.signIn();
    return;
  }

  const options = await optionsReq.json();
  const creds = await createCreds(options);

  const createReq = await fetch(`${LoginManager.apiUrl}/passkey/createCredentials`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(creds),
  });

  if (createReq.status === 401) {
    await auth.signIn();
    return;
  }
}
