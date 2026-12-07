import { auth, token } from '../../auth.js';

export async function getConnectedAccounts() {
  const req = await fetch(`${LoginManager.apiUrl}/user/connectedAccounts`, {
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
