const express = require("express");
const userRouter = require("./routes/UserRoutes");
const dotenv = require("dotenv");
const ErrorHandling = require("./MiddleWares/ErrorMiddleware"); // استيراد الميدل وير

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use("/api/users", userRouter);


app.use(ErrorHandling);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
