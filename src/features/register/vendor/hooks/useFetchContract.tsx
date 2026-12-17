
import { useCallback, useEffect, useState } from 'react';
import { VendorContractService } from "@/shared/static/VendorContractList/VendorContract.service";
export interface ItemOption {
    id: string;
    name: string;
    category: string;
}

export const useFetchVendorContracts = () => {
    const [data, setData] = useState<ItemOption[]>([]);
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchContracts = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const response =
                await VendorContractService.apiCallPullVendorContract({
                    pageNumber: 1,
                    pageSize: 100,
                    levelType: 'L1',
                });

            const mappedOptions: ItemOption[] = (response.Data ?? [])
                .filter((item: any) => item.IsActive && !item.IsDeleted)
                .map((item: any) => ({
                    id: String(item.SpecificationMasterId),
                    name: item.CategoryName,
                    category: '',
                }));

            setData(mappedOptions);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err
                    : new Error('Failed to load contract options.')
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchContracts();
    }, [fetchContracts]);

    return {
        data,
        error,
        loading,
        refetch: fetchContracts,
    };
};
