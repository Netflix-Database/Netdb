import { auth, token } from '../../auth.js';

export async function deleteAccount(password, mfaToken) {
  const req = await fetch(`${LoginManager.apiUrl}/user`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      Password: password,
      TwoFaToken: mfaToken,
    }),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
