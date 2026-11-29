import AuthShell from "@/components/auth/AuthShell";
import SignInForm from "@/components/auth/SignInForm";

export const metadata = { title: "Sign In | PizzaHub" };

export default function LoginPage() {
  return (
    <AuthShell mode="signin">
      <SignInForm />
    </AuthShell>
  );
}