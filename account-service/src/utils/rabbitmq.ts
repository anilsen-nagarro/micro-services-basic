import amqp from "amqplib";
import { AccountService } from "../services/account.service";
import { config } from '../config';

export const consumeCustomerDeleted = async () => {
  const url = config.rabbitmqUrl;

  let retries = 10;

  while (retries) {
    try {
      const connection = await amqp.connect(url);
      const channel = await connection.createChannel();

      await channel.assertQueue("customer_deleted");

      console.log("✅ Consumer connected");

      channel.consume("customer_deleted", async (msg) => {
        if (msg) {
          const data = JSON.parse(msg.content.toString());
          const service = new AccountService();

          await service.deleteAccountByCustomerId(data.customerId);

          console.log("Account deleted for customer", data.customerId);

          channel.ack(msg);
        }
      });

      return;
    } catch (err) {
      console.log("❌ Consumer retry...", retries);
      retries--;

      await new Promise((res) => setTimeout(res, 5000));
    }
  }

  throw new Error("❌ Consumer failed to connect");
};