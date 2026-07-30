import { useMutation } from '@tanstack/react-query';
import {
  changeResetPasswordApi,
  confirmOtpApi,
  forgotPasswordApi,
  type ChangeResetPasswordResponse,
  type ConfirmOtpResponse,
  type ForgotPasswordResponse,
} from '../../api/src/auth';

export const useForgotPassword = () => {
  return useMutation<ForgotPasswordResponse, Error, string>({
    mutationFn: (emailOrMobile: string) => forgotPasswordApi(emailOrMobile),
  });
};

export const useConfirmOtp = () => {
  return useMutation<
    ConfirmOtpResponse,
    Error,
    { username: string; otp: string }
  >({
    mutationFn: ({ username, otp }) => confirmOtpApi(username, otp),
  });
};

export const useChangeResetPassword = () => {
  return useMutation<
    ChangeResetPasswordResponse,
    Error,
    { resetToken: string; newPassword: string }
  >({
    mutationFn: ({ resetToken, newPassword }) =>
      changeResetPasswordApi(resetToken, newPassword),
  });
};
