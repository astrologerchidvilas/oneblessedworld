function renderCallbackBody(status, content) {
  const message = JSON.stringify(content);
  return `<!doctype html>
<html>
  <body>
    <script>
      (function () {
        function receiveMessage(e) {
          window.opener.postMessage(
            'authorization:github:${status}:' + ${JSON.stringify(message)},
            e.origin
          );
          window.removeEventListener('message', receiveMessage, false);
        }
        window.addEventListener('message', receiveMessage, false);
        window.opener.postMessage('authorizing:github', '*');
      })();
    </script>
  </body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/auth') {
      const clientId = env.GITHUB_CLIENT_ID;
      if (!clientId) {
        return new Response('Missing GITHUB_CLIENT_ID in Worker Variables and Secrets.', {
          status: 500,
        });
      }
      const redirectUrl = new URL('https://github.com/login/oauth/authorize');
      redirectUrl.searchParams.set('client_id', clientId);
      redirectUrl.searchParams.set('scope', 'repo,user');
      return Response.redirect(redirectUrl.toString(), 302);
    }

    if (url.pathname === '/api/callback') {
      const code = url.searchParams.get('code');
      if (!code) {
        return new Response(renderCallbackBody('error', { error: 'Missing OAuth code' }), {
          headers: { 'Content-Type': 'text/html;charset=UTF-8' },
          status: 400,
        });
      }

      const clientId = env.GITHUB_CLIENT_ID;
      const clientSecret = env.GITHUB_CLIENT_SECRET;
      if (!clientId || !clientSecret) {
        return new Response(
          renderCallbackBody('error', {
            error: 'Missing GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET',
          }),
          { headers: { 'Content-Type': 'text/html;charset=UTF-8' }, status: 500 }
        );
      }

      const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code,
        }),
      });

      const data = await tokenRes.json();
      if (data.error || !data.access_token) {
        return new Response(renderCallbackBody('error', data), {
          headers: { 'Content-Type': 'text/html;charset=UTF-8' },
          status: 401,
        });
      }

      return new Response(
        renderCallbackBody('success', { token: data.access_token, provider: 'github' }),
        { headers: { 'Content-Type': 'text/html;charset=UTF-8' } }
      );
    }

    return env.ASSETS.fetch(request);
  },
};
