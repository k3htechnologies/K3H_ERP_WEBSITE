import { apiClient } from "@/app/http/api-client";
import { VendorMaterialApi } from "./VendorMaterial.api";
import type { VendorMaterialItem, VendorMaterialResponse } from "./VendorMaterial.response";

export const VendorMaterialService = {
    apiCallPullVendorMaterial: async (): Promise<VendorMaterialResponse> => {
        return apiClient.get<VendorMaterialItem[]>(
            VendorMaterialApi.PULL_VENDOR_MATERIAL
        );
    },
};

