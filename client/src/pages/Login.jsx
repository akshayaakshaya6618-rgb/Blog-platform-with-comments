import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { emailRules } from '../utils/validators';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import toast from 'react-hot-toast';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
  });

  const from = location.state?.from?.pathname || '/';

  const onSubmit = async (data) => {
    try {
      setSubmitting(true);
      await login(data.email, data.password);
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-dark-900 dark:text-white">Welcome Back</h2>
        <p className="text-sm text-dark-500 dark:text-dark-400 mt-1.5">
          Sign in to your account to continue writing and reading.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
            Email Address
          </label>
          <div className="relative">
            <HiOutlineMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
            <input
              type="email"
              {...register('email', emailRules)}
              placeholder="name@example.com"
              className={`w-full pl-11 pr-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border ${
                errors.email ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-dark-800 focus:ring-primary-500'
              } focus:ring-2 focus:border-transparent outline-none transition-all dark:text-white text-sm`}
            />
          </div>
          {errors.email && (
            <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 uppercase tracking-wider">
              Password
            </label>
            <NavLink to="#" className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline">
              Forgot password?
            </NavLink>
          </div>
          <div className="relative">
            <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('password', { required: 'Password is required' })}
              placeholder="••••••••"
              className={`w-full pl-11 pr-11 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border ${
                errors.password ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-dark-800 focus:ring-primary-500'
              } focus:ring-2 focus:border-transparent outline-none transition-all dark:text-white text-sm`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600"
            >
              {showPassword ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && (
            <span className="text-xs text-red-500 mt-1 block">{errors.password.message}</span>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full py-3 rounded-2xl flex items-center justify-center font-semibold text-sm shadow-md"
        >
          {submitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="text-center pt-2">
        <p className="text-xs text-dark-500 dark:text-dark-400">
          Don't have an account?{' '}
          <NavLink to="/register" className="font-semibold text-primary-600 dark:text-primary-400 hover:underline">
            Sign up
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
