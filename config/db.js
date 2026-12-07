var fs = require('fs');
var mysql = require('mysql2/promise');

var pool;

function getPool() {
  if (!pool) {
    var host = process.env.DB_HOST;
    var port = Number(process.env.DB_PORT || '3306');
    var user = process.env.DB_USER;
    var password = process.env.DB_PASSWORD;
    var database = process.env.DB_NAME;
    var publicKeyFile = process.env.DB_SERVER_PUBLIC_KEY_FILE;

    if (!host || !user || user.toLowerCase() === 'root' || !password || !database ||
        !Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error('Invalid MySQL configuration');
    }

    pool = mysql.createPool({
      host: host,
      port: port,
      user: user,
      password: password,
      database: database,
      // Pin MySQL's known public key for local password authentication.
      serverPublicKey: publicKeyFile ? fs.readFileSync(publicKeyFile, 'utf8') : undefined,
      connectionLimit: 5,
      connectTimeout: 5000
    });
  }

  return pool;
}

module.exports = getPool;
