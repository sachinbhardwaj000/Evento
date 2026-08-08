// Serverless proxy for Vercel: forwards requests to your backend
// Usage: /api/proxy/auth/login -> forwards to ${BACKEND_URL}/api/auth/login

const BACKEND = process.env.BACKEND_URL || 'http://localhost:5000';

const getRawBody = (req) => new Promise((resolve, reject) => {
  let data = '';
  req.on('data', chunk => { data += chunk; });
  req.on('end', () => resolve(data));
  req.on('error', (err) => reject(err));
});

module.exports = async (req, res) => {
  try {
    const slug = req.query.slug || [];
    const path = Array.isArray(slug) ? slug.join('/') : slug;
    const target = `${BACKEND}/api/${path}`;

    const rawBody = await getRawBody(req);

    const headers = { ...req.headers };
    delete headers.host;

    const fetchOptions = {
      method: req.method,
      headers,
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : rawBody || undefined,
      redirect: 'manual'
    };

    const backendRes = await fetch(target, fetchOptions);

    // forward status
    res.statusCode = backendRes.status;

    // forward headers (skip some hop-by-hop headers)
    backendRes.headers.forEach((value, name) => {
      if (name.toLowerCase() === 'transfer-encoding') return;
      res.setHeader(name, value);
    });

    const buffer = await backendRes.arrayBuffer();
    res.end(Buffer.from(buffer));
  } catch (err) {
    console.error('Proxy error:', err);
    res.statusCode = 500;
    res.json ? res.json({ error: 'Proxy error', details: err.message }) : res.end('Proxy error');
  }
};
