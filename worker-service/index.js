const kafka = require("../shared/kafkaClient");
const Redis = require("ioredis");

const redis = new Redis("redis://redis:6379");
const consumer = kafka.consumer({groupId:"worker-group"});

(async () => {
    await consumer.connect();
    await consumer.subscribe({topic:"orders"});

    await consumer.run({
        eachMessage:async({ message }) => {
            const order = JSON.parse(message.value.toString());

            console.log("Processing order",order);

            await redis.set(
                `order:${order.id}`,
                JSON.stringify(order),
                "EX",
                300
            );
        }
    });
})();