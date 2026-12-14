import { apiClient } from "@/app/http/api-client";
import { createQueryParams } from "@/shared/utils/createQueryParams";
import { ChannelPartnerApi } from "./ChannelPartner.api";
import type { ChannelPartnerRequest } from "./ChannelPartner.request";
import type {
    ChannelPartnerCompanyItem,
    ChannelPartnerResponse,
} from "./ChannelPartner.response";

export const ChannelPartnerService = {
    apiCallPullChannelPartner: async (
        params: ChannelPartnerRequest = {
            pageNumber: 1,
            pageSize: 10,
        }
    ): Promise<ChannelPartnerResponse> => {
        const queryParams = createQueryParams({
            pageNumber: params.pageNumber ?? 1,
            pageSize: params.pageSize ?? 10,
            companyName: params.companyName,
        });

        return apiClient.get<ChannelPartnerCompanyItem[]>(
            `${ChannelPartnerApi.PULL_CHANNEL_PARTNER}?${queryParams}`
        );
    },
};

