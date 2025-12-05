import {seedDatabase} from "../data/seed";
import * as fs from "fs";
import * as path from "path";
const dataDir = path.join(process.cwd(),"data");
if(!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
console.log("Initializing database...");
seedDatabase();
console.log("Database ready!");
console.log("\nDemo accounts: alex.chen@ufv.ca / demo123");
