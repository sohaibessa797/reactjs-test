export interface IUserData {
  email: string;
  password: string;
  avatar?: string;
  name: string;
  fullname: string;
}

export interface IFormInput {
  label: string;
  type: string;
  id: keyof IUserData;
  placeholder: string;
  htmlFor: string;
  autoComplete: string;
}
