// Step 2 of "Login with GitHub" for the admin page.
// GitHub sends the visitor back here. We swap the code for a token
// and hand it to the admin page that opened this window.
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');

  const cookie = (request.headers.get('Cookie') || '')
    .split(/;\s*/)
    .find((c) => c.startsWith('oauth_state='));
  const savedState = cookie ? cookie.split('=')[1] : '';

  if (!code || !state || state !== savedState) {
    return reply('error', { message: 'Login failed. Please close this window and try again.' });
  }
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return reply('error', { message: 'The GitHub login keys are missing in Cloudflare.' });
  }

  let data;
  try {
    const response = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'keeno-urbex-admin',
      },
      body: JSON.stringify({
        client_id: env.GITHUB_CLIENT_ID,
        client_secret: env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${url.origin}/api/callback`,
      }),
    });
    data = await response.json();
  } catch (e) {
    return reply('error', { message: 'Could not reach GitHub. Please try again.' });
  }

  if (!data || !data.access_token) {
    return reply('error', { message: (data && data.error_description) || 'GitHub did not give a login token.' });
  }
  return reply('success', { token: data.access_token, provider: 'github' });
}

function reply(status, content) {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const safe = JSON.stringify(message).replace(/</g, '\\u003c');
  const html = `<!doctype html><meta charset="utf-8"><title>Logging in</title><p>Logging in...</p>
<script>
(function () {
  var message = ${safe};
  window.addEventListener('message', function (e) {
    if (e.data === 'authorizing:github' && window.opener) {
      window.opener.postMessage(message, e.origin);
    }
  });
  if (window.opener) window.opener.postMessage('authorizing:github', '*');
})();
</script>`;
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=UTF-8',
      'Set-Cookie': 'oauth_state=; Max-Age=0; Path=/; Secure; HttpOnly',
    },
  });
}
