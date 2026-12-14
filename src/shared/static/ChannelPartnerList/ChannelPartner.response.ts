import type { ApiResponse } from "@/app/http/types";

export interface ChannelPartnerCompanyItem {
    CompanyName: string;
    ChannelPartnerId: number;
    CompanyId: number;
}

export type ChannelPartnerResponse = ApiResponse<ChannelPartnerCompanyItem[]>;

