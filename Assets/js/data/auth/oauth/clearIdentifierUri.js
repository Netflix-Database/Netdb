import { auth, token } from '../../../auth.js';

/** Goes back to api://<appId> as the audience of the app's own tokens. */
export async function clearIdentifierUri(appId) {
  const req = await fetch(`${LoginManager.apiUrl}/user/oauth/${encodeURIComponent(appId)}/identifierUri`, {
    method: 'DELETE',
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
