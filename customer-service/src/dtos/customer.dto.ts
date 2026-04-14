export interface CreateCustomerDTO {
  name: string;
  email: string;
  phone: string;
}

export interface UpdateCustomerDTO {
  name?: string;
  email?: string;
  phone?: string;
}