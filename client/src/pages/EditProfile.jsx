import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import userService from '../services/user.service';
import { nameRules } from '../utils/validators';
import {
  HiOutlineUserCircle,
  HiOutlineIdentification,
  HiOutlineGlobeAlt,
  HiOutlineMap,
  HiOutlineLockClosed,
  HiOutlineSave,
  HiOutlineEye,
  HiOutlineEyeOff,
} from 'react-icons/hi';
import { FaTwitter, FaGithub } from 'react-icons/fa';
import toast from 'react-hot-toast';

const EditProfile = () => {
  const { user, updateUser } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [passwordSubmitting, setPasswordSubmitting] = useState(false);
  
  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);

  // Profile Form
  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: profileErrors },
  } = useForm({
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      bio: user?.bio || '',
      location: user?.location || '',
      website: user?.website || '',
      twitter: user?.twitter || '',
      github: user?.github || '',
      avatar: user?.avatar || '',
    },
  });

  // Password Form
  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    watch,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors },
  } = useForm();

  const handleProfileSubmit = async (data) => {
    try {
      setSubmitting(true);
      const { data: response } = await userService.update(user.id, data);
      updateUser(response.user);
      toast.success('Profile updated successfully!');
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to update profile';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handlePasswordSubmit = async (data) => {
    try {
      setPasswordSubmitting(true);
      await userService.update(user.id, {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      toast.success('Password changed successfully!');
      resetPasswordForm();
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to change password';
      toast.error(msg);
    } finally {
      setPasswordSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Edit Profile</h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-0.5">Update your personal information and profile settings.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card / Avatar Preview */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card p-6 text-center space-y-4 flex flex-col items-center">
            <img
              src={user?.avatar}
              alt={user?.username}
              className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-dark-800 shadow-md bg-primary-100"
            />
            <div>
              <h3 className="font-bold text-lg text-dark-900 dark:text-white">
                {user?.firstName} {user?.lastName}
              </h3>
              <p className="text-xs text-dark-500 dark:text-dark-400">@{user?.username}</p>
            </div>
            <div className="w-full text-xs text-dark-500 text-left bg-gray-50 dark:bg-dark-900/50 p-4 rounded-xl space-y-2 border border-gray-100 dark:border-dark-800/80">
              <p>Email: <span className="font-medium text-dark-800 dark:text-dark-200">{user?.email}</span></p>
              <p>Role: <span className="font-medium text-dark-800 dark:text-dark-200 capitalize">{user?.role}</span></p>
            </div>
          </div>
        </div>

        {/* Profile and Password Form Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile details */}
          <div className="card p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-dark-500 dark:text-dark-400 mb-6">
              Personal Information
            </h2>
            <form onSubmit={handleSubmitProfile(handleProfileSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                    First Name
                  </label>
                  <input
                    type="text"
                    {...registerProfile('firstName', nameRules)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                  />
                  {profileErrors.firstName && (
                    <span className="text-[10px] text-red-500 mt-1 block">{profileErrors.firstName.message}</span>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                    Last Name
                  </label>
                  <input
                    type="text"
                    {...registerProfile('lastName', nameRules)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                  />
                  {profileErrors.lastName && (
                    <span className="text-[10px] text-red-500 mt-1 block">{profileErrors.lastName.message}</span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                  Avatar Image URL
                </label>
                <div className="relative">
                  <HiOutlineUserCircle className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
                  <input
                    type="url"
                    {...registerProfile('avatar')}
                    placeholder="https://api.dicebear.com/..."
                    className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                  Bio / About You
                </label>
                <textarea
                  {...registerProfile('bio')}
                  placeholder="Tell your readers about yourself..."
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                    Website URL
                  </label>
                  <div className="relative">
                    <HiOutlineGlobeAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
                    <input
                      type="url"
                      {...registerProfile('website')}
                      placeholder="https://yourwebsite.com"
                      className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                    Location
                  </label>
                  <div className="relative">
                    <HiOutlineMap className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
                    <input
                      type="text"
                      {...registerProfile('location')}
                      placeholder="San Francisco, CA"
                      className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                    Twitter Handle
                  </label>
                  <div className="relative">
                    <FaTwitter className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
                    <input
                      type="text"
                      {...registerProfile('twitter')}
                      placeholder="username"
                      className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                    GitHub Handle
                  </label>
                  <div className="relative">
                    <FaGithub className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
                    <input
                      type="text"
                      {...registerProfile('github')}
                      placeholder="username"
                      className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary text-sm font-semibold flex items-center gap-1.5 py-2.5 px-5"
                >
                  <HiOutlineSave className="w-5 h-5" />
                  {submitting ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </form>
          </div>

          {/* Change password card */}
          <div className="card p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-dark-500 dark:text-dark-400 mb-6">
              Change Password
            </h2>
            <form onSubmit={handleSubmitPassword(handlePasswordSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                  Current Password
                </label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
                  <input
                    type={showCurrentPwd ? 'text' : 'password'}
                    {...registerPassword('currentPassword', { required: 'Current password is required' })}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-11 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPwd(!showCurrentPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600"
                  >
                    {showCurrentPwd ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                  </button>
                </div>
                {passwordErrors.currentPassword && (
                  <span className="text-xs text-red-500 mt-1 block">{passwordErrors.currentPassword.message}</span>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                  New Password
                </label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
                  <input
                    type={showNewPwd ? 'text' : 'password'}
                    {...registerPassword('newPassword', {
                      required: 'New password is required',
                      minLength: { value: 8, message: 'Password must be at least 8 characters' },
                    })}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-11 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPwd(!showNewPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600"
                  >
                    {showNewPwd ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                  </button>
                </div>
                {passwordErrors.newPassword && (
                  <span className="text-xs text-red-500 mt-1 block">{passwordErrors.newPassword.message}</span>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark-700 dark:text-dark-300 mb-1.5 uppercase tracking-wider">
                  Confirm New Password
                </label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
                  <input
                    type="password"
                    {...registerPassword('confirmPassword', {
                      required: 'Please confirm password',
                      validate: (val) => val === watch('newPassword') || 'Passwords do not match',
                    })}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white text-sm"
                  />
                </div>
                {passwordErrors.confirmPassword && (
                  <span className="text-xs text-red-500 mt-1 block">{passwordErrors.confirmPassword.message}</span>
                )}
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={passwordSubmitting}
                  className="btn-primary text-sm font-semibold flex items-center gap-1.5 py-2.5 px-5"
                >
                  <HiOutlineSave className="w-5 h-5" />
                  {passwordSubmitting ? 'Updating...' : 'Change Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
