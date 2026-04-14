import Customer, { ICustomer } from "../models/customer.model";

export class CustomerRepository {
  async create(data: Partial<ICustomer>) {
    return Customer.create(data);
  }

  async findAll() {
    return Customer.find();
  }

  async findById(id: string) {
    return Customer.findById(id);
  }

  async update(id: string, data: Partial<ICustomer>) {
    return Customer.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string) {
    return Customer.findByIdAndDelete(id);
  }
}