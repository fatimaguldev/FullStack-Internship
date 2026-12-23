require("dotenv").config();

const pool = require("./db");

async function testDatabaseConnection() {
  try {
    const [rows] = await pool.query(
      "SELECT VERSION() AS mysql_version, DATABASE() AS database_name",
    );

    console.log("MySQL connection successful!");
    console.log("Database:", rows[0].database_name);
    console.log("MySQL Version:", rows[0].mysql_version);
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

testDatabaseConnection();
