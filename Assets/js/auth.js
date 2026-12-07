/*
 * Sign-in in the browser (public client, PKCE, tokens in localStorage) for the profile site, which has no server.
 * LoginManager is the global from the login page's LoginManager.portable.js. The login page sends the browser back
 * to the home page (/), which then loads the page the sign-in started on.
 */

/** The account API (netdb.user): its identifier URI. */
export const ACCOUNT_API = 'https://login.netdb.at';

export const auth = LoginManager.createSpaLogin({
  clientId: document.querySelector('meta[name="auth-client-id"]').content,
  apis: [ACCOUNT_API],
  scope: 'netdb.user:*',
  callbackPath: '/',
  afterSignIn: 'navigate',
});

/** An access token for the account API, refreshed as needed. */
export const token = () => auth.token(ACCOUNT_API);

let started;

/**
 * Starts once per page: resolves true when signed in. `required` pages go to the login page otherwise (and resolve
 * false while on the way).
 */
export function ready(required = true) {
  started ??= auth.start({ required }).then((ok) => ok && auth.signedIn);
  return started;
}

/** The signed-in user's avatar. */
export const avatarUrl = () => LoginManager.getAvatarURL(auth.claims()?.sub);
