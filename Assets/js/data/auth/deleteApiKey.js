import { auth, token } from '../../auth.js';

export async function deleteApiKey(clientId) {
  const req = await fetch(`${LoginManager.apiUrl}/user/apikey`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: `"${  clientId  }"`,
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
