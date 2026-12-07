import { auth, token } from '../../../auth.js';

export async function deleteClientSecret(appId, secretId) {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth/${encodeURIComponent(appId)}/secrets/${encodeURIComponent(secretId)}`, {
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
