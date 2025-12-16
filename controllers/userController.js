import { myDb} from "../database/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
 export const addUser=(req,res)=>{
    const {name,role,password}=req.body;
    bcrypt.hash(password,10,(err,hash)=>{
   if (err) return res.json({error:`failed hashing password${err}`});
   
    
    myDb.query("insert into users(u_name,role,password) values(?,?,?)",
        [name,role,hash],
        (err)=>{
            if(err) return res.json({message:"data not inserted well!"});
            return res.json({message:"data inserted!"});
        }
    );
  });
}

// export const login=(req,res,next)=>{
//   const {name,password}=
// }