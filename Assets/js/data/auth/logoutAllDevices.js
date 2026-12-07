import { auth, token } from '../../auth.js';

export async function logoutAllDevices() {
  const req = await fetch(`${LoginManager.apiUrl}/revoke/all`, {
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
