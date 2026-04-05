const express = require("express");
const axios=require("axios");

const app = express();
app.use(express.json());

app.post("/order",async (req,res) => {
    try{
        const response = await axios.post("http://order-service:3001/order",
            req.body
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).send("error");
    }
});

app.listen(3000,() => {
    console.log("Gateway running on 3000");
});