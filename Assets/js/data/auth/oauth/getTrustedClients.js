import { auth, token } from '../../../auth.js';

export async function getTrustedClients() {
  const req = await fetch(`${LoginManager.apiUrl}/oauth/trust`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${await token()}`,
    },
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
