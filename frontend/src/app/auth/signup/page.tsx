import { Metadata } from "next";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
  title: "Signup",
  description: "Signup for an account",
};

export default function SignupPage() {
  return <SignupForm />;
}
