import mysql from "mysql2";

export const myDb=mysql.createPool({
    host:"127.0.0.1",
    user:"root",
    password:"",
    database:"backeries"
});

myDb.getConnection((err,connect)=>{
    if(err) { console.log("failed to connect!");}
    else{console.log("Database is connected successful!");}
    return connect.release();
});