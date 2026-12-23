const express = require('express');
const cartRouter = require('./routes/cart');

const app = express();

app.use(express.json());
app.use('/api/cart', cartRouter);

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;
