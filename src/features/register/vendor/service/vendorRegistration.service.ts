import { apiClient } from "@/app/http/api-client";
import { VendorRegisterApi } from "../api/vendorRegister.api";

export const VendorRegistrationService = {

    apiCallVendorRegistration: async (formData: FormData) => {
        return apiClient.post(
            `${VendorRegisterApi.Vendor_Register}`,
            formData,
        );
    },

}

