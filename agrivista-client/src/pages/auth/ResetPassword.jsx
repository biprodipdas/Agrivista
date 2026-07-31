
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import AuthLayout from '@/components/auth/AuthLayout';
import { Button } from '@/components/ui/button';

import { resetPassword } from '@/services/authService';

const ResetPassword = () => {

  const { token } = useParams();

  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    try {

      setLoading(true);

      await resetPassword(token, password);

      alert('Password updated successfully');

      navigate('/login');

    } catch (error) {

      alert(
        error.response?.data?.message ||
        'Password reset failed'
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <AuthLayout
      title='Reset Password'
      subtitle='Enter your new password'
    >

      <form
        onSubmit={handleSubmit}
        className='space-y-4 w-full'
      >

        <div>

          <input
            type='password'
            placeholder='New Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm outline-none transition-all duration-200 focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 font-medium'
            required
          />

        </div>

        <div>

          <input
            type='password'
            placeholder='Confirm Password'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className='w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm outline-none transition-all duration-200 focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 font-medium'
            required
          />

        </div>

        <div className='pt-2'>

          <Button
            type='submit'
            disabled={loading}
            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm h-12 rounded-xl shadow-md shadow-blue-600/10 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 cursor-pointer'
          >
            {loading ? 'Updating...' : 'Update Password'}
          </Button>

        </div>

      </form>

    </AuthLayout>
  );
};

export default ResetPassword;

