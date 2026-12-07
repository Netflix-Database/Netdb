import { auth, token } from '../../auth.js';

export async function saveUser(firstname, lastname, country, preferredLang, username) {
  const req = await fetch(`${LoginManager.apiUrl}/user`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${  (await token())}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      firstname: firstname,
      lastname: lastname,
      country: country,
      preferredLang: preferredLang,
      username: username,
    }),
  });

  if (req.status === 401) {
    await auth.signIn();
    return;
  }

  return req;
}
