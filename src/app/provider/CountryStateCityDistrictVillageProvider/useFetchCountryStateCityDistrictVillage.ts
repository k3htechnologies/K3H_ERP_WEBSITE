import { useCallback, useEffect, useState } from "react";
import { useLoading } from "../LoadingProvider/LoadingProvider";
import type { CountryStateCityDistrictVillageListResponse } from "./CountryStateCityDistrictVillageProvider.type";
import { apiClient } from "@/app/http/api-client";
import { CountryStateCityDistrictVillageProviderApi } from "./CountryStateCityDistrictVillageProvider.api";

export const useFetchCountryStateCityDistrictVillage = () => {
    const [data, setData] = useState<CountryStateCityDistrictVillageListResponse>();
    const [error, setError] = useState<Error | null>(null);
    const { hideLoading, visible } = useLoading();

    const fetchCountryStateCityDistrictVillage = useCallback(async () => {
        setError(null);
        try {
            const response = await apiClient.get<CountryStateCityDistrictVillageListResponse>(
                `${CountryStateCityDistrictVillageProviderApi.PULL}`
            );
            setData(response.Data ?? []);
        } catch (err) {
            setError(err as Error);
        } finally {
            hideLoading();
        }
    }, []);

    useEffect(() => {
        fetchCountryStateCityDistrictVillage();
    }, [fetchCountryStateCityDistrictVillage]);

    return {
        loading: visible,
        data,
        error,
    };
}