import { useMutation } from '@tanstack/react-query';
import { signUpApi } from '../../api/src/auth';

export const useSignUp = () => {
  return useMutation({
    mutationFn: ({
      emailOrPhone,
      password,
      inviteCode,
      isBusinessAccount,
    }: {
      emailOrPhone: string;
      password: string;
      inviteCode: string;
      isBusinessAccount: boolean;
    }) => signUpApi(emailOrPhone, password, inviteCode, isBusinessAccount),
  });
};

export default useSignUp;
