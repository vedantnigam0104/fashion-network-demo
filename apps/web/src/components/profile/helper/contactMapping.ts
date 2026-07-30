import { countries } from '@shared/ui/constants/countries';

export interface ContactCardForm {
  profileUrl: string;
  addressLine: string;
  country: string;
  state: string;
  city: string;
  zipCode: string;
  email: string;
  phoneCountry: string; // countries[].name
  phoneNumber: string; // digits only
  userId: number;
}

export const findCountryByIso2 = (iso2?: string) =>
  iso2
    ? countries.find((c) => c.code.toUpperCase() === iso2.toUpperCase())
    : undefined;

export const toContactInitialData = (
  userData?: any,
  profileUrlBuilder?: (handle?: string) => string,
): ContactCardForm => {
  const bcd =
    userData?.profileData?.BusinessContactDetails?.[0] ||
    userData?.BusinessContactDetails?.[0] ||
    {};

  const iso2 = bcd?.iso2 as string | undefined;
  const countryByIso = findCountryByIso2(iso2);

  return {
    profileUrl: profileUrlBuilder?.(userData?.userName) ?? '',
    addressLine: bcd?.businessAddress || '',
    country: bcd?.country || countryByIso?.name || '',
    state: bcd?.state || '',
    city: bcd?.city || '',
    zipCode: bcd?.zipCode || '',
    email: bcd?.emailAddress || '',
    phoneCountry: countryByIso?.name || bcd?.country || '',
    phoneNumber: bcd?.phoneNumber || '',
    userId: userData?.userId || '',
  };
};

export const toBusinessContactPatch = (form: ContactCardForm) => {
  const countryObj = countries.find((c) => c.name === form.phoneCountry);
  const iso2 = countryObj?.code || '';
  const dialCode = countryObj?.dialCode || '';

  return [
    {
      op: 'replace',
      path: '/profileData/BusinessContactDetails',
      value: [
        {
          businessAddress: form.addressLine,
          state: form.state,
          country: form.country,
          city: form.city,
          zipCode: form.zipCode,
          emailAddress: form.email,
          phoneNumber: form.phoneNumber, // already validated as 10 digits in dialog
          iso2,
          dialCode,
        },
      ],
    },
  ];
};
