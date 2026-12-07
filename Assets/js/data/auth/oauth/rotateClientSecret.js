import { auth, token } from '../../../auth.js';

/** Creates another client secret (shown once); existing ones keep working until deleted. */
export async function rotateClientSecret(appId, label) {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth/${encodeURIComponent(appId)}/secrets`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ label: label || 'Secret', expiresInDays: 365 }),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
