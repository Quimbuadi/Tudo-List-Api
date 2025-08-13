import mysql from "mysql2/promise"
import dotenv from "dotenv"

dotenv.config()
let pool

try{

    pool = mysql.createPool({
        host: process.env.HOST_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    })

    console.log("conexao mysql Pool esta ok!")

}catch(error) {

    console.log(`erro na conection: ${error.message}`)
}
export default pool