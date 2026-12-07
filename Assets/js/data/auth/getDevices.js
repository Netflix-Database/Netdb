import { auth, token } from '../../auth.js';

export async function getDevices() {
  const req = await fetch(`${LoginManager.apiUrl}/user/device`, {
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
