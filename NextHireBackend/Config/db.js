const mysql = require("mysql2");
const util = require("util");

console.log("DB ENV:", {
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
});

const db = mysql.createPool({
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
});

const query = util.promisify(db.query).bind(db);

db.getConnection((err) => {
  if (err) {
    console.log(`Error in connecting the Database: ${err}`);
  } else {
    console.log("Connection Successfull");
  }
});

module.exports = { db, query };
