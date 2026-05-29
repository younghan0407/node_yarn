const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('yarn OK');
});

if (require.main === module) {
  // 직접 실행할 때만 listen
  app.listen(PORT, () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

module.exports = app; // 테스트에서 가져다 쓸 수 있게 export