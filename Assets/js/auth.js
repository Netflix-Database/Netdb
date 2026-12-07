export const ACCOUNT_API = document.querySelector('meta[name="auth-account-api"]').content;

export const auth = LoginManager.createSpaLogin({
  clientId: document.querySelector('meta[name="auth-client-id"]').content,
  apis: [ACCOUNT_API],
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
