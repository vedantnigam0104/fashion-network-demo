import {
  useChangeResetPassword,
  useConfirmOtp,
  useForgotPassword,
} from '@shared/query';
import { Button } from '@shared/ui/Button';
import { type AuthDialog } from '@shared/ui/constants/types';
import { useRef, useState } from 'react';
import { VscChromeClose, VscEye, VscEyeClosed } from 'react-icons/vsc';

interface ForgotPasswordDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitch: (mode: AuthDialog) => void;
}

const ForgotPasswordDialog: React.FC<ForgotPasswordDialogProps> = ({
  isOpen,
  onClose,
  onSwitch,
}) => {
  const [step, setStep] = useState<
    'email' | 'otp' | 'reset-password' | 'success'
  >('email');
  const [email, setEmail] = useState('');
  const [userId, setUserId] = useState(''); // Store userId from forgot password response
  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // React Query mutations
  const forgotPasswordMutation = useForgotPassword();
  const confirmOtpMutation = useConfirmOtp();
  const changeResetPasswordMutation = useChangeResetPassword();

  if (!isOpen) {
    return null;
  }

  // Email validation function
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateEmailInput = (): boolean => {
    if (!email) {
      setError('Email is required');
      return false;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return false;
    }

    return true;
  };

  const handleSendOtp = async () => {
    if (!validateEmailInput()) {
      return;
    }
    setError('');

    // Send email as emailOrMobile to the API
    forgotPasswordMutation.mutate(email, {
      onSuccess: (data) => {
        if (data.success && data.result.otpSent) {
          setUserId(data.result.userId);
          setStep('otp');
        } else if (data.success && !data.result.otpSent) {
          // Handle case where API returns success but OTP wasn't sent
          setError(data.message || 'OTP could not be sent. Please try again.');
        } else {
          setError(data.message || 'Failed to send OTP. Try again.');
        }
      },
      onError: (error) => {
        setError(error.message || 'Something went wrong.');
      },
    });
  };

  const handleResendOtp = async () => {
    setError('');

    forgotPasswordMutation.mutate(email, {
      onSuccess: (data) => {
        if (data.success && data.result.otpSent) {
          setUserId(data.result.userId);
          setOtp(['', '', '', '']);
          inputsRef.current.forEach((input) => {
            if (input) {
              input.value = '';
            }
          });
          inputsRef.current[0]?.focus();
        } else if (data.success && !data.result.otpSent) {
          setError(data.message || 'OTP could not be sent. Please try again.');
        } else {
          setError(data.message || 'Failed to resend OTP. Try again.');
        }
      },
      onError: (error) => {
        setError(error.message || 'Failed to resend OTP.');
      },
    });
  };

  const handleOtpChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
    if (!value && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 4);

    if (pastedData.length > 0) {
      const newOtp = ['', '', '', ''];
      for (let i = 0; i < Math.min(pastedData.length, 4); i++) {
        newOtp[i] = pastedData[i] || '';
      }
      setOtp(newOtp);

      const nextIndex = Math.min(pastedData.length, 3);
      inputsRef.current[nextIndex]?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length < 4) {
      setError('Enter the 4-digit OTP.');
      return;
    }
    setError('');

    confirmOtpMutation.mutate(
      { username: userId, otp: enteredOtp },
      {
        onSuccess: (data) => {
          if (data.success && data.resetToken) {
            setResetToken(data.resetToken);
            setStep('reset-password');
          } else {
            setError(data.message || 'Incorrect OTP. Please try again.');
          }
        },
        onError: (error) => {
          setError(error.message || 'Verification failed.');
        },
      },
    );
  };

  const validatePassword = () => {
    if (!password) {
      setError('Password is required');
      return false;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return false;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    return true;
  };

  const handleResetPassword = async () => {
    if (!validatePassword()) {
      return;
    }
    setError('');

    changeResetPasswordMutation.mutate(
      { resetToken, newPassword: password },
      {
        onSuccess: (data) => {
          if (data.success) {
            setStep('success');
          } else {
            setError(data.message || 'Failed to reset password. Try again.');
          }
        },
        onError: (error) => {
          setError(error.message || 'Something went wrong.');
        },
      },
    );
  };

  const handleClose = () => {
    // Reset all form data and mutations
    setStep('email');
    setEmail('');
    setUserId('');
    setOtp(['', '', '', '']);
    setPassword('');
    setConfirmPassword('');
    setResetToken('');
    setError('');
    setShowPassword(false);
    setShowConfirmPassword(false);

    // Reset mutations
    forgotPasswordMutation.reset();
    confirmOtpMutation.reset();
    changeResetPasswordMutation.reset();

    onClose();
  };

  const handleBackToLogin = () => {
    handleClose();
    onSwitch('login');
  };

  const isLoading =
    forgotPasswordMutation.isPending ||
    confirmOtpMutation.isPending ||
    changeResetPasswordMutation.isPending;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="relative min-h-[320px] w-full max-w-[480px] overflow-hidden rounded-lg bg-white shadow-lg dark:bg-[#242526]">
        <div className="flex h-full flex-col p-4 sm:p-6">
          <button
            className="absolute right-3 top-3 z-10 text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-gray-300 sm:right-4 sm:top-4"
            onClick={handleClose}>
            <VscChromeClose size={22} />
          </button>

          {step === 'email' && (
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-6">
                <h2 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white sm:text-2xl">
                  Forgot Password
                </h2>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-300 sm:text-base">
                  Enter your email to get a 4-digit OTP
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <input
                    type="email"
                    value={email}
                    placeholder="Enter your email"
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-md border border-gray-300 p-3 transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-[#1e1f20] dark:text-white"
                    disabled={isLoading}
                  />
                  <div className="mt-1 h-6">
                    {error && <p className="text-sm text-red-500">{error}</p>}
                  </div>
                </div>

                <Button
                  onClick={handleSendOtp}
                  disabled={isLoading}
                  className="h-[50px] w-full bg-blue-600 text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">
                  {forgotPasswordMutation.isPending ? 'Sending...' : 'Send OTP'}
                </Button>

                <p className="text-center text-sm">
                  <button
                    type="button"
                    onClick={() => onSwitch('login')}
                    className="font-semibold text-blue-600 underline transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    disabled={isLoading}>
                    Back to Login
                  </button>
                </p>
              </div>
            </div>
          )}

          {step === 'otp' && (
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-4 text-center">
                <h2 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white sm:text-2xl">
                  Please check your email
                </h2>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-300 sm:text-base">
                  Enter the 4-digit OTP sent to{' '}
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {email}
                  </span>
                </p>
              </div>

              <div className="flex flex-col items-center space-y-4">
                <div className="flex justify-center gap-3 sm:gap-4">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        inputsRef.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(e.target.value, index)}
                      onKeyDown={(e) => handleOtpKeyDown(e, index)}
                      onPaste={index === 0 ? handleOtpPaste : undefined}
                      className="h-12 w-12 rounded-lg border-2 border-gray-300 text-center text-lg font-semibold shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-gray-600 dark:bg-[#1e1f20] dark:text-white dark:focus:ring-blue-800 sm:h-14 sm:w-14"
                      disabled={isLoading}
                    />
                  ))}
                </div>

                <div className="h-6">
                  {error && (
                    <p className="text-center text-sm text-red-500">{error}</p>
                  )}
                </div>

                <Button
                  onClick={handleVerifyOtp}
                  disabled={isLoading}
                  className="h-[50px] w-full bg-blue-600 text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-[60%]">
                  {confirmOtpMutation.isPending ? 'Verifying...' : 'Verify OTP'}
                </Button>

                <p className="text-center text-sm">
                  Didn't get the code?{' '}
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={isLoading}
                    className="font-semibold text-blue-600 underline transition-colors hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50 dark:text-blue-400 dark:hover:text-blue-300">
                    {forgotPasswordMutation.isPending
                      ? 'Resending...'
                      : 'Resend'}
                  </button>
                </p>
              </div>
            </div>
          )}

          {step === 'reset-password' && (
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-6">
                <h2 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white sm:text-2xl">
                  Reset Password
                </h2>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-300 sm:text-base">
                  Enter your new password
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      placeholder="Enter new password"
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-md border border-gray-300 p-3 pr-10 transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-[#1e1f20] dark:text-white"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 transform text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                      {showPassword ? (
                        <VscEyeClosed size={20} />
                      ) : (
                        <VscEye size={20} />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      placeholder="Confirm new password"
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-md border border-gray-300 p-3 pr-10 transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-[#1e1f20] dark:text-white"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 transform text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                      {showConfirmPassword ? (
                        <VscEyeClosed size={20} />
                      ) : (
                        <VscEye size={20} />
                      )}
                    </button>
                  </div>
                  <div className="mt-1 h-6">
                    {error && <p className="text-sm text-red-500">{error}</p>}
                  </div>
                </div>

                <Button
                  onClick={handleResetPassword}
                  disabled={isLoading}
                  className="h-[50px] w-full bg-blue-600 text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">
                  {changeResetPasswordMutation.isPending
                    ? 'Resetting...'
                    : 'Reset Password'}
                </Button>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="mb-6">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                  <svg
                    className="h-8 w-8 text-green-600 dark:text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h2 className="mb-2 text-xl font-semibold text-gray-800 dark:text-white sm:text-2xl">
                  Password Reset Successful!
                </h2>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-300 sm:text-base">
                  Your password has been successfully reset. You can now login
                  with your new password.
                </p>
              </div>

              <Button
                onClick={handleBackToLogin}
                className="h-[50px] w-full bg-blue-600 text-white transition-all hover:bg-blue-700 sm:w-[60%]">
                Go to Login
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordDialog;
