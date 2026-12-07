import { auth, token } from '../../../auth.js';

/** platform: 'web' (server, client secret), 'spa' (browser, PKCE) or 'native' (http://localhost, PKCE). */
export async function addRedirect(appId, url, platform) {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth/${encodeURIComponent(appId)}/redirectUris`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url, platform }),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
