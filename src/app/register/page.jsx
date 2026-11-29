import AuthShell from "@/components/auth/AuthShell";
import SignUpForm from "@/components/auth/SignUpForm";
export const metadata = { title: "Sign Up | PizzaHub" };
export default function RegisterPage() {
  return (
    <AuthShell mode="signup">
      <SignUpForm />
    </AuthShell>
  );
}
