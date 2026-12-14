import { useState } from "react";
import type { vendorRegisterRequest } from "../api/vendorRegister.request";
import { Role } from "@/shared/constants";
import { VendorRegistrationService } from "../service/vendorRegistration.service";
import { createFormData } from "@/shared/utils/createFormData";
import { useNavigate } from "react-router-dom";
import useToast from "@/app/provider/ToastProvider/ToastProvider";

const initialState: vendorRegisterRequest = {
    VendorId: "0",
    UniqueKey: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    Name: "",

    // Step-1
    VendorType: "",
    VendorName: "",
    CompanyName: "",
    MobileNumberCountryCode: "+91",
    MobileNumber: "",
    EmailId: "",
    CompanyType: "",
    OwnershipType: "",
    VendorBusinessType: "",

    // Step-2
    Address: "",
    CountryMasterId: "",
    DistrictMasterId: "",
    StateMasterId: "",
    CityMasterId: "",
    VillageMasterId: "",

    PANCardNumber: "",
    PanCardURL: null,
    GSTNumber: "",
    GSTCertificateURL: null,
    AadharCardNumber: "",
    AadharCardURL: null,

    AvailableMaterialList: "",
    AvailableContractList: "",

    // MagicLinkUniquekey: null,
    ClientRegistrationId: 0,
};

type FormErrors = Partial<
    Record<keyof vendorRegisterRequest, string>
>;

export type CurrentStep = "BASIC" | "BUSINESS" | "PROFESSIONAL" | "FINAL";

export const useVendorRegistrationPage = () => {

    const { showError, showSuccess } = useToast();
    const navigate = useNavigate();

    // #regionForm
    const [formState, setFormState] = useState<vendorRegisterRequest>(initialState);
    const [errors, setErrors] = useState<FormErrors>({});

    const handleFieldChange = <K extends keyof vendorRegisterRequest>(
        field: K,
        value: vendorRegisterRequest[K],
    ) => {
        setFormState((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
    };

    //#region STEPS
    const [currentStep, setCurrentStep] = useState<CurrentStep>("BASIC");
    const [currentStepCount, setCurrentStepCount] = useState(2);
    const isFirstStep = currentStep === "BASIC";
    const isLastStep = currentStep === "FINAL";
    //#endregion

    //#region VALIDATORS
    const applyErrors = (validationErrors: FormErrors) => {
        setErrors(validationErrors);
        return Object.keys(validationErrors).length === 0;
    };

    const validateBusinessStep = (): FormErrors => {
        const validationErrors: FormErrors = {};
        if (!formState.VendorType) {
            validationErrors.VendorType = "Vendor Type Name is required.";
        }
        if (!formState.VendorName.trim()) {
            validationErrors.VendorName = "Vendor Name is required.";
        }
        if (!formState.CompanyName.trim()) {
            validationErrors.CompanyName = "Company Name is required.";
        }
        if (!formState.MobileNumber) {
            validationErrors.MobileNumber = "Contact Mobile Number is required.";
        } else if (!/^[6-9]\d{9}$/.test(formState.MobileNumber)) {
            validationErrors.MobileNumber = "Enter a valid 10 digit mobile number.";
        }
        if (!formState.EmailId?.trim()) {
            validationErrors.EmailId = "Vendor Email Id is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.EmailId.trim())) {
            validationErrors.EmailId = "Enter a valid email address.";
        }
        if (!formState.CompanyType) {
            validationErrors.CompanyType = "Company Type is required.";
        }
        if (!formState.OwnershipType) {
            validationErrors.OwnershipType = "Ownership Type is required.";
        }
        if (!formState.VendorBusinessType) {
            validationErrors.VendorBusinessType = "Business Type is required.";
        }
        return validationErrors;
    };

    const validateProfessionalStep = (): FormErrors => {
        const validationErrors: FormErrors = {};
        if (!formState.Address.trim()) {
            validationErrors.Address = "Vendor Address is required.";
        }
        if (!formState.CountryMasterId) {
            validationErrors.CountryMasterId = "Country is required.";
        }
        if (!formState.StateMasterId) {
            validationErrors.StateMasterId = "State is required.";
        }
        if (!formState.DistrictMasterId) {
            validationErrors.DistrictMasterId = "District is required.";
        }
        if (!formState.CityMasterId) {
            validationErrors.CityMasterId = "City is required.";
        }
        const pan = formState.PANCardNumber.trim().toUpperCase();
        const gst = formState.GSTNumber.trim().toUpperCase();
        const aadhaar = formState.AadharCardNumber.replace(/\s/g, "");

        if (!pan) {
            validationErrors.PANCardNumber = "Pan card number is required.";
        } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
            validationErrors.PANCardNumber = "Enter a valid PAN (e.g. ABCDE1234F).";
        }
        if (!formState.PanCardURL) {
            validationErrors.PanCardURL = "Pan card photo is required.";
        }
        if (!gst) {
            validationErrors.GSTNumber = "GST Number is required.";
        } else if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gst)) {
            validationErrors.GSTNumber = "Enter a valid 15 character GST number.";
        }
        if (!formState.GSTCertificateURL) {
            validationErrors.GSTCertificateURL = "GST Certificate Photo is required.";
        }
        // if (!aadhaar) {
        //     validationErrors.AadharCardNumber = "Aadhaar Card number is required.";
        // } else if (!/^\d{12}$/.test(aadhaar)) {
        //     validationErrors.AadharCardNumber = "Enter a valid 12 digit Aadhaar number.";
        // }
        if (!formState.AadharCardURL) {
            validationErrors.AadharCardURL = "Aadhaar Card photo is required.";
        }
        return validationErrors;
    };

    const validateFinalStep = (): FormErrors => {
        const validationErrors: FormErrors = {};
        const pan = formState.PANCardNumber.trim().toUpperCase();
        const gst = formState.GSTNumber.trim().toUpperCase();
        const aadhaar = formState.AadharCardNumber.replace(/\s/g, "");

        if (!pan) {
            validationErrors.PANCardNumber = "Pan card number is required.";
        } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
            validationErrors.PANCardNumber = "Enter a valid PAN (e.g. ABCDE1234F).";
        }
        if (!formState.PanCardURL) {
            validationErrors.PanCardURL = "Pan card photo is required.";
        }
        if (!gst) {
            validationErrors.GSTNumber = "GST Number is required.";
        } else if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gst)) {
            validationErrors.GSTNumber = "Enter a valid 15 character GST number.";
        }
        if (!formState.GSTCertificateURL) {
            validationErrors.GSTCertificateURL = "GST Certificate Photo is required.";
        }
        if (!aadhaar) {
            validationErrors.AadharCardNumber = "Aadhaar Card number is required.";
        } else if (!/^\d{12}$/.test(aadhaar)) {
            validationErrors.AadharCardNumber = "Enter a valid 12 digit Aadhaar number.";
        }
        if (!formState.AadharCardURL) {
            validationErrors.AadharCardURL = "Aadhaar Card photo is required.";
        }
        return validationErrors;
    };

    // BUSINESS -> PROFESSIONAL
    const continueWithBusinessInformation = () => {
        if (!applyErrors(validateBusinessStep())) {
            return;
        }
        setCurrentStep("PROFESSIONAL");
        setCurrentStepCount(3);
    };

    // PROFESSIONAL -> FINAL
    const continueWithProfessionalInformation = () => {
        if (!applyErrors(validateProfessionalStep())) {
            return;
        }
        setCurrentStep("FINAL");
        setCurrentStepCount(4);
    };
    //#endregion


    //#region REGISTER
    const [isSubmitting, setIsSubmitting] = useState(false);
    const register = async () => {
        const validationErrors = validateFinalStep();
        setErrors((prev) => ({
            ...prev,
            ...validationErrors,
        }));

        const flag = Object.keys(validationErrors).length === 0;
        if (!flag) {
            return;
        }
        try {
            setIsSubmitting(true);
            const formData = createFormData({
                VendorId: formState.VendorId,
                Uniquekey: formState.UniqueKey,
                Name: formState.Name,
                VendorType: formState.VendorType,
                VendorName: formState.VendorName,
                CompanyName: formState.CompanyName,
                MobileNumberCountryCode: formState.MobileNumberCountryCode,
                MobileNumber: formState.MobileNumber,
                EmailId: formState.EmailId,
                CompanyType: formState.CompanyType,
                OwnershipType: formState.OwnershipType,
                VendorBusinessType: formState.VendorBusinessType,
                Address: formState.Address,
                CountryMasterId: formState.CountryMasterId,
                StateMasterId: formState.StateMasterId,
                DistrictMasterId: formState.DistrictMasterId,
                CityMasterId: formState.CityMasterId,
                VillageMasterId: formState.VillageMasterId,
                PANCardNumber: formState.PANCardNumber,
                PanCardURL: formState.PanCardURL,
                GSTNumber: formState.GSTNumber,
                GSTCertificateURL: formState.GSTCertificateURL,
                AadharCardNumber: formState.AadharCardNumber,
                AadharCardURL: formState.AadharCardURL,
                AvailableMaterialList: formState.AvailableMaterialList,
                AvailableContractList: formState.AvailableContractList,
            });

            const response =
                await VendorRegistrationService.apiCallVendorRegistration(
                    formData,
                );
            if (response.IsSuccess) {
                showSuccess(
                    response.SuccessMessage && response.SuccessMessage.length
                        ? response.SuccessMessage[0]
                        : "User Registered Successfully",
                );
                navigate(`/login?role=${Role.CP}`);
            }
        } catch (error) {
            showError("Some error occured");
        } finally {
            setIsSubmitting(false);
        }
    };
    //#endregion

    return {
        step: {
            current: currentStep,
            currentStepCount,
            isFirst: isFirstStep,
            isLast: isLastStep,
        },

        form: {
            values: formState,
            errors,
            handleFieldChange,
        },

        continueFromBasicInformation: () => {
            setCurrentStep("BUSINESS");
            setCurrentStepCount(2);
        },
        backFromBusinessInformation: () => {
            setCurrentStep("BASIC");
            setCurrentStepCount(1);
        },
        continueWithBusinessInformation,
        backFromProfessionalInformation: () => {
            setCurrentStep("BUSINESS");
            setCurrentStepCount(2);
        },
        continueWithProfessionalInformation,
        backFromFinalInformation: () => {
            setCurrentStep("PROFESSIONAL");
            setCurrentStepCount(3);
        },
        register,
        isSubmitting,
    };
}



