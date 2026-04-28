import mysql from "mysql";

export class Db{
    #host;  //192.168.244.23:sqlport
    #user;
    #pass;
    #conn;

    constructor(host,user,password){
        this.#host = host;
        this.#user = user;
        this.#pass = password;
        this.#conn = new mysql.createConnection({
            host: this.#host,
            user: this.#user,
            password: this.#pass,
        })

        this.#conn.connect(function(err) {
            if (err){
                console.log("Faild to Connect!");
                throw err;
            }
            console.log("Connected!");
        });        
    }
}