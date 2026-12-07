import { auth, token } from '../../../auth.js';

/** Registers an app; the response has its ID and first client secret (shown once). */
export async function createClient(displayName, homePageUrl) {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth`, {
    method: 'POST',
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
