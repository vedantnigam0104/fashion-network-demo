import { useAuth } from '@/src/context/auth-context';
import { useLogin, useSignUp } from '@shared/query';
import { Button } from '@shared/ui/Button';
import { Spinner } from '@shared/ui/Spinner';
import { commonAuthMessages } from '@shared/ui/constants/common-auth-messages';
import { googleOauth } from '@shared/ui/constants/global-const';
import { type AuthDialog } from '@shared/ui/constants/types';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { VscChromeClose } from 'react-icons/vsc';
import { type SignUpResponse } from '../../../../../packages/api/src/auth';
import { redirect } from 'next/navigation';
import Cookies from 'js-cookie';

interface MyModalProps {
  onClose: () => void;
  onSwitch: (mode: AuthDialog) => void;
  isOpen: boolean;
  mainTitle?: string;
  titleDescription?: string;
  emailPlaceholder?: string;
  passwordPlaceholder?: string;
  buttonText?: string;
  isLogin?: boolean;
}

const LoginModal: React.FC<MyModalProps> = ({
  onClose,
  onSwitch,
  mainTitle,
  titleDescription,
  emailPlaceholder,
  passwordPlaceholder,
  buttonText,
  isLogin = false,
  isOpen,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState<{ email: boolean; password: boolean }>(
    {
      email: false,
      password: false,
    },
  );
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { loginUser } = useAuth();
  const signUpMutation = useSignUp();
  const loginMutation = useLogin();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const validateField = (name: 'email' | 'password', value: string) => {
    let error = '';

    if (name === 'email') {
      if (!value) {
        error = 'Email is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = 'Invalid email format.';
      }
    }

    if (name === 'password') {
      if (!value) {
        error = 'Password is required.';
      } else if (!isLogin) {
        if (value.length < 8 || value.length > 20) {
          error = 'Password should be 8 to 20 characters long.';
        } else if (
          !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@!%*?&#])[A-Za-z\d$@!%*?&#]{8,20}$/.test(
            value,
          )
        ) {
          error =
            'Password must contain at least 1 capital, 1 small, 1 numeric, and 1 special character ($, @, !, %, *, ?, &, #).';
        } else if (/\s/.test(value)) {
          error = 'Blank spaces are not allowed in password.';
        }
      }
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (name: 'email' | 'password', value: string) => {
    if (name === 'email') {
      setEmail(value);
    }
    if (name === 'password') {
      setPassword(value);
    }
    validateField(name, value);
  };

  const isFormValid = !errors.email && !errors.password && email && password;

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (isLogin) {
      onLogin();
    } else {
      onRegister();
    }
  };

  const onLogin = () => {
    if (!isFormValid) {
      return;
    }
    setLoading(true);
    loginMutation.mutate(
      {
        userName: email,
        password,
        rememberme: false,
      },
      {
        onSuccess: (res: any) => {
          setLoading(false);

          const token = res?.result?.accessToken;
          if (res?.success && token) {
            Cookies.set('access_token', token, {
              sameSite: 'lax',
              secure: true,
              path: '/',
            });

            onSwitch(null);
            loginUser(res);

            window.location.href = '/home';
            return;
          }

          setErrorMsg(
            res?.result?.debugMessage ||
              res?.message ||
              commonAuthMessages.login.invalidUsernamePassowrd,
          );
        },
        onError: () => {
          setLoading(false);
          setErrorMsg(commonAuthMessages.login.checkCredentials);
        },
      },
    );
  };

  const onRegister = () => {
    const isBusinessAccount = false;
    const emailOrPhone = email;

    if (!isFormValid) {
      return;
    }

    setErrorMsg('');
    setLoading(true);
    signUpMutation.mutate(
      {
        emailOrPhone,
        password,
        inviteCode: '12345',
        isBusinessAccount,
      },
      {
        onSuccess: (res: SignUpResponse) => {
          setLoading(false);
          if (res.success && res.result?.accessToken) {
            if (res.message === commonAuthMessages.registration.success) {
              onSwitch('success');
            }
          } else {
            setErrorMsg(
              res.result?.message || commonAuthMessages.login.checkCredentials,
            );
          }
        },
        onError: () => {
          setLoading(false);
          setErrorMsg(commonAuthMessages.login.checkCredentials);
        },
      },
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative h-full w-full overflow-y-auto rounded-lg bg-white shadow-lg dark:bg-[#242526] sm:h-auto sm:max-w-[480px] sm:rounded-lg">
        <div className="px-6 py-3">
          {/* Close button */}
          <button
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            onClick={onClose}>
            <VscChromeClose size={22} />
          </button>

          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            {mainTitle}
          </h2>
          <p className="text-base font-medium text-gray-400 dark:text-gray-300">
            {titleDescription}
          </p>
        </div>
        <div className="my-2">
          <hr className="w-full border-t border-gray-300" />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6">
            {/* Email */}
            <input
              type="text"
              placeholder={emailPlaceholder}
              value={email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
              className={`mb-6 w-full rounded-md border p-3 focus:outline-none dark:border-gray-200 dark:bg-[#242526] ${
                touched.email && errors.email ? 'border-red-500' : ''
              }`}
            />
            {touched.email && errors.email && (
              <p className="mb-4 text-sm text-red-500">{errors.email}</p>
            )}

            {/* Password */}
            <div className="relative mb-2">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder={passwordPlaceholder}
                value={password}
                onChange={(e) => handleChange('password', e.target.value)}
                onBlur={() =>
                  setTouched((prev) => ({ ...prev, password: true }))
                }
                className={`w-full rounded-md border p-3 focus:outline-none dark:border-gray-200 dark:bg-[#242526] ${touched.password && errors.password ? 'border-red-500' : ''}`}
              />

              <span
                className="absolute right-3 top-3 cursor-pointer text-gray-500 hover:text-gray-700"
                onClick={() => setShowPassword((prev) => !prev)}>
                {showPassword ? (
                  <AiOutlineEyeInvisible size={22} />
                ) : (
                  <AiOutlineEye size={22} />
                )}
              </span>
            </div>
            {touched.password && errors.password && (
              <p className="mb-4 text-sm text-red-500">{errors.password}</p>
            )}

            {errorMsg && (
              <p className="mb-4 text-sm text-red-500">{errorMsg}</p>
            )}
            {isLogin && (
              <div className="mb-4 text-right">
                <button
                  type="button"
                  className="text-sm font-semibold hover:underline"
                  onClick={() => onSwitch('forgot')}>
                  Forgot Password?
                </button>
              </div>
            )}

            {/* Submit Button */}
            <Button
              onSubmit={handleSubmit}
              disabled={!isFormValid || loading}
              className={`mt-4 h-[50px] w-full transition-colors ${loading ? 'cursor-not-allowed bg-gray-400 text-gray-200' : ''} ${
                isFormValid
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'cursor-not-allowed bg-gray-400 text-gray-200'
              }`}>
              {loading ? (
                <Spinner size="lg" color="white" speed="normal" />
              ) : (
                buttonText
              )}
            </Button>

            {/* Divider */}
            <div className="my-6 flex items-center">
              <div className="h-px flex-1 bg-gray-300"></div>
              <span className="px-3 text-sm">OR</span>
              <div className="h-px flex-1 bg-gray-300"></div>
            </div>

            {/* Google Login */}
            <button
              onClick={() => window.open(googleOauth, '_self')}
              className="flex w-full items-center justify-center space-x-2 rounded-full border border-gray-300 py-3 hover:bg-gray-50 dark:hover:bg-[#242526]">
              <Image
                src="https://www.svgrepo.com/show/355037/google.svg"
                alt="Google"
                className="h-5 w-5"
                width={30}
                height={30}
              />
              <span>Continue with Google</span>
            </button>

            {/* Footer */}
            <p className="mt-6 text-center text-sm">
              By Clicking Join & Continue, You Agree{' '}
              <a href="#" className="font-semibold">
                THREADWIRE User Agreement
              </a>
              ,{' '}
              <a href="#" className="font-semibold">
                Privacy & Cookie Policy
              </a>
              .
            </p>
            <p className="mt-4 text-center text-sm">
              {isLogin ? 'New to THREADWIRE ? ' : 'Already a member ? '}
              <button
                type="button"
                onClick={() => {
                  setEmail('');
                  setPassword('');
                  setErrors({});
                  onSwitch(isLogin ? 'register' : 'login');
                }}
                className="font-semibold text-black underline dark:text-white">
                {isLogin ? 'Join Now' : 'Log In'}
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
