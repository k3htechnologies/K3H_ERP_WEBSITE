export interface vendorRegisterRequest {
    VendorId: string;
    UniqueKey: string;
    Name: string;
    VendorType: string;
    VendorName: string;
    CompanyName: string;
    MobileNumberCountryCode: string;
    MobileNumber: string;
    EmailId?: string;
    CompanyType: string;
    OwnershipType: string
    VendorBusinessType: string
    Address: string | ''
    CountryMasterId?: string;
    DistrictMasterId?: string;
    StateMasterId?: string;
    CityMasterId?: string;
    VillageMasterId?: string;
    PANCardNumber: string;
    PanCardURL: File | null;
    GSTNumber: string;
    GSTCertificateURL: File | null;
    AadharCardNumber: string;
    AadharCardURL: File | null;
    AvailableMaterialList: string | ''
    AvailableContractList: string | ''
    ClientRegistrationId: number | 0
}