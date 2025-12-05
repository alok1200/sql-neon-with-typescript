import express from "express";
import { Client } from "pg";

const pgClient = new Client({
  user: "neondb_owner",
  password: "npg_b0EQTRM2NmwZ",
  host: "ep-round-surf-admybty5-pooler.c-2.us-east-1.aws.neon.tech",
  port: 5432,
  database: "neondb",
  ssl: true,
});

const app = express();
app.use(express.json());

pgClient.connect();

app.post("/signup", async (req, res) => {
  const { username, password, email, city, country, street, pincode } =
    req.body;

  try {
    await pgClient.query("Begin");
    const insertQuery = `Insert INTO users(username, password, email) VALUES ($1, $2, $3) RETURNING id`;

    const response = await pgClient.query(insertQuery, [
      username,
      password,
      email,
    ]);

    const userId = response.rows[0].id;

    const addressquery = `Insert INTO addresses (city, country, street, pincode, user_id) VALUES ($1, $2, $3, $4, $5)`;

    const addressResponse = await pgClient.query(addressquery, [
      city,
      country,
      street,
      pincode,
      userId,
    ]);
    await pgClient.query("Commit");
    //   const response = await pgClient.query(
    //     "INSERT INTO users (username, password, email) VALUES ($1, $2, $3)",
    //     [username, password, email]
    //   );

    //   return res.json({ message: "User Signed Up Successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
