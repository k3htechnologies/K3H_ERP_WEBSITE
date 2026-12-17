
import { useCallback, useEffect, useState } from 'react';

import { VendorMaterialService } from "@/shared/static/VendorMaterialList/VendorMaterial.service";

export interface ItemOption {
    id: string;
    name: string;
    category: string;
}

export const useFetchVendorMaterials = () => {
    const [data, setData] = useState<ItemOption[]>([]);
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchMaterials = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const response =
                await VendorMaterialService.apiCallPullVendorMaterial();

            const mappedOptions: ItemOption[] = (response.Data ?? []).map((item) => ({
                id: String(item.SubMaterialMasterId),
                name: item.SubMaterialName,
                category: item.MaterialName,
            }));

            setData(mappedOptions);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Failed to load material options.'));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMaterials();
    }, [fetchMaterials]);

    return {
        data,
        error,
        loading,
        refetch: fetchMaterials,
    };
};
