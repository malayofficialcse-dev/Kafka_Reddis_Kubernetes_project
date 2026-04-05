const express = require("express");
const kafka = require("../shared/kafkaClient");

const app = express();
app.use(express.json());

const producer = kafka.producer();

(async () => {
    await producer.connect()
})();

app.post("/order",async(req,res) => {
    const order = {
        id:Date.now(),
        item:req.body.item
    };

    await producer.send({
        topic:"orders",
        messages:[{value:JSON.stringify(order)}]
    });
    res.json(order);
});

app.listen(3001,() => {
    console.log("order service running");
});