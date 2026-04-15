const crypto = require('crypto');

const hash = crypto.createHash('sha256')
  .update("hussain")
  .digest('hex');

console.log(hash);