import type { ApiResponse } from "@/app/http/types";

export interface VendorContractItem {
    SpecificationMasterId: number;
    UniqueKey: string;
    CategoryName: string;
    LevelId1: number;
    LevelId2: number;
    UomMasterId: number;
    OrderBy: number;
    ClientRegistrationId: number;
    IsActive: boolean;
    IsDeleted: boolean;
    CreatedById: number;
    CreatedDate: string;
    ModifiedById: string | null;
    ModifiedDate: string | null;
    DeletedById: string | null;
    DeletedDate: string | null;
    LevelId3: number;
    LevelType: string;
    Quantity: number;
    SubMaterialMasterId: number;
    IsSourceTypeContract: boolean;
}

export type VendorContractResponse = ApiResponse<VendorContractItem[]>;

