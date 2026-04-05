const kafka = require("../shared/kafkaClient");
const consumer = kafka.consumer({groupId:"notification-group"});

(async () => {
    await consumer.connect();
    await consumer.subscribe({topic:"orders"});

    await consumer.run({
        eachMessage:async({message}) => {
            const order = JSON.parse(message.value.toString());
            console.log("notification sent for order",order.id);
        }
    });
})();