import type { ApiResponse } from "@/app/http/types";

export interface VendorMaterialItem {
    MaterialMasterId: number;
    MaterialName: string;
    SubMaterialMasterId: number;
    StockQuantity: number;
    SubMaterialName: string;
    MaterialMasterIdRef: number;
    UomMasterId: number;
    UomCode: string;
    IsTolerant: boolean;
    LeadTimeInDays: number;
}

export type VendorMaterialResponse = ApiResponse<VendorMaterialItem[]>;

