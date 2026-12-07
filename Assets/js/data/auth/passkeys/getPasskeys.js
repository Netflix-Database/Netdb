import { auth, token } from '../../../auth.js';

export async function getPasskeys() {
  const req = await fetch(`${LoginManager.apiUrl}/passkey`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
