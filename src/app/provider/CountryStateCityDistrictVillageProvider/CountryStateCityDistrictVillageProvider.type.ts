export interface CountryStateCityDistrictVillageData {
    CountryMasterId: number
    CountryName: string
    StateMasterId: number
    StateName: string
    GSTStateCode: string
    CountryMasterIdRef: number
    DistrictMasterId: number
    DistrictName: string
    StateMasterIdRef: number
    CityMasterId: number
    CityName: string
    DistrictMasterIdRef: number
    WardMasterId: number
    WardName: string
    VillageMasterId: number
    VillageName: string
    CityMasterIdRef: number
}

export interface CountryStateCityDistrictVillageDataWrapper {
    CountryStateCityDistrictVillageData: CountryStateCityDistrictVillageData[];
}

export type CountryStateCityDistrictVillageListResponse = CountryStateCityDistrictVillageDataWrapper[];
