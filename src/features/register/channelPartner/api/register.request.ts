import type { DropdownOption } from "@/shared/components/AsyncDropdown/AsyncDropdown";

export interface ChannelPartnerRegistrationRequest {
  Name: string;
  IsTermsAccepted?: boolean;
  ChannelPartnerId: string | null;
  Uniquekey: string;
  DateOfBirth: string | null;
  WebsiteURL: string | '';
  CompanyName: string | '';
  FirmsType: string | '';
  Designation: string | '';
  Type: string | '';
  CompanyType: string | '';
  MobileNumberCountryCode: string | '';
  MobileNumber: string | '';
  AlternativeMobileNumber: string | null;
  EmailId: string | '';
  AadharCardNumber: string;
  PanNumber: string | '';
  PanCardURL: File | null;
  AadharCardURL: File | null;
  GSTNumber: string | '';
  GSTCertificateURL: File | null;
  RERANumber: string | '';
  IsRERANumber: string | null;
  Speciality: string | null;
  OfficeAddress: string | '';
  CountryMasterId?: number | 0;
  DistrictMasterId?: number | 0;
  StateMasterId?: number | 0;
  CityMasterId?: number | 0;
  VillageMasterId?: number | 0;
  PrimaryProjectPortfolioId: number | null;
  SecondaryProjectPortfolioId: string | null;
  PrimaryProject: DropdownOption | null;
  SecondaryProject: DropdownOption[] | null;
  AOPFromDate: string | null;
  AOPToDate: string | null;
  AOPDocumentURL: File | null;
  OTP: string
}
