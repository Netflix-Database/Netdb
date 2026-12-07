import { auth, token } from '../../auth.js';

export async function changePassword(oldPw, email, pw, mfaToken) {
  const req = await fetch(`${LoginManager.apiUrl}/resetpassword`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      OldPassword: oldPw,
      Email: email,
      Password: pw,
      TwoFaToken: mfaToken,
    }),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
