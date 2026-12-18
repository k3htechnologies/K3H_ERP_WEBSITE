import { apiClient } from "@/app/http/api-client";
import { RedevelopmernMainRegistrationApi } from "../api/redevelopmentRegister.api";

export const RedevelopmentMainRegisterService = {

  apiCallRedevelopmentMainRegistration: async (formData: FormData) => {
    return apiClient.post(
      `${RedevelopmernMainRegistrationApi.RedevelopmentMain_Register}`,
      formData,
    );
  },

  apiCallPullEmployeeRegistration: async (formData: FormData) => {
    return apiClient.post(
      `${RedevelopmernMainRegistrationApi.PULL_EMPLOYEE}`,
      formData,
    );
  },



};