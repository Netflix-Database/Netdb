import { auth, token } from '../../auth.js';

export async function unlinkSocialAccount(provider) {
  const req = await fetch(`${LoginManager.apiUrl}/unlink/${provider}`, {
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
