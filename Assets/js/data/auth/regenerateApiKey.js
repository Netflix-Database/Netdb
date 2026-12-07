import { auth, token } from '../../auth.js';

export async function regenerateApiKey(clientId) {
  const req = await fetch(`${LoginManager.apiUrl}/user/apikey`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(clientId),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
