import { auth, token } from '../../../auth.js';

/** PNG or JPEG, at most 100 KB. */
export async function uploadClientLogo(appId, file) {
  const form = new FormData();
  form.append('file', file);

  const req = await fetch(`${LoginManager.apiUrl}/user/oauth/${encodeURIComponent(appId)}/logo`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
    },
    body: form,
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
