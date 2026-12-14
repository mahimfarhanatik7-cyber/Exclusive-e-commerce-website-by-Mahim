import AuthShell from "@/components/auth/AuthShell";
import RedirectIfAuthed from "@/components/auth/RedirectIfAuthed";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata = { title: "Sign Up | Exclusive" };

export default function SignUpPage() {
  return (
    <AuthShell>
      <RedirectIfAuthed />
      <SignUpForm />
    </AuthShell>
  );
}