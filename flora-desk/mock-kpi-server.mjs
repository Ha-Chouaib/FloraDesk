import express from "express";
import cors from "cors";
import fs from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";

function getDirName()
{
    const __fileName = fileURLToPath(import.meta.url);
    const  __dirName = path.dirname(__fileName);

    return __dirName;
}
function getDbPath()
{
    return path.join(getDirName() , "db.json");
}
const app = express();

app.use(cors());

app.get("/api/dashboard/kpis", async (req , res) =>{

    try
    {
        const fileContent = await fs.readFile(getDbPath(),"utf-8");
        const db = JSON.parse(fileContent);

        const Plants = db.plants;
        const kpis = {
            totalplantReferences : Plants.length,
            totalUnitsOnStock: Plants.reduce((total , plant)=> total +  Number(plant.quantity),0),
            inventoryValue: Plants.reduce((dirhams , plant) => dirhams + (plant.quantity * plant.price), 0),
            criticalStock: Plants.filter(p => p.quantity <= 5).length  
        }
        res.json(kpis);

    }catch(err)
    {
        console.error(err);
        res.status(500).json({message:"Failed to calculate dashboard KPIs"})
    }
});

app.listen(3002,()=>{ console.log("KPI API running at http://localhost:3002");})