import { animate, createDrawable } from 'animejs';
import { auth, ready } from './auth';
import { initLocalization } from './util/localization';

initLocalization();

document.querySelector('#loginLink a').addEventListener('click', (e) => {
  e.preventDefault();
  auth.signIn({ returnTo: '/profile/' });
});

const accountMenu = document.getElementById('accountMenu');

accountMenu.addEventListener('netdb-account-switch', (e) => {
  e.preventDefault();
  auth.clear();
  auth.signIn();
});

accountMenu.addEventListener('netdb-account-add', (e) => {
  e.preventDefault();
  auth.signIn({ prompt: 'login' });
});

accountMenu.addEventListener('netdb-account-signout', (e) => {
  e.preventDefault();
  if (!e.detail.account.active) return;
  auth.clear();
  if (e.detail.accounts.length > 0) auth.signIn();
  else location.reload();
});

accountMenu.addEventListener('netdb-account-signout-all', (e) => {
  e.preventDefault();
  auth.clear();
  location.reload();
});

// The home page is also where a sign-in comes back to (and then goes on to the page it started on).
ready(false).then(async (e) => {
  if (e) {
    document.getElementById('loginLoading').style.display = 'none';
    accountMenu.classList.remove('d-none');
  } else {
    document.getElementById('loginLoading').style.display = 'none';
    document.getElementById('loginLink').classList.remove('d-none');
  }
});

animate(createDrawable('.logo path'), {
  draw: '0 1',
  ease: 'inOutCubic',
  duration: 1500,
  autoplay: true,
});

animate('.logo .stroke', {
  duration: 1500,
  delay: 1000,
  strokeWidth: ['3px', '0'],
  ease: 'inOutQuad',
});

animate('.logo .st0', {
  duration: 1500,
  delay: 800,
  fill: '#F2F2F2',
  ease: 'inOutQuad',
});

animate('#startColor', {
  duration: 1500,
  delay: 800,
  stopColor: ['#fff0', '#fd1414'],
  ease: 'inOutQuad',
});

animate('#endColor', {
  duration: 1500,
  delay: 800,
  stopColor: ['#fff0', '#7c0d00'],
  ease: 'inOutQuad',
});

setColors();
setInterval(setColors, 5000 * (4 - 1));

function setColors() {
  setTimeout(() => {
    changeColor('#e29c25', '#db7220');

    setTimeout(() => {
      changeColor('#63a0d9', '#394f6b');

      setTimeout(() => {
        changeColor('#444', '#111');

        setTimeout(() => {
          changeColor('#fd1414', '#7c0d00');
        }, 5000);
      }, 5000);
    }, 5000);
  }, 5000);
}

function changeColor(startColor, endColor) {
  animate('.st0', {
    duration: 1500,
    delay: 1000,
    fill: '#F2F2F2',
    ease: 'inOutQuad',
  });

  animate('#startColor', {
    duration: 1500,
    delay: 1000,
    stopColor: [startColor],
    ease: 'inOutQuad',
  });

  animate('#endColor', {
    duration: 1500,
    delay: 1000,
    stopColor: [endColor],
    ease: 'inOutQuad',
  });
}
