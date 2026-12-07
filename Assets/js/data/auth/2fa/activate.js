import { auth, token } from '../../../auth.js';

export async function activate(mfaType) {
  const req = await fetch(`${LoginManager.apiUrl}/2fa/activate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: mfaType,
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
