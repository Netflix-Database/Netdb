import { auth, token } from '../../auth.js';

export async function getUser() {
  const req = await fetch(`${LoginManager.apiUrl}/user`, {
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
