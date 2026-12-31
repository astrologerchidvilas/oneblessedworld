function renderBody(status, content) {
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

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const code = url.searchParams.get('code');

  if (!code) {
    return new Response(renderBody('error', { error: 'Missing OAuth code' }), {
      headers: { 'Content-Type': 'text/html;charset=UTF-8' },
      status: 400,
    });
  }

  const clientId = env.GITHUB_CLIENT_ID;
  const clientSecret = env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return new Response(
      renderBody('error', { error: 'Missing GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET' }),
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
    return new Response(renderBody('error', data), {
      headers: { 'Content-Type': 'text/html;charset=UTF-8' },
      status: 401,
    });
  }

  return new Response(
    renderBody('success', { token: data.access_token, provider: 'github' }),
    { headers: { 'Content-Type': 'text/html;charset=UTF-8' } }
  );
}
