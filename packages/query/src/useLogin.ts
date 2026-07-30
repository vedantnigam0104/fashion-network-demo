import { useMutation } from '@tanstack/react-query';
import { loginApi } from '../../api/src/auth';

export const useLogin = () => {
  return useMutation({
    mutationFn: ({
      userName,
      password,
      rememberme,
    }: {
      userName: string;
      password: string;
      rememberme: boolean;
    }) => loginApi(userName, password, rememberme),
  });
};

export default useLogin;
