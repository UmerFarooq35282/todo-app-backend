import app from "./app.js";
import { connectDB } from "./config/db/db.config.js";

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`App is running on PORT :: ${PORT}`);
  connectDB();
});
