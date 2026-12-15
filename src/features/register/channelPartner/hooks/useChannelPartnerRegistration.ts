import { useState } from "react";
import type { ChannelPartnerRegistrationRequest } from "../api/register.request";
import { Role } from "@/shared/constants";
import { ChannelPartnerRegisterService } from "../service/register.service";
import { createFormData } from "@/shared/utils/createFormData";
import { toYYYYMMDD } from "@/shared/utils/formatDate";
import { useNavigate } from "react-router-dom";
import useToast from "@/app/provider/ToastProvider/ToastProvider";


const initialState: ChannelPartnerRegistrationRequest = {
  // Basic Info
  ChannelPartnerId: "0",
  Uniquekey: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  Name: "",
  IsTermsAccepted: false,

  // Personal & Company Details
  DateOfBirth: null,
  WebsiteURL: "",
  CompanyName: "",
  FirmsType: "",
  Designation: "",
  Type: "",
  CompanyType: "New Company",

  // Contact Details
  MobileNumberCountryCode: "+91",
  MobileNumber: "",
  AlternativeMobileNumber: null,
  EmailId: "",

  // KYC Details
  AadharCardNumber: "",
  PanNumber: "",
  PanCardURL: null,
  AadharCardURL: null,

  // GST Details
  GSTNumber: "",
  GSTCertificateURL: null,

  // RERA Details
  RERANumber: "",
  IsRERANumber: null,

  // Professional Details
  Speciality: null,
  OfficeAddress: '',

  // Address Master IDs
  CountryMasterId: 0,
  DistrictMasterId: 0,
  StateMasterId: 0,
  CityMasterId: 0,
  VillageMasterId: 0,

  // Project Portfolio
  PrimaryProjectPortfolioId: null,
  SecondaryProjectPortfolioId: null,

  // AOP Details
  AOPFromDate: null,
  AOPToDate: null,
  AOPDocumentURL: null,

  // OTP
  OTP: "",
};


type FormErrors = Partial<
  Record<keyof ChannelPartnerRegistrationRequest, string>
>;

export type CurrentStep = "BASIC" | "BUSINESS" | "PROFESSIONAL" | "FINAL";

export const useChannelPartnerRegistration = () => {
  const { showError, showSuccess } = useToast();
  const navigate = useNavigate();

  //#region FORM
  const [formState, setFormState] =
    useState<ChannelPartnerRegistrationRequest>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const handleFieldChange = <K extends keyof ChannelPartnerRegistrationRequest>(
    field: K,
    value: ChannelPartnerRegistrationRequest[K],
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };
  //#endregion

  //#region STEPS
  const [currentStep, setCurrentStep] = useState<CurrentStep>("BASIC");
  const [currentStepCount, setCurrentStepCount] = useState(1);
  const isFirstStep = currentStep === "BASIC";
  const isLastStep = currentStep === "FINAL";
  //#endregion

  //#region VALIDATORS
  const continueWithBusinessInformation = () => {
    const validationErrors: FormErrors = {};

    if (!formState.Name.trim()) {
      validationErrors.Name = "Full Name is required.";
    }
    if (!formState.MobileNumber) {
      validationErrors.MobileNumber = "Mobile Number is required.";
    }

    if (!formState.RERANumber.trim()) {
      validationErrors.RERANumber = "RERA Registration Number is required.";
    }
    if (!formState.CompanyName.trim()) {
      validationErrors.CompanyName = "Company / Firm Name is required.";
    }
    if (!formState.FirmsType) {
      validationErrors.FirmsType = "Please select a firm type.";
    }
    if (!formState.Type) {
      validationErrors.Type = "Please select a type.";
    }
    setErrors((prev) => ({
      ...prev,
      ...validationErrors,
    }));
    const flag = Object.keys(validationErrors).length === 0;
    if (!flag) {
      return;
    }
    setCurrentStep("PROFESSIONAL");
    setCurrentStepCount(3);
  };

  const continueWithProfessionalInformation = () => {
    const validationErrors: FormErrors = {};
    if (!formState.Designation.trim()) {
      validationErrors.Designation = "Please select a designation.";
    }
    if (!formState.Speciality?.trim()) {
      validationErrors.Speciality = "Please select a speciality.";
    }
    setErrors((prev) => ({
      ...prev,
      ...validationErrors,
    }));
    const flag = Object.keys(validationErrors).length === 0;
    if (!flag) {
      return;
    }
    setCurrentStep("FINAL");
    setCurrentStepCount(4);
  };
  //#endregion

  //#region REGISTER
  const [isSubmitting, setIsSubmitting] = useState(false);
  const register = async () => {
    try {
      setIsSubmitting(true);
      const formData = createFormData({
        ChannelPartnerId: formState.ChannelPartnerId,
        Uniquekey: formState.Uniquekey,
        Name: formState.Name,
        IsTermsAccepted: formState.IsTermsAccepted,
        DateOfBirth: toYYYYMMDD(formState.DateOfBirth),
        WebsiteURL: formState.WebsiteURL,
        CompanyName: formState.CompanyName,
        FirmsType: formState.FirmsType,
        Designation: formState.Designation,
        Type: formState.Type,
        CompanyType: formState.CompanyType,
        MobileNumberCountryCode: formState.MobileNumberCountryCode,
        MobileNumber: formState.MobileNumber,
        AlternativeMobileNumber: formState.AlternativeMobileNumber,
        EmailId: formState.EmailId,
        AadharCardNumber: formState.AadharCardNumber,
        PanNumber: formState.PanNumber,
        PanCardURL: formState.PanCardURL,
        AadharCardURL: formState.AadharCardURL,
        GSTNumber: formState.GSTNumber,
        GSTCertificateURL: formState.GSTCertificateURL,
        RERANumber: formState.RERANumber,
        IsRERANumber: formState.IsRERANumber,
        Speciality: formState.Speciality,
        OfficeAddress: formState.OfficeAddress,
        CountryMasterId: formState.CountryMasterId,
        DistrictMasterId: formState.DistrictMasterId,
        StateMasterId: formState.StateMasterId,
        CityMasterId: formState.CityMasterId,
        VillageMasterId: formState.VillageMasterId,
        PrimaryProjectPortfolioId: formState.PrimaryProjectPortfolioId,
        SecondaryProjectPortfolioId: formState.SecondaryProjectPortfolioId,
        AOPFromDate: toYYYYMMDD(formState.AOPFromDate),
        AOPToDate: toYYYYMMDD(formState.AOPToDate),
        AOPDocumentURL: formState.AOPDocumentURL,
        OTP: formState.OTP,
      });
      const response =
        await ChannelPartnerRegisterService.apiCallChannelPartnerRegistration(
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
    } catch {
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
    backFromProfessionalInformation: () => {
      setCurrentStep("BUSINESS");
      setCurrentStepCount(2);
    },
    backFromFinalInformation: () => {
      setCurrentStep("PROFESSIONAL");
      setCurrentStepCount(3);
    },
    continueWithBusinessInformation,
    continueWithProfessionalInformation,
    register,
    isSubmitting,
  };
};

