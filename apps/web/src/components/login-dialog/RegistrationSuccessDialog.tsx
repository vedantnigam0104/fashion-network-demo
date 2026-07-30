import { CustomDialog } from '@shared/ui/CustomDialog';

interface RegistrationSuccessDialogProps {
  isOpen: boolean;
  onClose: (reason?: 'close' | 'login') => void;
}

const RegistrationSuccessDialog = ({
  isOpen,
  onClose,
}: RegistrationSuccessDialogProps) => {
  return (
    <CustomDialog
      isOpen={isOpen}
      onClose={onClose}
      header="Thank you for signing up on TRENDSAPIO!">
      <div className="mt-3 flex flex-col items-center justify-center gap-4">
        <div className="text-sm text-gray-600 dark:text-gray-300">
          We will send you an email notification when your account is approved
          within 24-48 hours.
        </div>
        <div>
          <button
            onClick={() => window.open('mailto:support@trendsapio.com')}
            className="rounded-full bg-red-600 px-6 py-2 text-white hover:bg-red-700">
            Contact
          </button>
        </div>
        <div className="text-sm">
          Already a member ?{' '}
          <span
            className="hover:cursor-pointer"
            onClick={() => onClose('login')}>
            Log In
          </span>
        </div>
      </div>
    </CustomDialog>
  );
};

export default RegistrationSuccessDialog;
