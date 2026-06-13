import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import AuthLayout from "../components/auth/AuthLayout";
import SignupForm from "../components/auth/SignupForm";
import GoogleSignIn from "../components/auth/GoogleSignIn";

export default function SignupPage() {
  const { user, loading } = useAuth();

  if (!loading && user) {
    return <Navigate to="/chat" replace />;
  }

  return (
    <AuthLayout>
      <SignupForm />

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-700" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-gray-900 px-4 text-gray-500">or</span>
        </div>
      </div>

      <GoogleSignIn />
    </AuthLayout>
  );
}
