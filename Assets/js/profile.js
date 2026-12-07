import i18next from 'i18next';
import { auth, avatarUrl, ready } from './auth';
import { initSearchbar } from './autocomplete';
import { activate as activateMfaReq } from './data/auth/2fa/activate';
import { deactivate as deactivateMfaReq } from './data/auth/2fa/deactivate';
import { verify as verifyMfaReq } from './data/auth/2fa/verify';
import { changePassword as changePasswordReq } from './data/auth/changePassword';
import { createApiKey as createApiKeyReq } from './data/auth/createApiKey';
import { deleteAccount as deleteAccountReq } from './data/auth/deleteAccount';
import { deleteApiKey as deleteApiKeyReq } from './data/auth/deleteApiKey';
import { getApiKeys } from './data/auth/getApiKeys';
import { getConnectedAccounts } from './data/auth/getConnectedAccounts';
import { getScopes } from './data/auth/getScopes';
import { getUser } from './data/auth/getUser';
import { linkSocialAccount } from './data/auth/linkSocialAccount';
import { addRedirect } from './data/auth/oauth/addRedirect';
import { clearIdentifierUri } from './data/auth/oauth/clearIdentifierUri';
import { createClient } from './data/auth/oauth/createClient';
import { deleteClient } from './data/auth/oauth/deleteClient';
import { deleteClientSecret } from './data/auth/oauth/deleteClientSecret';
import { deleteRedirect } from './data/auth/oauth/deleteRedirect';
import { getClients } from './data/auth/oauth/getClients';
import { getTrustedClients } from './data/auth/oauth/getTrustedClients';
import { rotateClientSecret } from './data/auth/oauth/rotateClientSecret';
import { saveClient as saveClientReq } from './data/auth/oauth/saveClient';
import { setPublicClientFlows } from './data/auth/oauth/setPublicClientFlows';
import { uploadClientLogo } from './data/auth/oauth/uploadClientLogo';
import { untrustClient } from './data/auth/oauth/untrustClient';
import { createPasskey as createPasskeyReq } from './data/auth/passkeys/createPasskey';
import { deletePasskey as deletePasskeyReq } from './data/auth/passkeys/deletePasskey';
import { getPasskeys } from './data/auth/passkeys/getPasskeys';
import { regenerateApiKey as regenerateApiKeyReq } from './data/auth/regenerateApiKey';
import { saveUser } from './data/auth/saveUser';
import { unlinkSocialAccount as unlinkSocialAccountReq } from './data/auth/unlinkSocialAccount';
import { uploadAvatar as uploadAvatarReq } from './data/auth/uploadAvatar';
import { getCountries } from './data/countries';
import { languages } from './data/languages';
import { createDialog, initDialog } from './dialog';
import './settings/device';
import { applyLocalization, initLocalization } from './util/localization';
import { validateMfaToken, validatePw } from './util/validation';

let currentUser;
let avatarObjectUrl = null;

initLocalization();
initDialog();

// Mobile menu toggle functionality
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileOverlay = document.getElementById('mobileOverlay');
const sidebar = document.querySelector('.sidebar');

function toggleMobileMenu() {
  sidebar.classList.toggle('active');
  mobileOverlay.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

function closeMobileMenu() {
  sidebar.classList.remove('active');
  mobileOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', toggleMobileMenu);
}

if (mobileOverlay) {
  mobileOverlay.addEventListener('click', closeMobileMenu);
}

// Close menu when clicking on a sidebar link
const sidebarLinks = document.querySelectorAll('.sidebar a');
sidebarLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      closeMobileMenu();
    }
  });
});

document.getElementById('pi_save').addEventListener('click', savePersonalInformation);
document.getElementById('avatarSelectBtn').addEventListener('click', () => document.getElementById('avatarInput').click());
document.getElementById('avatarInput').addEventListener('change', () => {
  const file = document.getElementById('avatarInput').files[0];
  if (file) {
    if (avatarObjectUrl) {
      URL.revokeObjectURL(avatarObjectUrl);
    }
    avatarObjectUrl = URL.createObjectURL(file);
    document.getElementById('avatarPreview').src = avatarObjectUrl;
    document.getElementById('avatarUploadBtn').disabled = false;
  }
});
document.getElementById('avatarUploadBtn').addEventListener('click', uploadAvatar);
document.getElementById('cp_save').addEventListener('click', changePassword);
document.getElementById('createApiKey').addEventListener('click', createApiKey);
document.querySelectorAll('.copy-button').forEach((btn) => btn.addEventListener('click', copyToClipboard));
document.getElementById('ca_spotify_link').addEventListener('click', () => linkAccounts('spotify'));
document.getElementById('ca_twitch_link').addEventListener('click', () => linkAccounts('twitch'));
document.getElementById('ca_discord_link').addEventListener('click', () => linkAccounts('discord'));
document.getElementById('ca_google_link').addEventListener('click', () => linkAccounts('google'));
document.getElementById('ca_github_link').addEventListener('click', () => linkAccounts('github'));
document.getElementById('ca_microsoft_link').addEventListener('click', () => linkAccounts('microsoft'));
document.getElementById('logout').addEventListener('click', async () => {
  await auth.signOut('/');
});
document.getElementById('deleteAccount').addEventListener('click', async (e) => await doubleClickButton(e, deleteAccount));
document.getElementById('createSsoCredentials').addEventListener('click', async () => await createSsoCredentials());

(import.meta.env.MODE === 'development' ? Promise.resolve(false) : ready()).then(async (e) => {
  // Not signed in: ready() is on its way to the login page.
  if (!e && import.meta.env.MODE !== 'development') return;

  const urlParams = new URLSearchParams(window.location.search);

  if (urlParams.has('code')) {
    const code = urlParams.get('code');

    linkAccount(code);
  }

  if (import.meta.env.MODE === 'development') {
    const user = {
      username: 'TestUser',
      firstname: 'Test',
      lastname: 'User',
      email: 'amogus@example.com',
      country: 'at',
      preferredLang: 'de-AT',
      connectedAccounts: [],
      '2fa': false,
      '2faType': 'App',
      apiKeys: [
        {
          label: 'Test API Key',
          clientId: '1234567890',
          scope: 'netdb.hub:16',
        },
      ],
      trustedSsoClients: [
        {
          id: '1234567890',
          name: 'TestClient',
          logo: 'https://via.placeholder.com/150',
        },
      ],
      passkeys: [
        {
          id: 'test',
          lastLogin: new Date().getTime(),
          name: 'iCloud-Schlüsselbund',
          createdAt: new Date().getTime(),
        },
      ],
      ssoClients: [
        {
          id: '1234567890',
          name: 'TestClient',
          logo: 'https://via.placeholder.com/150',
          url: 'https://example.com',
          secret: '1234567890',
          audiences: [],
          redirects: [
            {
              id: '1234567890',
              url: 'https://example.com',
            },
          ],
        },
      ],
    };

    currentUser = user;
  } else {
    const userReq = await getUser();
    const userResponse = await userReq.json();

    if (userResponse.statusCode !== 200) {
      console.error(userResponse);
      return;
    }

    const connectedAccountsReq = await getConnectedAccounts();
    const connectedAccountsResponse = await connectedAccountsReq.json();

    if (connectedAccountsResponse.statusCode !== 200) {
      console.error(connectedAccountsResponse);
      return;
    }

    const apiKeyReq = await getApiKeys();
    const apiKeyResponse = await apiKeyReq.json();

    if (apiKeyResponse.statusCode !== 200) {
      console.error(apiKeyResponse);
      return;
    }

    const SSOreq = await getClients();

    if (!SSOreq.ok) {
      console.error(SSOreq);
      return;
    }

    const SSOResponse = await SSOreq.json();

    const trustedClientsReq = await getTrustedClients();
    const trustedClientsResponse = await trustedClientsReq.json();

    if (trustedClientsResponse.statusCode !== 200) {
      console.error(SSOreq);
      return;
    }

    const passkeysReq = await getPasskeys();
    const passkeysResponse = await passkeysReq.json();

    if (passkeysResponse.statusCode !== 200) {
      console.error(passkeysResponse);
      return;
    }

    const user = {
      ...userResponse.data,
      connectedAccounts: connectedAccountsResponse.data,
      apiKeys: apiKeyResponse.data,
      trustedSsoClients: trustedClientsResponse.data,
      ssoClients: SSOResponse,
      passkeys: passkeysResponse.data,
    };
    currentUser = user;
  }

  document.getElementById('username').value = currentUser.username;
  document.getElementById('firstname').value = currentUser.firstname;
  document.getElementById('lastname').value = currentUser.lastname;
  document.getElementById('pi_email').value = currentUser.email;
  document.getElementById('cp_email').value = currentUser.email;
  document.getElementById('country').dataset.key = currentUser.country;
  document.getElementById('preferredlang').dataset.key = currentUser.preferredLang;

  document.getElementById('avatarPreview').src = avatarUrl();

  if (currentUser.connectedAccounts.includes('discord')) document.getElementById('ca_discord').classList.add('connected');
  if (currentUser.connectedAccounts.includes('spotify')) document.getElementById('ca_spotify').classList.add('connected');
  if (currentUser.connectedAccounts.includes('twitch')) document.getElementById('ca_twitch').classList.add('connected');
  if (currentUser.connectedAccounts.includes('github')) document.getElementById('ca_github').classList.add('connected');
  if (currentUser.connectedAccounts.includes('google')) document.getElementById('ca_google').classList.add('connected');
  if (currentUser.connectedAccounts.includes('microsoft')) document.getElementById('ca_microsoft').classList.add('connected');

  Array.from(document.getElementsByClassName('connected')).forEach((element) => {
    element.addEventListener('click', disconnectAccount);
  });

  if (currentUser['2fa'] && currentUser['2faType'] === 'App') document.getElementById('cp_2fa').classList.remove('d-none');

  if (currentUser['2fa']) {
    document.getElementById('2fa_status').innerText = i18next.t('profile_enabled');
    document.getElementById('2fa_type').value = currentUser['2faType'] === 'App' ? 0 : currentUser['2faType'] === 'Mail' ? 1 : 2;
    document.getElementById('2fa_type').disabled = true;
    document.getElementById('2fa_enable').innerText = i18next.t('profile_disable');
    document.getElementById('2fa_enable').addEventListener('click', disable2fa);
  } else {
    document.getElementById('2fa_status').innerText = i18next.t('profile_disabled');
    document.getElementById('2fa_enable').innerText = i18next.t('profile_enable');
    document.getElementById('2fa_enable').addEventListener('click', enable2fa);
  }

  const countries = await getCountries();

  initSearchbar(countries, 'country_search');
  initSearchbar(languages, 'language_search');

  // Reload countries when language changes
  i18next.on('languageChanged', async () => {
    const updatedCountries = await getCountries();
    initSearchbar(updatedCountries, 'country_search');
  });

  currentUser.apiKeys.forEach((key) => {
    document.getElementById('apiKeysTable').appendChild(createApiKeyRow(key.label, key.clientId, key.scope));
  });

  if (currentUser.trustedSsoClients.length > 0) document.getElementById('thirdPartyAppsContainer').innerHTML = '';

  currentUser.trustedSsoClients.forEach((client) => {
    const row = document.createElement('div');
    row.id = `trusted_${client.id}`;
    const img = document.createElement('img');
    img.src = client.logo ?? '';
    img.alt = client.name;
    img.title = client.name;
    row.appendChild(img);
    const name = document.createElement('h1');
    name.innerText = client.name;
    row.appendChild(name);
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = i18next.t('profile_delete');
    deleteBtn.addEventListener('click', async () => await deleteTrustedSsoClient(client.id));
    row.appendChild(deleteBtn);
    document.getElementById('thirdPartyAppsContainer').appendChild(row);
  });

  if (currentUser.ssoClients.length > 0) document.getElementById('ssoClientsContainer').innerHTML = '';

  currentUser.ssoClients.forEach((app) => {
    document.getElementById('ssoClientsContainer').appendChild(createSSOClient(app));
  });

  Array.from(document.getElementsByClassName('collapsible')).forEach((element) => {
    element.addEventListener('click', function () {
      this.classList.toggle('active');

      if (this.nextElementSibling.style.maxHeight) this.nextElementSibling.style.maxHeight = null;
      else this.nextElementSibling.style.maxHeight = `${this.nextElementSibling.scrollHeight}px`;
    });
  });

  Array.from(document.getElementsByTagName('input')).forEach((element) => {
    element.addEventListener('keyup', (e) => e.target.classList.remove('invalid'));
  });

  buildPasskeys(currentUser.passkeys);
});

async function buildPasskeys(keys) {
  const container = document.getElementById('passkeysTable');
  container.innerHTML = '';

  keys.forEach((key) => {
    const item = document.createElement('div');
    item.classList.add('passkey');
    item.id = `passkey_${key.id}`;

    const itemText = document.createElement('div');

    const keyElement = document.createElement('h1');
    keyElement.innerText = key.name;
    itemText.appendChild(keyElement);

    const lastLogin = document.createElement('p');
    lastLogin.innerText = `${i18next.t('profile_lastLogin')} ${new Date(key.lastLogin).toLocaleString()}`;
    itemText.appendChild(lastLogin);

    const createdAt = document.createElement('p');
    createdAt.innerText = `${i18next.t('profile_createdAt')} ${new Date(key.createdAt).toLocaleString()}`;
    itemText.appendChild(createdAt);

    item.appendChild(itemText);

    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = i18next.t('profile_delete');
    deleteBtn.addEventListener('click', async () => await deletePasskey(key.id));
    item.appendChild(deleteBtn);

    container.appendChild(item);
  });

  if (keys.length === 0) container.innerHTML = `<p>${i18next.t('profile_noPasskeys')}</p>`;

  document.getElementById('createPasskey').onclick = async () => await createPasskey();
}

async function deletePasskey(id) {
  await deletePasskeyReq(id);

  document.getElementById(`passkey_${id}`).remove();

  const container = document.getElementById('passkeysTable');

  if (container.children.length === 0) container.innerHTML = `<p>${i18next.t('profile_noPasskeys')}</p>`;
}

async function createPasskey() {
  await createPasskeyReq();

  //TODO: add to list
}

async function linkAccount(code) {
  const urlParams = new URLSearchParams(window.location.search);
  const returnedState = urlParams.get('state');
  const expectedState = sessionStorage.getItem('oauthState');

  sessionStorage.removeItem('oauthState');

  if (!returnedState || returnedState !== expectedState) {
    createDialog('Error', 'Invalid state parameter. The request may have been tampered with.', 'error');
    window.history.replaceState({}, document.title, window.location.pathname);
    return;
  }

  const provider = localStorage.getItem('linkType');
  const req = await linkSocialAccount(provider, code);
  const res = await req.json();

  if (res.statusCode !== 200) {
    createDialog('Error', 'An error occured while linking your account!', 'error');
    return;
  }

  localStorage.removeItem('linkType');
  window.history.replaceState({}, document.title, window.location.pathname);

  createDialog('Success', 'Account successfully linked!', 'info');
}

async function deleteTrustedSsoClient(clientId) {
  const req = await untrustClient(clientId);
  const res = await req.json();

  if (res.statusCode !== 200) {
    console.error(res);
    return;
  }

  document.getElementById(`trusted_${clientId}`).remove();

  const container = document.getElementById('thirdPartyAppsContainer');

  if (container.children.length === 0) container.innerHTML = `<p>${i18next.t('profile_noThirdPartyApps')}</p>`;
}

async function createSsoCredentials() {
  document
    .getElementById('createSSODialog')
    .querySelectorAll('input')
    .forEach((element) => {
      element.value = '';
    });

  document.getElementById('createSSODialog').show();

  const canceled = await new Promise((resolve) => {
    document.getElementById('createSSODialog').addEventListener(
      'onHide',
      (e) => {
        if (e.detail.reason === 'canceled') {
          resolve(false);
          return;
        }

        resolve(true);
      },
      { once: true }
    );
  });

  if (!canceled) return;

  const name = document.getElementById('c_sso_name').value;
  const websiteUrl = document.getElementById('c_sso_url').value;
  const req = await createClient(name, websiteUrl);

  if (!req.ok) {
    createDialog('Error', (await errorOf(req)) ?? 'An error occured while creating the app!', 'error');
    return;
  }

  const res = await req.json();

  if (document.getElementById('ssoClientsContainer').children[0].tagName === 'P') document.getElementById('ssoClientsContainer').innerHTML = '';

  const app = {
    id: res.id,
    displayName: name,
    homePageUrl: websiteUrl || null,
    hasLogo: false,
    identifierUri: `api://${res.id}`,
    allowPublicClientFlows: false,
    redirectUris: [],
    secrets: res.secretInfo ? [res.secretInfo] : [],
  };
  const item = createSSOClient(app);
  document.getElementById('ssoClientsContainer').appendChild(item);
  showApiKeyCredentials(i18next.t('profile_ssoClientCreated'), res.id, res.secret);

  item.children[0].addEventListener('click', () => {
    item.classList.toggle('active');

    if (item.children[0].nextElementSibling.style.maxHeight) item.children[0].nextElementSibling.style.maxHeight = null;
    else item.children[0].nextElementSibling.style.maxHeight = `${item.children[0].nextElementSibling.scrollHeight}px`;
  });
}

/** The API's error message ({ error }), if it sent one. */
async function errorOf(req) {
  try {
    return (await req.json()).error;
  } catch {
    return undefined;
  }
}

const appLogoUrl = (appId) => `${LoginManager.apiUrl}/apps/${encodeURIComponent(appId)}/logo?v=${Date.now()}`;

/** One of the account's own apps (an app registration without an org): its ID is the client ID. */
function createSSOClient(app) {
  const template = document.importNode(document.getElementById('ssoCredentials').getElementsByTagName('template')[0].content, true);
  const item = template.querySelector('div');
  const appId = app.id;

  item.id = `sso_${appId}`;
  item.querySelector('img').src = app.hasLogo ? appLogoUrl(appId) : '';
  item.querySelector('img').alt = app.displayName;
  item.querySelector('img').title = app.displayName;
  item.querySelector('h1').innerText = app.displayName;
  item.querySelector('a').href = app.homePageUrl ?? '';
  item.querySelector('a').innerText = app.homePageUrl ?? '';

  const content = item.querySelector('.collapsible-content');
  content.querySelector('#sso_clientId').value = appId;
  content.querySelector('#sso_identifierUri').value = app.identifierUri ?? `api://${appId}`;
  content.querySelector('#sso_clearIdentifierUri').hidden = !app.identifierUri || app.identifierUri === `api://${appId}`;
  content.querySelector('#sso_clearIdentifierUri').addEventListener('click', async () => await clearSSOIdentifierUri(appId));
  content.querySelector('#sso_websiteUrl').value = app.homePageUrl ?? '';
  content.querySelector('#sso_name').value = app.displayName;
  content.querySelector('#sso_publicClientFlows').checked = app.allowPublicClientFlows;
  content.querySelector('#sso_publicClientFlows').addEventListener('change', async (e) => await setPublicClientFlows(appId, e.target.checked));
  content.querySelector('#sso_logo').addEventListener('change', async (e) => await uploadSSOLogo(appId, e.target));
  content.querySelector('#sso_rotateSecret').addEventListener('click', async () => await rotateSSOClientSecret(appId));
  content.querySelector('#sso_save').addEventListener('click', async () => await saveSSOClient(appId));
  item.querySelector('#sso_delete').addEventListener('click', async () => await deleteSSOClient(appId));
  content.querySelector('#sso_addRedirect').addEventListener('click', async () => await addSSORedirect(appId));

  applyLocalization(item);

  app.secrets.forEach((secret) => content.querySelector('#sso_secrets').appendChild(secretRow(appId, secret)));
  app.redirectUris.forEach((redirect) => content.querySelector('#sso_redirects').appendChild(redirectRow(appId, redirect)));

  return item;
}

function secretRow(appId, secret) {
  const row = document.createElement('div');
  row.id = `sso_secret_${secret.id}`;

  const text = document.createElement('input');
  text.type = 'text';
  text.value = `${secret.label} (${secret.hint}…, ${i18next.t('profile_expires')} ${new Date(secret.expiresAt).toLocaleDateString()})`;
  text.disabled = true;
  row.appendChild(text);

  const deleteBtn = document.createElement('button');
  deleteBtn.innerText = i18next.t('profile_delete');
  deleteBtn.addEventListener('click', async () => {
    if (!confirm(i18next.t('profile_deleteSecretConfirm'))) return;

    const req = await deleteClientSecret(appId, secret.id);
    if (req?.ok) row.remove();
  });
  row.appendChild(deleteBtn);

  return row;
}

function redirectRow(appId, redirect) {
  const row = document.createElement('div');
  row.id = `sso_redirect_${redirect.id}`;

  const url = document.createElement('input');
  url.type = 'text';
  url.value = `${i18next.t(`profile_platform_${redirect.platform}`)}: ${redirect.url}`;
  url.disabled = true;
  row.appendChild(url);

  const deleteBtn = document.createElement('button');
  deleteBtn.innerText = i18next.t('profile_delete');
  deleteBtn.addEventListener('click', async () => await deleteSSORedirect(appId, redirect.id));
  row.appendChild(deleteBtn);

  return row;
}

/** Adds another client secret, shown once; the existing ones keep working until deleted. */
async function rotateSSOClientSecret(appId) {
  const item = document.getElementById(`sso_${appId}`);
  const labelInput = item.querySelector('#sso_rotateSecret').previousElementSibling;
  const req = await rotateClientSecret(appId, labelInput.value.trim());

  if (!req.ok) {
    createDialog('Error', (await errorOf(req)) ?? 'An error occured while creating the client secret!', 'error');
    return;
  }

  const res = await req.json();
  labelInput.value = '';
  item.querySelector('#sso_secrets').appendChild(secretRow(appId, res));
  showApiKeyCredentials(i18next.t('profile_clientSecretRegenerated'), appId, res.secret);
}

async function deleteSSOClient(appId) {
  if (!confirm(i18next.t('profile_deleteAppConfirm'))) return;

  const req = await deleteClient(appId);

  if (!req.ok) {
    createDialog('Error', 'An error occured while deleting the app!', 'error');
    return;
  }

  document.getElementById(`sso_${appId}`).remove();
}

async function clearSSOIdentifierUri(appId) {
  const req = await clearIdentifierUri(appId);

  if (!req.ok) return;

  const item = document.getElementById(`sso_${appId}`);
  item.querySelector('#sso_identifierUri').value = `api://${appId}`;
  item.querySelector('#sso_clearIdentifierUri').hidden = true;
}

async function uploadSSOLogo(appId, input) {
  const file = input.files?.[0];
  if (!file) return;

  const req = await uploadClientLogo(appId, file);
  input.value = '';

  if (!req.ok) {
    createDialog('Error', (await errorOf(req)) ?? 'An error occured while uploading the logo!', 'error');
    return;
  }

  document.getElementById(`sso_${appId}`).querySelector('img').src = appLogoUrl(appId);
}

async function deleteSSORedirect(appId, redirectId) {
  const req = await deleteRedirect(appId, redirectId);

  if (!req.ok) {
    console.error(req);
    return;
  }

  document.getElementById(`sso_redirect_${redirectId}`).remove();
}

async function addSSORedirect(appId) {
  const item = document.getElementById(`sso_${appId}`);
  const input = item.querySelector('#sso_addRedirect').previousElementSibling;
  const platform = item.querySelector('#sso_redirectPlatform').value;

  const req = await addRedirect(appId, input.value.trim(), platform);

  if (!req.ok) {
    createDialog('Error', (await errorOf(req)) ?? 'An error occured while adding the redirect URI!', 'error');
    return;
  }

  const res = await req.json();
  input.value = '';
  item.querySelector('#sso_redirects').appendChild(redirectRow(appId, res));
}

async function saveSSOClient(appId) {
  const item = document.getElementById(`sso_${appId}`);
  const req = await saveClientReq(appId, item.querySelector('#sso_name').value, item.querySelector('#sso_websiteUrl').value);

  if (!req.ok) {
    createDialog('Error', (await errorOf(req)) ?? 'An error occured while saving the app!', 'error');
    return;
  }

  displayButtonFeedback(item.querySelector('#sso_save'), 'success');
}

async function doubleClickButton(e, func) {
  if (e.target.dataset.clicked === 'true') {
    await func();
    return;
  }

  e.target.dataset.clicked = 'true';
  e.target.innerText = i18next.t('profile_confirm');

  setTimeout(() => {
    e.target.dataset.clicked = 'false';
    e.target.innerText = i18next.t('profile_deleteAccount');
  }, 3000);
}

function createApiKeyRow(label, clientId, scope) {
  const row = document.createElement('tr');
  row.id = clientId;
  row.innerHTML = `<td>${label}</td><td>${clientId}</td><td>${scope}</td>`;
  const td = document.createElement('td');
  const deleteBtn = document.createElement('button');
  const regenBtn = document.createElement('button');
  deleteBtn.innerText = i18next.t('profile_delete');
  regenBtn.innerText = i18next.t('profile_regenerate');

  deleteBtn.addEventListener('click', () => deleteApiKey(clientId));
  regenBtn.addEventListener('click', () => regenerateApiKey(clientId));

  td.appendChild(regenBtn);
  td.appendChild(deleteBtn);
  row.appendChild(td);

  return row;
}

async function createApiKey() {
  document.getElementById('label').value = '';
  document.getElementById('scope').value = '';
  document.getElementById('apiKeyDialog').show();

  const dialogRes = await new Promise((resolve) => {
    document.getElementById('apiKeyDialog').addEventListener(
      'onHide',
      (e) => {
        if (e.detail.reason === 'canceled') {
          resolve(false);
          return;
        }

        resolve(true);
      },
      { once: true }
    );
  });

  if (!dialogRes) return false;

  const label = document.getElementById('label').value;
  const scope = document.getElementById('scope').value;

  if (label.length === 0 || scope.length === 0) {
    createDialog('Error', 'Please fill out all fields!', 'error');
    return;
  }

  const scopeReq = await getScopes();
  const availableScopes = await scopeReq.json();
  const inputScopes = scope.split(' ');

  for (const inputScope of inputScopes) {
    const [category, scopeValue] = inputScope.split(':');
    const categoryScopes = availableScopes.find((sc) => sc.category === category);
    if (!categoryScopes) {
      createDialog('Error', `Invalid category: ${category}`, 'error');
      return false;
    }

    if (!parseInt(scopeValue) > 0) {
      createDialog('Error', `Invalid scope value: ${scopeValue} for category: ${category}`, 'error');
      return false;
    }
  }

  const req = await createApiKeyReq(label, scope);
  const res = await req.json();

  if (res.statusCode !== 203) {
    console.error(res);
    createDialog('Error', 'An error occured while creating the API key!', 'error');
    return;
  }

  document.getElementById('apiKeysTable').appendChild(createApiKeyRow(res.data.label, res.data.clientId, res.data.scope));

  showApiKeyCredentials(i18next.t('profile_apiKeyCreated'), res.data.clientId, res.data.clientSecret);
}

async function regenerateApiKey(clientId) {
  const req = await regenerateApiKeyReq(clientId);
  const res = await req.json();

  if (res.statusCode !== 200) {
    console.error(res);
    createDialog('Error', 'An error occured while regenerating the API key!', 'error');
    return;
  }

  showApiKeyCredentials(i18next.t('profile_apiKeyRegenerated'), res.data.clientId ?? clientId, res.data.clientSecret);
}

function showApiKeyCredentials(title, clientId, clientSecret) {
  document.getElementById('apiKeyCredentialsTitle').innerText = title;
  document.getElementById('apiKeyCredentialsClientId').value = clientId;
  document.getElementById('apiKeyCredentialsClientSecret').value = clientSecret;
  document.getElementById('apiKeyCredentialsDialog').show();
}

async function copyToClipboard(e) {
  const button = e.currentTarget;
  const input = document.getElementById(button.dataset.copyTarget);

  try {
    await navigator.clipboard.writeText(input.value);
  } catch {
    input.select();
    document.execCommand('copy');
  }

  button.innerText = i18next.t('profile_copied');
  setTimeout(() => {
    button.innerText = i18next.t('profile_copy');
  }, 2000);
}

async function deleteApiKey(clientId) {
  const req = await deleteApiKeyReq(clientId);
  const data = await req.json();

  if (data.statusCode !== 200) {
    console.error(data);
    createDialog('Error', 'An error occured while deleting the API key!', 'error');
    return;
  }

  document.getElementById(clientId).remove();
}

function linkAccounts(type) {
  const state = Array.from(
    crypto.getRandomValues(new Uint8Array(16)),
    (b) => b.toString(16).padStart(2, '0'),
  ).join('');
  sessionStorage.setItem('oauthState', state);
  localStorage.setItem('linkType', type);

  switch (type) {
  case 'spotify': {
    window.location.href = 'https://accounts.spotify.com/de/authorize'
      + `?client_id=a7c2014c0531405983d7050277dee3cb&response_type=code`
      + `&redirect_uri=https://netdb.at/profile`
      + `&scope=user-read-private%20user-read-email&state=${state}`;
    break;
  }
  case 'discord': {
    window.location.href = 'https://discord.com/api/oauth2/authorize'
      + `?client_id=802237562625196084&redirect_uri=https://netdb.at/profile`
      + `&response_type=code&scope=identify%20email&state=${state}`;
    break;
  }
  case 'twitch': {
    window.location.href = 'https://id.twitch.tv/oauth2/authorize'
      + `?client_id=okxhfdyyoyx724c5zf0h869x9ry1sx&redirect_uri=https://netdb.at/profile`
      + `&response_type=code&scope=user_read&state=${state}`;
    break;
  }
  case 'github': {
    window.location.href = `https://github.com/login/oauth/authorize`
      + `?scope=user:email&client_id=de5e22518d66ab50a805&state=${state}`;
    break;
  }
  case 'google': {
    window.location.href = 'https://accounts.google.com/o/oauth2/v2/auth'
      + '?scope=https%3A//www.googleapis.com/auth/userinfo.email'
      + '&access_type=offline&include_granted_scopes=true'
      + '&response_type=code&redirect_uri=https://netdb.at/profile'
      + `&client_id=736018590984-nh2ifch6ps8art9v35avipv16se1b720.apps.googleusercontent.com`
      + `&state=${state}`;
    break;
  }
  case 'microsoft': {
    window.location.href = 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize'
      + '?client_id=87982514-333e-4376-b6c4-1873c1dc2e00&response_type=code'
      + '&redirect_uri=https://netdb.at/profile'
      + `&scope=openid%20profile%20email%20User.Read&state=${state}`;
    break;
  }
  }
}

async function uploadAvatar() {
  const file = document.getElementById('avatarInput').files[0];

  if (!file) return;

  const req = await uploadAvatarReq(file);
  const res = await req.json();

  if (res.statusCode !== 200) {
    console.error(res);
    displayButtonFeedback(document.getElementById('avatarUploadBtn'), 'error');
    return;
  }

  if (avatarObjectUrl) {
    URL.revokeObjectURL(avatarObjectUrl);
    avatarObjectUrl = null;
  }

  document.getElementById('avatarUploadBtn').disabled = true;
  document.getElementById('avatarInput').value = '';
  displayButtonFeedback(document.getElementById('avatarUploadBtn'), 'success');
}

async function savePersonalInformation() {
  const req = await saveUser(
    document.getElementById('firstname').value,
    document.getElementById('lastname').value,
    document.getElementById('country').dataset.key,
    document.getElementById('preferredlang').dataset.key,
    document.getElementById('username').value);
  const res = await req.json();

  if (res.statusCode !== 200) {
    console.error(res);
    displayButtonFeedback(document.getElementById('pi_save'), 'error');
    return;
  }

  displayButtonFeedback(document.getElementById('pi_save'), 'success');
}

function displayButtonFeedback(btn, type) {
  btn.classList.add(type);

  setTimeout(() => {
    btn.classList.remove(type);
  }, 1500);
}

async function changePassword() {
  const pw = document.getElementById('newPassword1').value;
  const rpw = document.getElementById('newPassword2').value;
  const oldPw = document.getElementById('oldPassword').value;
  const email = document.getElementById('cp_email').value;

  const error = validatePw(oldPw, pw, rpw);

  if (error) {
    document.getElementById('newPassword1').value = '';
    document.getElementById('newPassword2').value = '';

    document.getElementById('newPassword1').classList.add('invalid');
    document.getElementById('newPassword2').classList.add('invalid');

    createDialog('Error', error, 'error');
    return;
  }

  const req = await changePasswordReq(oldPw, email, pw, currentUser['2fa'] ? document.getElementById('cp_2fa').value : null);
  const res = await req.json();

  if (res.statusCode !== 200) {
    console.error(res);
    return;
  }

  // Changing the password ends every session: sign in again with the new one.
  auth.clear();
  await auth.signIn();
}

async function disconnectAccount(e) {
  const element = e.target.closest('[data-type]');

  await unlinkSocialAccountReq(element.dataset.type);

  element.classList.remove('connected');
}

async function deleteAccount() {
  const creds = await getCreds(true);

  if (!creds) return;

  const req = await deleteAccountReq(creds.password, creds.mfaToken);

  const data = await req.json();

  if (data.statusCode !== 200) {
    createDialog('Error', 'An error occured while deleting your account!', 'error');
    return;
  }

  auth.clear();
  window.location.href = '/';
}

async function enable2fa() {
  const mfaType = document.getElementById('2fa_type').value;

  if (mfaType === 2) {
    alert('Select a valid 2FA type!');
    return;
  }

  const req = await activateMfaReq(mfaType === 0 ? '"app"' : mfaType === 1 ? '"mail"' : null);

  if (req.status !== 200) {
    createDialog('Error', 'An error occured while enabling 2FA!', 'error');
    return;
  }

  const res = await req.json();

  if (mfaType === 0) {
    //App
    const qr = res.data.qrCodeSetupImageUrl;
    const secret = res.data.manualEntryKey;

    document.getElementById('authenticatorDialog').querySelector('img').src = qr;
    document.getElementById('authenticatorDialog').querySelector('h1').innerText = secret;
    document.getElementById('authenticatorDialog').show();

    const canceled = await new Promise((resolve) => {
      document.getElementById('authenticatorDialog').addEventListener(
        'onHide',
        (e) => {
          if (e.detail.reason === 'canceled') {
            resolve(false);
            return;
          }

          resolve(true);
        },
        { once: true }
      );
    });

    if (!canceled) return false;
  }

  await verify2fa();
}

async function verify2fa() {
  const creds = await getCreds(true, false, true);

  if (!creds) return;

  const req = await verifyMfaReq(creds.password, creds.mfaToken);

  if (req.status !== 200) {
    createDialog('Error', 'An error occured while verifying 2FA!', 'error');
    return false;
  }

  const res = await req.json();

  if (res.statusCode !== 200) {
    createDialog('Error', 'An error occured while verifying 2FA!', 'error');
    return false;
  }

  createDialog('Success', '2FA successfully enabled!', 'info');
}

async function disable2fa() {
  const creds = await getCreds(true);

  if (!creds) return;

  let req = await deactivateMfaReq(creds.password, creds.mfaToken);
  const res = await req.json();

  if (req.status !== 200 || res.statusCode !== 200) {
    createDialog('Error', 'An error occured while disabling 2FA!', 'error');
    return;
  }

  if (!res.statusCode === 409) {
    const mfaToken = await getCreds(true, true);

    if (!mfaToken) return;

    req = await deactivateMfaReq(creds.password, mfaToken.mfaToken);

    if (req.status !== 200 || res.statusCode !== 200) {
      createDialog('Error', 'An error occured while disabling 2FA!', 'error');
      return;
    }
  }
}

async function getCreds(mfa = false, mfaOnly = false, forceMfa = false) {
  document.getElementById('passwordInput').value = '';
  document.getElementById('2faInput').value = '';

  if ((mfa && (currentUser['2faType'] === 'App' || mfaOnly)) || forceMfa) document.getElementById('2faInput').classList.remove('d-none');
  else document.getElementById('2faInput').classList.add('d-none');

  if (mfaOnly) document.getElementById('passwordInput').classList.add('d-none');
  else document.getElementById('passwordInput').classList.remove('d-none');

  document.getElementById('passwordDialog').show();

  const res = await new Promise((resolve) => {
    document.getElementById('passwordDialog').addEventListener(
      'onHide',
      (e) => {
        if (e.detail.reason === 'canceled') {
          resolve(false);
          return;
        }

        resolve(true);
      },
      { once: true }
    );
  });

  if (!res) return false;

  const pw = document.getElementById('passwordInput').classList.contains('d-none') ? null : document.getElementById('passwordInput').value;
  const mfaToken = document.getElementById('2faInput').classList.contains('d-none') ? null : document.getElementById('2faInput').value;

  if (pw !== null && validatePw(null, pw, pw)) {
    createDialog('Invalid password', 'The password you entered is invalid!', 'error');
    return false;
  }
  if (mfaToken !== null && !validateMfaToken(mfaToken)) {
    createDialog('Invalid 2FA token', 'The 2FA token you entered is invalid!', 'error');
    return false;
  }

  return {
    password: pw,
    mfaToken: mfaToken,
  };
}
