import { auth, token } from '../../../auth.js';

/** The account's own apps (app registrations without an org): redirect URIs per platform and secrets. */
export async function getClients() {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth`, {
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
