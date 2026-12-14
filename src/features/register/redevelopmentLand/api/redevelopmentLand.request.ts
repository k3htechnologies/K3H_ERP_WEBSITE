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
    PlotShape: string | null;
    Frontage: string | null;
    PlotDepth: number | 0;
    RoadWidth: string | null;
    SoilType: string | null;
    ExistingGroundCondition: string | null;
    IsLandConvertedToNonAgricultural: boolean;
    IsAccessRoadAvailable: boolean;
    IsElectricityConnectionNearby: boolean;
    IsUnderLitigationOrStayOrder: boolean;
    Is712Available: boolean;
    FSIPermissible: boolean;
    WaterSupplyAvailable: string | null;
    SurroundingLandUse: string | null;
    TypeOfLandTenureType: string | null;
    LandOwnershipType: string | null;
    DistanceFromNearestTownKM: number | 0;
    DistanceFromHighwayKM: number | 0;
    DistanceFromRailwayStationKM: number | 0;
    DistanceFromAirportKM: number | 0;
    TotalNumberOfTreesonSite: number | 0;
    // PhotoUrl: File | null;
    Photo: File | null;
    Remark: string | "";
    ClientRegistrationId: number | 0;

}