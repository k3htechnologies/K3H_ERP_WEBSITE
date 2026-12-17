export interface RedevelopmentLandRequest {

    Name: string | "",
    MobileNumberCountryCode: string;
    MobileNumber: string;
    // New right keys are below:-
    ProjectLandId: number | 0;
    Uniquekey: string | null;
    LandOwnerName: string | null;
    LandAddress: string | null;
    CountryMasterId: string | "";
    StateMasterId: string | "";
    DistrictMasterId: string | "";
    CityMasterId: string | "";
    PinCode: string | "";
    PlotNumberCtsnumberSurveyNumberSubdivisionNumber: string | null;
    WardNumberZone: string | null;
    TotalPlotAreaSqM: number | 0;
    IdentificationLocation: string | null;
    LatitudeLongitude: string | null;
    ContactPersonName: string | null;
    ContactPersonMobile: string | null;
    ContactPersonEmail: string | null;
    IsAnyPowerofAttorneyInvolved: boolean;
    IsFencingBoundaryWallPresent: boolean;
    PlotShape: string | '';
    Frontage: string | null;
    PlotDepth: number | 0;
    RoadWidth: string | '';
    SoilType: string | '';
    ExistingGroundCondition: string | '';
    IsLandConvertedToNonAgricultural: boolean;
    IsAccessRoadAvailable: boolean;
    IsElectricityConnectionNearby: boolean;
    IsUnderLitigationOrStayOrder: boolean;
    Is712Available: boolean;
    FSIPermissible: boolean;
    WaterSupplyAvailable: string | '';
    SurroundingLandUse: string | '';
    TypeOfLandTenureType: string | null;
    LandOwnershipType: string | '';
    DistanceFromNearestTownKM: number | 0;
    DistanceFromHighwayKM: number | 0;
    DistanceFromRailwayStationKM: number | 0;
    DistanceFromAirportKM: number | 0;
    TotalNumberOfTreesonSite: number | 0;
    Photo: File | null;
    Remark: string | "";
    ClientRegistrationId: number | 0;

}