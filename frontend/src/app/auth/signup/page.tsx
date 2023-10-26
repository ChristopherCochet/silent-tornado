import AuthWrapper from "../AuthWrapper";
import SignupForm from "./SignupForm";

const SignupPage = () => {
  return (
    <AuthWrapper pathname="signup">
      <SignupForm />
    </AuthWrapper>
  );
};

export default SignupPage;
