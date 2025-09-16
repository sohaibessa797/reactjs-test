import type { IFormInput } from "../interfaces";

export const formInputList: IFormInput[] = [
  {
      label: "Name",
      type: "text",
      id: "name",
      placeholder: "Enter your name",
      htmlFor: "name",
      autoComplete: "username"
  },
  {
      label: "Password",
      type: "password",
      id: "password",
      placeholder: "Enter your password",
      htmlFor: "password",
      autoComplete: "current-password"
  },
  {
      label: "Email",
      type: "email",
      id: "email",
      placeholder: "Enter your email",
      htmlFor: "email",
      autoComplete: "email"
  },
  {
      label: "Full Name",
      type: "text",
      id: "fullname",
      placeholder: "Enter your First and Seconde name",
      htmlFor: "fullname",
      autoComplete: "name"
  },
];
