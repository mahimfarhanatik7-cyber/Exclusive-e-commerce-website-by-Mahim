import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import RedirectIfAuthed from "@/components/auth/RedirectIfAuthed";

export const metadata = { title: "Log In | Exclusive" };

export default function LoginPage() {
  return (
    <AuthShell>
      <RedirectIfAuthed />
      <LoginForm />
    </AuthShell>
  );
}