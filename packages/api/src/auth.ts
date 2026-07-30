import AxiosInstance from './axiosInstance';
import { ApiConstants } from './endpoints';

export interface LoginResponse {
  success: boolean;
  result?: {
    accessToken?: string;
    userDetails?: any;
    debugMessage?: string;
  };
  message?: string;
}

export interface SignUpResponse {
  success: boolean;
  result?: {
    accessToken?: string;
    tokenType?: string;
    userId?: string;
    id?: number;
    verificationRequired?: boolean;
    otpSent?: boolean;
    emailId?: string;
    message: string;
    debugMessage?: string;
  };
  message?: string;
}

export interface ForgotPasswordRequest {
  emailOrMobile: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  result: {
    userId: string;
    otpSent: boolean;
  };
}

export interface ConfirmOtpRequest {
  username: string;
  otp: string;
}

export interface ConfirmOtpResponse {
  success: boolean;
  resetToken: string;
  message?: string;
}

export interface ChangeResetPasswordRequest {
  resetToken: string;
  newPassword: string;
}

export interface ChangeResetPasswordResponse {
  success: boolean;
  message: string;
}

export const loginApi = async (
  userName: string,
  password: string,
  rememberme: boolean,
): Promise<LoginResponse> => {
  const { data } = await AxiosInstance.post(ApiConstants.loginPath, {
    userName,
    password,
    rememberme,
  });
  return data;
};

export const signUpApi = async (
  emailOrPhone: string,
  password: string,
  inviteCode: string,
  isBusinessAccount: boolean,
): Promise<SignUpResponse> => {
  const { data } = await AxiosInstance.post(ApiConstants.signUpPath, {
    emailOrPhone,
    password,
    inviteCode,
    isBusinessAccount,
  });
  return data;
};

export const forgotPasswordApi = async (
  emailOrMobile: string,
): Promise<ForgotPasswordResponse> => {
  const { data } = await AxiosInstance.post(ApiConstants.forgotPassword, {
    emailOrMobile,
  });
  return data;
};

export const confirmOtpApi = async (
  username: string,
  otp: string,
): Promise<ConfirmOtpResponse> => {
  const { data } = await AxiosInstance.post(ApiConstants.confirmOtp, {
    username,
    otp,
  });
  return data;
};

export const changeResetPasswordApi = async (
  resetToken: string,
  newPassword: string,
): Promise<ChangeResetPasswordResponse> => {
  const { data } = await AxiosInstance.post(
    ApiConstants.changeResetPassword,
    {
      newPassword,
    },
    {
      headers: {
        Authorization: `Bearer ${resetToken}`,
        'Content-Type': 'application/json',
      },
    },
  );
  return data;
};

export interface LogoutResponse {
  success: boolean;
  message?: string;
}

export const logoutApi = async (): Promise<LogoutResponse> => {
  const { data } = await AxiosInstance.get<LogoutResponse>(
    ApiConstants.logoutUser,
  );
  return data;
};
