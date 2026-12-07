import { auth, token } from '../../../auth.js';

export async function deleteRedirect(appId, redirectId) {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth/${encodeURIComponent(appId)}/redirectUris/${encodeURIComponent(redirectId)}`, {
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
