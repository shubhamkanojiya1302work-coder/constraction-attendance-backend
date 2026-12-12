import "dotenv/config"
import logger from "./config/logger.js";
import app from "./app.js"
import { checkConnection } from "./config/db.js";

const port = process.env.PORT || 5000



const startServer = async() => {
    try { 
        
        const dbTime = await checkConnection();
        logger.info(`Databases connected at ${dbTime}`);
        // console.log(`Databases connected at ${dbTime}`);
        app.listen(port , ()=>{
            logger.info(`server is running on port ${port}`);
            // console.log(`server is running on port ${port}`);
        });
   }
   catch(error){    
    logger.falat({err:error},"failed to start");
    console.error(error);
    process.exit(1);
   }
}

startServer()



