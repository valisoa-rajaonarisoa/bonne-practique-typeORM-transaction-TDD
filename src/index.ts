//chargement data Source

import App from "./app";
import { AppDataSource } from "./config/Data";


const PORT = 5000;
AppDataSource.initialize()
.then(()=>{
    //chargement de l'application
    App.listen(PORT,()=>{
        console.log(" serveur demarrer sur ",PORT)
    })
})
.catch((error) =>{
    console.log(" une error s'est produite lors de la connection à la base de donnée ",error)
})