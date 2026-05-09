import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api", async (req, res) => {
  const apiKey = process.env.API_KEY;
  try {
    const newsData = await fetch(
      `https://api.mediastack.com/v1/news?access_key=${apiKey}&languages=en`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );
    const data = await newsData.json();
    console.log(data);
    res.json({
      news: data,
    });
  } catch (error) {
    console.log(error);
  }
});

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
