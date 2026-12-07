import { auth, token } from '../../../auth.js';

export async function deletePasskey(id) {
  const req = await fetch(`${LoginManager.apiUrl}/passkey`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: `"${id}"`,
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
