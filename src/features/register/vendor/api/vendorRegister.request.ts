export interface vendorRegisterRequest {

    // Basic Register comman fields are below:-
    VendorId: string;
    UniqueKey: string;

    Name: string;
    // Step-1
    VendorType: string;
    VendorName: string;
    CompanyName: string;
    MobileNumberCountryCode: string;
    MobileNumber: string;
    EmailId?: string;
    CompanyType: string;
    OwnershipType: string
    VendorBusinessType: string

    // STEP 2:-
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

    // MagicLinkUniquekey: string | null
    ClientRegistrationId: number | 0
}