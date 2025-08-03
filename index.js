import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";

import routes from "./src/routes/crmRoutes";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 8080;

// MongoDB (mongoose) setup
mongoose.Promise = global.Promise;
mongoose.connect(
  `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PWD}@cluster0.deyndea.mongodb.net/crmDB`,
  { useNewUrlParser: true }
);

// Body Parser
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serving static files
// allows to acess thse files in he frontend directly
app.use(express.static("public"));

routes(app);

app.get("/", (req, res) => {
  res.send(`Node and Express server running on port ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
