import AuthWrapper from "../AuthWrapper";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <AuthWrapper pathname="login">
      <LoginForm />
    </AuthWrapper>
  );
}
