import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
};

export default function ContactUsPage() {
  return (
    <div className="w-full">
      <section className="flex min-h-[70vh] w-full items-center justify-center bg-background px-4">
        <h1 className="sr-only">Contact Trendsapio Support</h1>
        <div className="text-center">
          <p className="text-[20px] font-normal leading-[28px] text-muted-foreground">
            For help &amp; support, please reach out us at
          </p>
          <a
            href="mailto:support@trendsapio.com"
            className="mt-4 block text-[28px] font-medium leading-tight tracking-[-0.01em] text-foreground hover:underline md:text-[44px]">
            support@trendsapio.com
          </a>
        </div>
      </section>
    </div>
  );
}
