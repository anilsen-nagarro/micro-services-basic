import { Eureka } from "eureka-js-client";

export const registerWithEureka = () => {
  const isDocker = process.env.DOCKER === "true";

  const client = new Eureka({
    instance: {
      app: "customer-service",
      hostName: isDocker ? "customer-service" : "localhost",
      ipAddr: isDocker ? "customer-service" : "127.0.0.1",
      port: {
        $: Number(process.env.PORT) || 3002,
        "@enabled": true,
      },
      vipAddress: "customer-service",
      dataCenterInfo: {
        "@class": "com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo",
        name: "MyOwn",
      },
    },

    eureka: {
      host: isDocker ? "eureka-server" : "localhost",
      port: 8761,
      servicePath: "/eureka/apps/",
    },
  });

  client.start((err) => {
    if (err) {
      console.error("Eureka registration failed:", err);
    } else {
      console.log("Registered with Eureka");
    }
  });
};