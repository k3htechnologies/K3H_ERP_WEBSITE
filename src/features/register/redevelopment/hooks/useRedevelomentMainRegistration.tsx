import { useState } from "react";
import type { RedevelopmentMainRequest } from "@/features/register/redevelopment/api/redevelopmentRegister.request";
import { RedevelopmentMainRegisterService } from "@/features/register/redevelopment/service/redevelopment.register.service";
import { createFormData } from "@/shared/utils/createFormData";
import { useNavigate } from "react-router-dom";
import useToast from "@/app/provider/ToastProvider/ToastProvider";

const initialState: RedevelopmentMainRequest = {
  UniqueKey: "",
  Name: "",
  MobileNumberCountryCode: "",
  MobileNumber: "",
  ProjectRedevelopmentId: 0,
  Uniquekey: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  BuildingName: "",
  BuildingAddress: "",
  CountryMasterId: 0,
  StateMasterId: 0,
  DistrictMasterId: 0,
  CityMasterId: 0,
  PinCode: "",
  PlotNumberCtsnumberSurveyNumberSubdivisionNumber: "",
  WardNumberZone: "",
  TotalPlotAreaSqM: "",
  YearOfOriginalConstruction: "",
  ExistingBuildingType: "",
  NumberOfExistingFloors: 0,
  TotalNumberExistingFlatsUnits: 0,
  IdentificationLocation: "",
  LatitudeLongitude: "",
  ContactPersonName: "",
  ContactPersonMobile: "",
  ContactPersonEmail: "",
  PercentageMemberInFavor: 0,
  TypeOfLandTenure: "",
  PlotShape: "",
  Frontage: "",
  PlotDepth: 0,
  RoadWidth: "",
  NumberOfExistingBuildingsWings: 0,
  NumberOfFloorsPerWing: 0,
  TotalBuildUpArea: 0,
  TotalCarpetArea: 0,
  TotalCommonArea: 0,
  ConstructionType: "",
  IsLiftAvailable: false,
  IsFireSafetyProvisionPresent: false,
  IsPlotUnderLitigationStay: false,
  IsConveyanceDeed: false,
  Remarks: "",
  Photo: null,

  // New Fields
  CategoryType: '',
  Amount: 0,
  PurchaseStartDate: null,
  PurchaseEndDate: null,
  EndAmount: 0,
  TenderPhoto: null,

  NumberOfResidentialUnits: 0,
  NumberOfCommercialUnits: 0,
  TotalNumberOfUnits: 0,
  AreaUtilizedByResidentialUnits: 0,
  AreaUtilizedByCommercialUnits: 0,
  AreaUtilizedByUnits: 0

};

type FormErrors = Partial<
  Record<keyof RedevelopmentMainRequest, string>
>;

export type CurrentStep = "BASIC" | "BUSINESS" | "PLOT" | "PROFESSIONAL";

export const useRedevelomentMainRegistration = () => {
  const { showError, showSuccess } = useToast();
  const navigate = useNavigate();

  //#region FORM
  const [formState, setFormState] =
    useState<RedevelopmentMainRequest>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleFieldChange = <K extends keyof RedevelopmentMainRequest>(
    field: K,
    value: RedevelopmentMainRequest[K],
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };
  //#endregion

  //#region STEPS
  const [currentStep, setCurrentStep] = useState<CurrentStep>("PLOT");
  const [currentStepCount, setCurrentStepCount] = useState(1);
  const isFirstStep = currentStep === "BASIC";
  const isLastStep = currentStep === "PLOT";
  //#endregion

  //#region VALIDATORS
  const applyErrors = (validationErrors: FormErrors) => {
    setErrors((prev) => ({ ...prev, ...validationErrors }));
    return Object.keys(validationErrors).length === 0;
  };

  const validateBusinessStep = (): FormErrors => {
    const validationErrors: FormErrors = {};
    if (!formState.BuildingName.trim()) {
      validationErrors.BuildingName = "Building Name is required.";
    }
    if (!formState.CountryMasterId) {
      validationErrors.CountryMasterId = "Country is required.";
    }
    if (!formState.StateMasterId) {
      validationErrors.StateMasterId = "State is required";
    }
    if (!formState.DistrictMasterId) {
      validationErrors.DistrictMasterId = "District is required.";
    }
    if (!formState.CityMasterId) {
      validationErrors.CityMasterId = "City is required.";
    }
    if (!formState.PinCode) {
      validationErrors.PinCode = "PinCode is required.";
    }
    if (!formState.PlotNumberCtsnumberSurveyNumberSubdivisionNumber) {
      validationErrors.PlotNumberCtsnumberSurveyNumberSubdivisionNumber = "Subdivision is required.";
    }
    if (!formState.Photo) {
      validationErrors.Photo = "Building Photograph is required.";
    }
    if (!formState.BuildingAddress) {
      validationErrors.BuildingAddress = "Building Address is required.";
    }

    if (!formState.IdentificationLocation) {
      validationErrors.IdentificationLocation = "Identification and Location is required.";
    }

    return validationErrors;
  };

  const validateProfessionalStep = (): FormErrors => {
    const validationErrors: FormErrors = {};

    if (!formState.TotalPlotAreaSqM) {
      validationErrors.TotalPlotAreaSqM = "Total Plot Area is required.";
    }
    if (!formState.YearOfOriginalConstruction) {
      validationErrors.YearOfOriginalConstruction = "Year Of Construction is required.";
    }
    if (!formState.ExistingBuildingType) {
      validationErrors.ExistingBuildingType = "Existing Building Type is required.";
    }
    if (!formState.NumberOfExistingFloors) {
      validationErrors.NumberOfExistingFloors = "Number Of Existing Floor is required.";
    }
    if (!formState.TotalNumberExistingFlatsUnits) {
      validationErrors.TotalNumberExistingFlatsUnits = "Number Of Existing Flats/Units is required.";
    }

    if (!formState.ContactPersonName) {
      validationErrors.ContactPersonName = "Contact Person Name is required.";
    }
    if (!formState.ContactPersonMobile) {
      validationErrors.ContactPersonMobile = "Contact Person Mobile Number is required.";
    }
    if (!formState.PercentageMemberInFavor) {
      validationErrors.PercentageMemberInFavor = "Percent Member In Favour is required.";
    }
    return validationErrors;
  };

  const validatePlotStep = (): FormErrors => {
    const validationErrors: FormErrors = {};
    if (!formState.TypeOfLandTenure) {
      validationErrors.TypeOfLandTenure = "Type Of Land Tenure is required.";
    }
    if (!formState.PlotShape) {
      validationErrors.PlotShape = "Plot Shape is required.";
    }
    if (!formState.PlotDepth) {
      validationErrors.PlotDepth = "Depth Of Plot is required.";
    }
    if (!formState.RoadWidth) {
      validationErrors.RoadWidth = "Road Width is required.";
    }
    if (!formState.NumberOfExistingBuildingsWings) {
      validationErrors.NumberOfExistingBuildingsWings = "Number Of Existing Buildings is required.";
    }
    if (!formState.NumberOfFloorsPerWing) {
      validationErrors.NumberOfFloorsPerWing = "Number Of Floor Per Wings is required.";
    }
    if (!formState.TotalBuildUpArea) {
      validationErrors.TotalBuildUpArea = "Total Build Up Area is required.";
    }
    if (!formState.TotalCarpetArea) {
      validationErrors.TotalCarpetArea = "Total Carpet Area is required.";
    }
    if (!formState.TotalCommonArea) {
      validationErrors.TotalCommonArea = "Total Common Area is required.";
    }
    if (!formState.ConstructionType) {
      validationErrors.ConstructionType = "Construction Type is required.";
    }
    if (!formState.Remarks?.trim()) {
      validationErrors.Remarks = "Remark is required.";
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

  // PROFESSIONAL -> PLOT
  const continueWithProfessionalInformation = () => {
    if (!applyErrors(validateProfessionalStep())) {
      return;
    }
    setCurrentStep("PLOT");
    setCurrentStepCount(4);
  };
  //#endregion

  //#region REGISTER
  const [isSubmitting, setIsSubmitting] = useState(false);
  const register = async () => {
    const validationErrors = validatePlotStep();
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
        Name: formState.Name,
        MobileNumberCountryCode: formState.MobileNumberCountryCode,
        MobileNumber: formState.MobileNumber,
        ProjectRedevelopmentId: formState.ProjectRedevelopmentId,
        Uniquekey: formState.UniqueKey || formState.Uniquekey,
        BuildingName: formState.BuildingName,
        BuildingAddress: formState.BuildingAddress,
        CountryMasterId: formState.CountryMasterId,
        StateMasterId: formState.StateMasterId,
        DistrictMasterId: formState.DistrictMasterId,
        CityMasterId: formState.CityMasterId,
        PinCode: formState.PinCode,
        PlotNumberCtsnumberSurveyNumberSubdivisionNumber: formState.PlotNumberCtsnumberSurveyNumberSubdivisionNumber,
        WardNumberZone: formState.WardNumberZone,
        TotalPlotAreaSqM: formState.TotalPlotAreaSqM,
        YearOfOriginalConstruction: formState.YearOfOriginalConstruction,
        ExistingBuildingType: formState.ExistingBuildingType,
        NumberOfExistingFloors: formState.NumberOfExistingFloors,
        TotalNumberExistingFlatsUnits: formState.TotalNumberExistingFlatsUnits,
        IdentificationLocation: formState.IdentificationLocation,
        LatitudeLongitude: formState.LatitudeLongitude,
        ContactPersonName: formState.ContactPersonName,
        ContactPersonMobile: formState.ContactPersonMobile,
        ContactPersonEmail: formState.ContactPersonEmail,
        PercentageMemberInFavor: formState.PercentageMemberInFavor,
        TypeOfLandTenure: formState.TypeOfLandTenure,
        PlotShape: formState.PlotShape,
        Frontage: formState.Frontage,
        PlotDepth: formState.PlotDepth,
        RoadWidth: formState.RoadWidth,
        NumberOfExistingBuildingsWings: formState.NumberOfExistingBuildingsWings,
        NumberOfFloorsPerWing: formState.NumberOfFloorsPerWing,
        TotalBuildUpArea: formState.TotalBuildUpArea,
        TotalCarpetArea: formState.TotalCarpetArea,
        TotalCommonArea: formState.TotalCommonArea,
        IsLiftAvailable: formState.IsLiftAvailable,
        IsFireSafetyProvisionPresent: formState.IsFireSafetyProvisionPresent,
        IsPlotUnderLitigationStay: formState.IsPlotUnderLitigationStay,
        ConstructionType: formState.ConstructionType,
        Remarks: formState.Remarks,
        Photo: formState.Photo,
        IsConveyanceDeed: formState.IsConveyanceDeed
      });
      const response =
        await RedevelopmentMainRegisterService.apiCallRedevelopmentMainRegistration(
          formData,
        );
      if (response.IsSuccess) {
        showSuccess(
          response.SuccessMessage && response.SuccessMessage.length
            ? response.SuccessMessage[0]
            : "User Registered Successfully",
        );
        navigate(`/login`);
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
    backFromPlotInformation: () => {
      setCurrentStep("PROFESSIONAL");
      setCurrentStepCount(3);
    },
    register,
    isSubmitting,
  };
};
