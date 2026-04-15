import { AccountRepository } from "../repositories/account.repository";
import axios from "axios";
import { config } from '../config';
export class AccountService {
  private repo = new AccountRepository();

  async validateCustomer(customerId: string) {
    const res = await axios.get(
      `${config.customerServiceUrl}/customers/${customerId}`
    );
    return res.data;
  }

  async createAccount(customerId: string) {
    console.log('fetching customer id before adding account', customerId);
    const customerData = await this.validateCustomer(customerId);
    console.log('customer data ->', customerData);
    
    return this.repo.create({ customerId });
  }

  async deposit(id: string, amount: number) {
    return this.repo.updateBalance(id, amount);
  }

  async withdraw(id: string, amount: number) {
    const account = await this.repo.findById(id);

    if (!account || account.balance < amount) {
      throw new Error("Insufficient balance");
    }

    return this.repo.decrementBalance(id, amount);
  }

  async getAccount(id: string) {
    // 1. Get the account first to find out WHO the customer is
    const account = await this.repo.findById(id);
    
    if (!account) {
      throw new Error("Account not found");
    }

    // 2. Use the customerId stored IN the account to validate/fetch customer data
    // Assuming your account record has a field like 'customerId'
    const customerData = await this.validateCustomer(account.customerId);

    console.log('Data Merged Successfully:', { customerData, account });

    // 3. Return the merged object
    return {
      accountNumber: account.id,
      balance: account.balance,
      customerName: customerData.name,
      customerEmail: customerData.email,
    };
  }

  async deleteAccount(id: string) {
    const account = await this.repo.findById(id);
    
    if (!account) {
      throw new Error("Account not found");
    }
    return this.repo.delete(id);
  }

  async deleteAccountByCustomerId(customerId: string) {
     return this.repo.deleteMany(customerId);
  }
}