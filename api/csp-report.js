module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    res.end();
    return;
  }

  let payload = '';
  try {
    if (req.body !== undefined && req.body !== null) {
      payload = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    } else {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      payload = Buffer.concat(chunks).toString('utf8');
    }
  } catch (e) {
    payload = '';
  }

  if (payload) {
    console.log('[csp-report]', payload.slice(0, 8192));
  }

  res.statusCode = 204;
  res.end();
};
