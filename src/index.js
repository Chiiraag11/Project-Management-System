import dotenv from "dotenv";
import app from "./app.js";
import connection from "./db/index.js";
import { connect } from "mongoose";


dotenv.config({
    path: "./.env",
});


const port = process.env.PORT || 3000;


connection() 
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  
  .catch((error) => {
    console.error("Error connecting to the database:", error);
    process.exit(1);
  });
 
