import amqp from "amqplib";
import { config } from '../config';

let channel: any;

export const connectRabbitMQ = async () => {
  const url = config.rabbitmqUrl;

  let retries = 10;

  while (retries) {
    try {
      console.log("Connecting to RabbitMQ...");

      const connection = await amqp.connect(url); // ✅ retry connection
      channel = await connection.createChannel();

      await channel.assertQueue("customer_deleted");

      console.log("✅ RabbitMQ connected");
      return;
    } catch (err) {
      console.log("❌ RabbitMQ not ready, retrying...", retries);
      retries--;
      await new Promise((res) => setTimeout(res, 5000));
    }
  }

  throw new Error("❌ RabbitMQ connection failed");
};

export const publishCustomerDeleted = async (customerId: string) => {
  channel.sendToQueue(
    "customer_deleted",
    Buffer.from(JSON.stringify({ customerId }))
  );
};
