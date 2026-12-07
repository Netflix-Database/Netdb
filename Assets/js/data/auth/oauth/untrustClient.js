import { auth, token } from '../../../auth.js';

export async function untrustClient(clientId) {
  const req = await fetch(`${LoginManager.apiUrl}/oauth/untrust`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: `"${clientId}"`,
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
