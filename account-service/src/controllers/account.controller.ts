import { Request, Response } from "express";
import { AccountService } from "../services/account.service";
import {
  createAccountSchema,
  transactionSchema,
} from "../validators/account.validator";

const service = new AccountService();

export const createAccount = async (req: Request, res: Response) => {
  try {
    console.log('Data come to create account went for verification');
    
    const data = createAccountSchema.parse(req.body);
    console.log('verfified: ', data);

    const result = await service.createAccount(data.customerId);
    console.log('Account created: ', data);
    res.json(result);
  } catch (err: any) {
    console.log('Error while adding account', err);
    res.status(400).json({ error: err.message });
  }
};

export const deposit = async (req: Request, res: Response) => {
  try {
    const { amount } = transactionSchema.parse(req.body);
    const result = await service.deposit(req.params.id as string, amount);
    res.json(result);
  } catch (err: any) {
    console.log('Error while depositing amount', err.message);
    res.status(400).json({ error: err.message });
  }
};

export const withdraw = async (req: Request, res: Response) => {
  try {
    const { amount } = transactionSchema.parse(req.body);
    const result = await service.withdraw(req.params.id as string, amount);
    res.json(result);
  } catch (err: any) {
    console.log('Error while widthdrawing amount', err.message);
    res.status(400).json({ error: err.message });
  }
};

export const getAccount = async (req: Request, res: Response) => {
  const result = await service.getAccount(req.params.id as string);
  res.json(result);
};

export const deleteAccount = async (req: Request, res: Response) => {
  try {
    const result = await service.deleteAccount(req.params.id as string);
    res.json(result);
  } catch (err: any) {
    console.log('Error while widthdrawing amount', err.message);
    res.status(400).json({ error: err.message });
  }
};