import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full text-center">
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">Forgot password?</h1>
        <p className="text-gray-500 mb-6">Password reset flow can be implemented here (e.g. email link).</p>
        <Link to="/login" className="text-[#22c55e] font-medium hover:underline">Back to Login</Link>
      </div>
    </div>
  );
}
