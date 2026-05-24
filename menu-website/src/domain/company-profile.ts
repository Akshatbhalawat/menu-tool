export interface CompanyProfile {
  companyName: string;
  personName?: string;
  logo?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  website?: string;
  footerNote?: string;
}

export const emptyCompanyProfile = (): CompanyProfile => ({
  companyName: "",
  personName: "",
  logo: "",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  website: "",
  footerNote: ""
});

export const companyContactLine = (profile: CompanyProfile): string =>
  [profile.phone, profile.whatsapp, profile.email, profile.website].filter(Boolean).join(" | ");

export const personContactLine = (profile: CompanyProfile): string =>
  [profile.personName, profile.phone].filter(Boolean).join(" - ");
