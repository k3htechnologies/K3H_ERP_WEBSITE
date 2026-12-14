import { apiClient } from "@/app/http/api-client";
import { RedevelopmentLandRegisterApi } from "../api/redevelopmentLandRegister.api";

export const RedevelopmentLandService = {

    apiCallRedevelopmentLandRegistration: async (formData: FormData) => {
        return apiClient.post(
            `${RedevelopmentLandRegisterApi.Register}`,
            formData,
        );
    },

}