
import { useState } from 'react';
import { Link } from 'react-router-dom';

import AuthLayout from '@/components/auth/AuthLayout';
import { Button } from '@/components/ui/button';

import { forgotPassword } from '@/services/authService';

const ForgotPassword = () => {

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await forgotPassword(email);

      alert('Password reset link sent to your email');

      setEmail('');

    } catch (error) {

      alert(
        error.response?.data?.message ||
        'Failed to send reset link'
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <AuthLayout
      title='Forgot Password'
      subtitle='Enter your email to receive a password reset link'
    >

      <form
        onSubmit={handleSubmit}
        className='space-y-4 w-full'
      >

        <div>

          <input
            type='email'
            placeholder='Email Address'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm outline-none transition-all duration-200 focus:bg-white focus:border-green-500 focus:ring-4 focus:ring-green-500/10 font-medium'
            required
          />

        </div>

        <div className='pt-2'>

          <Button
            type='submit'
            disabled={loading}
            className='w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-sm h-12 rounded-xl shadow-md shadow-green-600/10 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 cursor-pointer'
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </Button>

        </div>

        <div className='text-center pt-2'>

          <Link
            to='/login'
            className='text-sm text-green-600 hover:text-green-700 font-semibold'
          >
            Back to Login
          </Link>

        </div>

      </form>

    </AuthLayout>
  );
};

export default ForgotPassword;

