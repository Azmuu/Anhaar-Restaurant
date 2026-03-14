import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex font-sans">
      {/* Left: form */}
      <div className="w-full md:w-[55%] lg:w-[50%] flex flex-col justify-center px-8 md:px-12 lg:px-16 bg-white">
        <div className="max-w-md mx-auto w-full">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-[#22c55e] font-bold text-lg">
              AR
            </div>
            <div>
              <span className="font-bold text-slate-900 text-xl">ANHAAR</span>
              <span className="block text-slate-600 text-sm -mt-0.5">RESTAURANT</span>
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-amber-800 mb-2">
            Your Hunger Stops Here
          </h1>
          <p className="text-gray-500 mb-8">Login to get your favourites fast</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="text-red-600 text-sm bg-red-50 px-3 py-2 rounded-lg">{error}</div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email id"
                className="w-full border-0 border-b-2 border-gray-300 focus:border-[#22c55e] focus:ring-0 py-2 outline-none transition-colors"
                required
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <Link to="/forgot-password" className="text-sm text-gray-500 hover:text-[#22c55e]">
                  Forgot password?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full border-0 border-b-2 border-gray-300 focus:border-[#22c55e] focus:ring-0 py-2 outline-none transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 shadow-md disabled:opacity-70 transition-all"
            >
              Log in
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm text-gray-500">OR</span>
            </div>
          </div>

          <p className="text-center text-gray-600">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-medium text-amber-600 hover:text-[#22c55e]">
              Register
            </Link>
          </p>
        </div>
      </div>

      {/* Right: food imagery */}
      <div className="hidden md:flex md:w-[45%] lg:w-[50%] relative overflow-hidden bg-slate-100">
        <div className="absolute inset-0 flex flex-col justify-between p-6">
          <div className="h-[33%] rounded-2xl overflow-hidden shadow-lg bg-amber-100">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"
              alt="Burger"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-[33%] rounded-2xl overflow-hidden shadow-lg bg-amber-100">
            <img
              src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80"
              alt="Fries"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-[33%] rounded-2xl overflow-hidden shadow-lg bg-amber-100">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"
              alt="Pizza"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-white rounded-r-full shadow-lg" style={{ clipPath: 'ellipse(80% 50% at 0% 50%)' }} />
      </div>
    </div>
  );
}
