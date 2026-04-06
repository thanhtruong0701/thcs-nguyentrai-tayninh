const bcrypt = require('bcrypt');
const password = '643937';
bcrypt.hash(password, 10, (err, hash) => {
  if (err) console.error(err);
  console.log(hash);
});
