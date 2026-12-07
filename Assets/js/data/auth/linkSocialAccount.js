import { auth, token } from '../../auth.js';

export async function linkSocialAccount(provider, code) {
  const req = await fetch(`${LoginManager.apiUrl}/link/${provider}?code=${code}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
