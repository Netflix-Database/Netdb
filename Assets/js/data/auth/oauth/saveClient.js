import { auth, token } from '../../../auth.js';

export async function saveClient(appId, displayName, homePageUrl) {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth/${encodeURIComponent(appId)}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ displayName, homePageUrl: homePageUrl || null }),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
