import { Request, Response } from "express";
import { CustomerService } from "../services/customer.service";

const service = new CustomerService();

export const createCustomer = async (req: Request, res: Response) => {
  try {
    const data = await service.createCustomer(req.body);
        console.log('Customer added ', data);
        res.status(201).json(data);
  } catch (error: any) {
    console.log('Error while adding customer ', error.message);
    res.status(400).json({ error: error.message });
  }
};

export const getAllCustomers = async (req: Request, res: Response) => {
  try {
    const data = await service.getAllCustomers();
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCustomer = async (req: Request, res: Response) => {
  try {
    const data = await service.getCustomer(req.params.id as string);
    res.json(data);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
};

export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const data = await service.updateCustomer(req.params.id as string, req.body);
    console.log('Customer updated ', data);
    res.json(data);
  } catch (error: any) {
    console.log('Error while updating customer ', error.message);
    res.status(400).json({ error: error.message });
  }
};

export const deleteCustomer = async (req: Request, res: Response) => {
  try {
    const data = await service.deleteCustomer(req.params.id as string);
    console.log('Customer deleted ', data);
    res.json(data);
  } catch (error: any) {
    console.log('Error while updating customer ', error.message);
    res.status(400).json({ error: error.message });
  }
};