import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { CountryStateCityDistrictVillageData, CountryStateCityDistrictVillageDataWrapper } from "./CountryStateCityDistrictVillageProvider.type";
import { useFetchCountryStateCityDistrictVillage } from "./useFetchCountryStateCityDistrictVillage";


export interface CountryStateCityDistrictVillageOption {
    id: number
    name: string
    gSTStateCode: string

}
interface CountryStateCityDistrictVillageContextValue {
    isLoading: boolean
    error: string | null

    countries: CountryStateCityDistrictVillageOption[]
    statesByCountryId: Record<number, CountryStateCityDistrictVillageOption[]>
    districtsByStateId: Record<number, CountryStateCityDistrictVillageOption[]>
    citiesByDistrictId: Record<number, CountryStateCityDistrictVillageOption[]>
    wardByDistrictId: Record<number, CountryStateCityDistrictVillageOption[]>
    villagesByCityId: Record<number, CountryStateCityDistrictVillageOption[]>
}

const EMPTY_MAPS: Omit<CountryStateCityDistrictVillageContextValue, "isLoading" | "error"> = {
    countries: [],
    statesByCountryId: {},
    districtsByStateId: {},
    citiesByDistrictId: {},
    wardByDistrictId: {},
    villagesByCityId: {},
};

const CountryStateCityDistrictVillageContext =
    createContext<CountryStateCityDistrictVillageContextValue | undefined>(
        undefined,
    )

export const CountryStateCityDistrictVillageProvider: React.FC<{ children: ReactNode }> = ({
    children,
}) => {

    const { data, loading, error } = useFetchCountryStateCityDistrictVillage();

    const maps = useMemo(() => {
        if (!data || data.length === 0) {
            return EMPTY_MAPS;
        }

        const raw = data as unknown;

        const list: CountryStateCityDistrictVillageData[] =
            Array.isArray(raw)

                ? ((raw[0] && Array.isArray((raw[0] as any).CountryStateCityDistrictVillageData))
                    ? (raw as CountryStateCityDistrictVillageDataWrapper[]).flatMap(w => w.CountryStateCityDistrictVillageData ?? [])

                    : (raw as CountryStateCityDistrictVillageData[]))

                : ((raw && (raw as any).CountryStateCityDistrictVillageData)
                    ? (raw as CountryStateCityDistrictVillageDataWrapper).CountryStateCityDistrictVillageData
                    : []);
        return buildLocationMaps(list);
    }, [data]);

    const contextValue = useMemo<CountryStateCityDistrictVillageContextValue>(
        () => ({
            isLoading: loading,
            error: error ? error.message : null,
            ...maps,
        }),
        [loading, error, maps],
    );

    return (
        <CountryStateCityDistrictVillageContext.Provider value={contextValue}>
            {children}
        </CountryStateCityDistrictVillageContext.Provider>
    )
}

function buildLocationMaps(list: CountryStateCityDistrictVillageData[]) {
    const countryMap = new Map<number, string>()
    const statesByCountryId: Record<number, CountryStateCityDistrictVillageOption[]> = {}
    const districtsByStateId: Record<number, CountryStateCityDistrictVillageOption[]> = {}
    const citiesByDistrictId: Record<number, CountryStateCityDistrictVillageOption[]> = {}
    const wardByDistrictId: Record<number, CountryStateCityDistrictVillageOption[]> = {}
    const villagesByCityId: Record<number, CountryStateCityDistrictVillageOption[]> = {}

    for (const row of list) {
        // Country
        if (!countryMap.has(row.CountryMasterId)) {
            countryMap.set(row.CountryMasterId, row.CountryName)
        }

        // State
        if (!statesByCountryId[row.CountryMasterId]) {
            statesByCountryId[row.CountryMasterId] = []
        }
        if (
            !statesByCountryId[row.CountryMasterId].some(
                s => s.id === row.StateMasterId,
            )
        ) {
            statesByCountryId[row.CountryMasterId].push({
                id: row.StateMasterId,
                name: row.StateName,
                gSTStateCode: row.GSTStateCode
            })
        }

        // District
        if (!districtsByStateId[row.StateMasterId]) {
            districtsByStateId[row.StateMasterId] = []
        }
        if (
            !districtsByStateId[row.StateMasterId].some(
                d => d.id === row.DistrictMasterId,
            )
        ) {
            districtsByStateId[row.StateMasterId].push({
                id: row.DistrictMasterId,
                name: row.DistrictName,
                gSTStateCode: ""
            })
        }

        // City
        if (!citiesByDistrictId[row.DistrictMasterId]) {
            citiesByDistrictId[row.DistrictMasterId] = []
        }
        if (
            !citiesByDistrictId[row.DistrictMasterId].some(
                c => c.id === row.CityMasterId,
            )
        ) {
            citiesByDistrictId[row.DistrictMasterId].push({
                id: row.CityMasterId,
                name: row.CityName,
                gSTStateCode: ""
            })
        }

        // ward
        if (!wardByDistrictId[row.DistrictMasterId]) {
            wardByDistrictId[row.DistrictMasterId] = []
        }
        if (
            !wardByDistrictId[row.DistrictMasterId].some(
                c => c.id === row.WardMasterId,
            )
        ) {
            wardByDistrictId[row.DistrictMasterId].push({
                id: row.WardMasterId,
                name: row.WardName,
                gSTStateCode: ""
            })
        }

        // Village
        if (!villagesByCityId[row.CityMasterId]) {
            villagesByCityId[row.CityMasterId] = []
        }
        if (
            !villagesByCityId[row.CityMasterId].some(
                v => v.id === row.VillageMasterId,
            )
        ) {
            villagesByCityId[row.CityMasterId].push({
                id: row.VillageMasterId,
                name: row.VillageName,
                gSTStateCode: ""
            })
        }
    }

    const countries: CountryStateCityDistrictVillageOption[] = Array.from(
        countryMap.entries(),
    ).map(([id, name]) => ({ id, name, gSTStateCode: "" }))

    return {
        countries,
        statesByCountryId,
        districtsByStateId,
        citiesByDistrictId,
        wardByDistrictId,
        villagesByCityId,
    }
}

export const useCountryStateCityDistrictVillageData = () => {
    const ctx = useContext(CountryStateCityDistrictVillageContext)
    if (!ctx) {
        throw new Error(
            'useCountryStateCityDistrictVillageData must be used within CountryStateCityDistrictVillage provider',
        )
    }
    return ctx
}