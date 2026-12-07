import { auth, token } from '../../../auth.js';

export async function deleteClient(appId) {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth/${encodeURIComponent(appId)}`, {
    method: 'DELETE',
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
