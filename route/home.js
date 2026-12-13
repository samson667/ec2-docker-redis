import express from "express"
import axios from "axios"
import client from '../client.js'

let route =express.Router()


route.get("/info",async(req,res)=>{
    try{
        let cache=await client.get("user:1")

        if(cache){
            return  res.json({"success":true,
            'Userdata':JSON.parse(cache)
                            })
        }

        let response= await axios.get("https://randomuser.me/api/?results=12")
     
            res.json({"success":true,
                'Userdata':response.data.results
            })

        client.set( "user:1",JSON.stringify(response.data.results), "EX", 10)
    
    }catch(error){
        console.log(error)
     res.status(500).json({
      success: false,
      message: "Failed to fetch user data",
    });
    }
})



export default route

