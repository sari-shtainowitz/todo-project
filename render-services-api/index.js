const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
// The API key is read from an environment variable - never write it in the code
const RENDER_API_KEY = process.env.RENDER_API_KEY;

app.get('/', (req, res) => {
  res.send('Render services API is running. Go to /services to see the list.');
});

// GET /services - list of the services (apps) in my Render account
app.get('/services', async (req, res) => {
  if (!RENDER_API_KEY) {
    return res.status(500).json({ error: 'RENDER_API_KEY is not set' });
  }

  try {
    const response = await fetch('https://api.render.com/v1/services?limit=100', {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${RENDER_API_KEY}`,
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: await response.text() });
    }

    const data = await response.json();
    // Render returns [{ cursor, service: {...} }] - keep only the useful fields
    const services = data.map(({ service }) => ({
      id: service.id,
      name: service.name,
      type: service.type,
      url: service.serviceDetails?.url || null,
      repo: service.repo,
      branch: service.branch,
      suspended: service.suspended,
      createdAt: service.createdAt,
    }));

    res.json(services);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
