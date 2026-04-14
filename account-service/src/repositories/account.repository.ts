import { prisma } from "../prisma";

export class AccountRepository {
  async create(data: { customerId: string }) {
    return prisma.account.create({ data });
  }

  async findById(id: string) {
    return prisma.account.findUnique({ where: { id } });
  }

  async updateBalance(id: string, amount: number) {
    return prisma.account.update({
      where: { id },
      data: {
        balance: {
          increment: amount,
        },
      },
    });
  }

  async decrementBalance(id: string, amount: number) {
    return prisma.account.update({
      where: { id },
      data: {
        balance: {
          decrement: amount,
        },
      },
    });
  }

  async delete(id: string) {
    return prisma.account.delete({ where: { id } });
  }

  async deleteMany(id: string) {
    const result = await prisma.account.deleteMany({
      where: {
        customerId: id,
      },
    });

    if (result.count === 0) {
      console.log("No accounts were found for this customer: ", id);
    }

    return result;
  }
}