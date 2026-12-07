import { auth, token } from '../../auth.js';

export async function createApiKey(label, scope) {
  const req = await fetch(`${LoginManager.apiUrl}/user/apikey`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ label, scope }),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
