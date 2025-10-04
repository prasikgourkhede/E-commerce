import app from "./src/app.js";
import connectDB from "./src/db/db.js";


connectDB()
app.listen(3000, () => {
    console.log("Server is running at port 3000");
});