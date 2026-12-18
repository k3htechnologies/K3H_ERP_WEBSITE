import type { DropdownOption } from "@/shared/components/AsyncDropdown/AsyncDropdown";

export interface RedevelopmentMainRequest {
    UniqueKey: string;
    Name: string;
    MobileNumberCountryCode: string;
    MobileNumber: string;
    ProjectRedevelopmentId: number | 0;
    Uniquekey: string | null;
    BuildingName: string;
    BuildingAddress: string | null;
    CountryMasterId: number | 0;
    StateMasterId: number | 0;
    DistrictMasterId: number | 0;
    CityMasterId: number | 0;
    PinCode: string | null;
    PlotNumberCtsnumberSurveyNumberSubdivisionNumber: string | null;
    WardNumberZone: string | null;
    TotalPlotAreaSqM: string | "";
    YearOfOriginalConstruction: string;
    ExistingBuildingType: string | null;
    NumberOfExistingFloors: number | 0;
    TotalNumberExistingFlatsUnits: number | 0;
    IdentificationLocation: string | null;
    LatitudeLongitude: string | null;
    ContactPersonName: string | null;
    ContactPersonMobile: string | null;
    ContactPersonEmail: string | null;
    PercentageMemberInFavor: number | 0;
    TypeOfLandTenure: string | null;
    PlotShape: string | '';
    Frontage: string | null;
    PlotDepth: number | 0;
    RoadWidth: string | '';
    NumberOfExistingBuildingsWings: number | 0;
    NumberOfFloorsPerWing: number | 0;
    TotalBuildUpArea: number | 0;
    TotalCarpetArea: number | 0;
    TotalCommonArea: number | 0;
    IsLiftAvailable: boolean;
    IsFireSafetyProvisionPresent: boolean;
    IsPlotUnderLitigationStay: boolean;
    ConstructionType: string;
    Remarks: string | '';
    Photo: File | null;
    IsConveyanceDeed: boolean;

    // NewFields:-
    CategoryType: string | '';
    Amount: number | 0;
    PurchaseStartDate: string | null;
    PurchaseEndDate: string | null;
    EmdAmount: number | 0;
    TenderPhoto: File | null;

    // 
    NumberOfResidentialUnits: number | 0;
    NumberOfCommercialUnits: number | 0;
    TotalNumberOfUnits: number | 0;
    AreaUtilizedByResidentialUnits: number | 0;
    AreaUtilizedByCommercialUnits: number | 0;
    AreaUtilizedByUnits: number | 0;

    EmployeeId: DropdownOption | null;
    Department: string | null;
    Designation: string | null;
    PersonalMobileNumber: string | null;

}