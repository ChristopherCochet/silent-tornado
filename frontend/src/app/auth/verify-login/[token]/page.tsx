import PasswordlessVerifyLogin from "./VerifyLogin";

export default async function VerifyLoginToken({ params }) {
  const { token } = params;

  return <PasswordlessVerifyLogin token={token} />;
}
