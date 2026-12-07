import { auth, token } from '../../../auth.js';

export async function setPublicClientFlows(appId, allow) {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth/${encodeURIComponent(appId)}/publicClientFlows`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ allow }),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
