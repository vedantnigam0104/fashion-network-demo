import { Dispatch, FC, SetStateAction } from 'react';
import Link from 'next/link';
import { Button } from '@shared/ui';
import { Plus } from 'lucide-react';
import { usePathname } from 'next/navigation';

const BottomNavbar: FC<{
  links: Record<string, any>[];
  setCreateOpen: Dispatch<SetStateAction<boolean>>;
}> = ({ links, setCreateOpen }) => {
  const path = usePathname();
  const isMessagesPage = path.includes('messenger');
  return (
    <>
      <div className="fixed right-5 top-96 z-20 lg:hidden">
        {!isMessagesPage && (
          <Button
            className="w-[34px] rounded-full"
            height="34px"
            onClick={() => setCreateOpen(true)}>
            <Plus size={22} />
          </Button>
        )}
      </div>
      <div className="fixed bottom-0 z-[40] h-[50px] w-full bg-white px-[10px] text-neutral-900 shadow-[0_2px_4px_rgba(0,0,0,0.2)] dark:bg-neutral-900 dark:text-neutral-100 dark:shadow-[0_2px_4px_rgba(0,0,0,0.6)] lg:hidden">
        <div className="text-inter flex h-full items-center justify-around text-[11px] font-medium md:gap-8">
          {links.map((item) => (
            <div key={item.name} className="cursor-pointer leading-6">
              <Link
                href={item.path}
                className="inline-block text-[#999999] dark:hover:text-white">
                {item.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default BottomNavbar;
