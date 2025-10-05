import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express();

app.get("/", (req, res) => {
  res.send("Hi This is Basecampy");
});

app.use(cookieParser());

//basic configuration
app.use(express.json({limit: "16kb"})); //app use is a middleware
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

//cors configuration
app.use(cors({
  origin: process.env.cors_origin?.split(",") || "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH","OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization","x-csrf-token","X-Requested-With"],
}));

//import the routes
import healthcheckRouter from "./routes/healthcheck.route.js";
import authRouter from "./routes/auth.routes.js";
app.use("/api/v1/healthcheck", healthcheckRouter);
app.use("/api/v1/users", authRouter);

export default app;

