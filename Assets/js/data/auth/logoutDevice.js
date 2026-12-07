import { auth, token } from '../../auth.js';

export async function logoutDevice(id) {
  const req = await fetch(`${LoginManager.apiUrl}/user/device/${id}/logout`, {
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
