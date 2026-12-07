import { auth, token } from '../../../auth.js';

export async function deactivate(password, mfaToken) {
  const req = await fetch(`${LoginManager.apiUrl}/2fa/deactivate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      Password: password,
      MFAToken: mfaToken,
    }),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
