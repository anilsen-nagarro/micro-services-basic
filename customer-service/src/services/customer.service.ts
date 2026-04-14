import { CustomerRepository } from "../repositories/customer.repository";
import { publishCustomerDeleted } from "../utils/rabbitmq";

export class CustomerService {
  private repo = new CustomerRepository();

  async createCustomer(data: any) {
    return this.repo.create(data);
  }

  async getAllCustomers() {
    return this.repo.findAll();
  }

  async getCustomer(id: string) {
    return this.repo.findById(id);
  }

  async updateCustomer(id: string, data: any) {
    return this.repo.update(id, data);
  }

  async deleteCustomer(id: string) {
    const deleted = await this.repo.delete(id);

    // TODO: publish event to RabbitMQ
    console.log("EVENT: Customer deleted", id);
    await publishCustomerDeleted(id);

    return deleted;
  }
}