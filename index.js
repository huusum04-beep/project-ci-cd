const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.get('/', (req, res) => {
  res.send('<h1><u>Phạm Hữu Sum- cuối kỳ</u></h1>');
});

app.listen(port, () => {
  console.log(`App dang chay tai port ${port}`);
});