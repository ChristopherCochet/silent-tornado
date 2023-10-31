import AuthWrapper from "../AuthWrapper";
import AcceptInviteForm from "./AcceptInviteForm";

const Page = () => {
  return (
    <AuthWrapper pathname="accept-invite">
      <AcceptInviteForm />
    </AuthWrapper>
  );
};

export default Page;
