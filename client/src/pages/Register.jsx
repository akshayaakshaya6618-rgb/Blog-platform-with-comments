import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { emailRules, passwordRules, nameRules, usernameRules, getPasswordStrength } from '../utils/validators';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser, HiOutlineEye, HiOutlineEyeOff, HiOutlineIdentification } from 'react-icons/hi';
import toast from 'react-hot-toast';

const Register = () => {
  const { register: signup } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [pwdValue, setPwdValue] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
  });

  const pwdStrength = getPasswordStrength(pwdValue);

  const onSubmit = async (data) => {
    try {
      setSubmitting(true);
      // Construct user payload matching registration expectations
      const payload = {
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        username: data.username.trim().toLowerCase(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
        avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${data.username}`,
        bio: '',
      };
      await signup(payload);
      navigate('/');
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-dark-900 dark:text-white">Create Account</h2>
        <p className="text-sm text-dark-500 dark:text-dark-400 mt-1.5">
          Join us and start sharing your ideas.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
              First Name
            </label>
            <input
              type="text"
              {...register('firstName', nameRules)}
              placeholder="John"
              className={`w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border ${
                errors.firstName ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-dark-800 focus:ring-primary-500'
              } focus:ring-2 focus:border-transparent outline-none transition-all dark:text-white text-sm`}
            />
            {errors.firstName && (
              <span className="text-[10px] text-red-500 mt-1 block">{errors.firstName.message}</span>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
              Last Name
            </label>
            <input
              type="text"
              {...register('lastName', nameRules)}
              placeholder="Doe"
              className={`w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border ${
                errors.lastName ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-dark-800 focus:ring-primary-500'
              } focus:ring-2 focus:border-transparent outline-none transition-all dark:text-white text-sm`}
            />
            {errors.lastName && (
              <span className="text-[10px] text-red-500 mt-1 block">{errors.lastName.message}</span>
            )}
          </div>
        </div>

        {/* Username */}
        <div>
          <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
            Username
          </label>
          <div className="relative">
            <HiOutlineUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
            <input
              type="text"
              {...register('username', usernameRules)}
              placeholder="johndoe12"
              className={`w-full pl-11 pr-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border ${
                errors.username ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 dark:border-dark-800 focus:ring-primary-500'
              } focus:ring-2 focus:border-transparent outline-none transition-all dark:text-white text-sm`}
            />
          </div>
          {errors.username && (
            <span className="text-xs text-red-500 mt-1 block">{errors.username.message}</span>
          )}
        </div>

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
          <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
            Password
          </label>
          <div className="relative">
            <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('password', {
                ...passwordRules,
                onChange: (e) => setPwdValue(e.target.value),
              })}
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

          {/* Password Strength Indicator */}
          {pwdValue && (
            <div className="mt-2 space-y-1.5">
              <div className="h-1 w-full bg-gray-200 dark:bg-dark-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${pwdStrength.color}`}
                  style={{ width: `${(pwdStrength.score / 6) * 100}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] font-semibold text-dark-500">
                <span>Password Strength</span>
                <span className={pwdStrength.score >= 5 ? 'text-emerald-500' : pwdStrength.score >= 3 ? 'text-amber-500' : 'text-red-500'}>
                  {pwdStrength.label}
                </span>
              </div>
            </div>
          )}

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
          {submitting ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <div className="text-center pt-2">
        <p className="text-xs text-dark-500 dark:text-dark-400">
          Already have an account?{' '}
          <NavLink to="/login" className="font-semibold text-primary-600 dark:text-primary-400 hover:underline">
            Sign in
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Register;
