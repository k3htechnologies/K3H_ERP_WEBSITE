import { apiClient } from "@/app/http/api-client";
import { createQueryParams } from "@/shared/utils/createQueryParams";
import { VendorContractApi } from "./VendorContract.api";
import type { VendorContractRequest } from "./VendorContract.request";
import type {
    VendorContractItem,
    VendorContractResponse,
} from "./VendorContract.response";

export const VendorContractService = {
    apiCallPullVendorContract: async (
        params: VendorContractRequest = {
            pageNumber: 1,
            pageSize: 100,
            levelType: "L1",
        }
    ): Promise<VendorContractResponse> => {
        const queryParams = createQueryParams({
            pageNumber: params.pageNumber ?? 1,
            pageSize: params.pageSize ?? 100,
            levelType: params.levelType ?? "L1",
        });

        return apiClient.get<VendorContractItem[]>(
            `${VendorContractApi.PULL_VENDOR_CONTRACT}?${queryParams}`
        );
    },
};

