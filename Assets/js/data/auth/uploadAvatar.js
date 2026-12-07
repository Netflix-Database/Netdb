import { auth, token } from '../../auth.js';

export async function uploadAvatar(file) {

  const formData = new FormData();
  formData.append('avatar', file);

  const req = await fetch(`${LoginManager.apiUrl}/avatar`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${await token()}`,
    },
    body: formData,
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
