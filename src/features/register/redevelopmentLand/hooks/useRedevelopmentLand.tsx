import { useState } from "react";
import type { RedevelopmentLandRequest } from "../api/redevelopmentLand.request";
import { Role } from "@/shared/constants";
import { RedevelopmentLandService } from "../service/redevelomentLand.service";
import { createFormData } from "@/shared/utils/createFormData";
import { useNavigate } from "react-router-dom";
import useToast from "@/app/provider/ToastProvider/ToastProvider";

const initialState = {
    Name: "",
    MobileNumberCountryCode: "+91",
    MobileNumber: "",
    LandOwnerName: "",
    LandAddress: "",
    ProjectLandId: 0,
    Uniquekey: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    PinCode: "",

    PlotNumberCtsnumberSurveyNumberSubdivisionNumber: "",
    WardNumberZone: "",
    TotalPlotAreaSqM: 0,
    IdentificationLocation: "",
    LatitudeLongitude: "",
    ContactPersonName: "",
    ContactPersonMobile: "",
    ContactPersonEmail: "",

    IsAnyPowerofAttorneyInvolved: false,
    IsFencingBoundaryWallPresent: false,
    PlotShape: "",
    Frontage: "",
    PlotDepth: 0,
    RoadWidth: "",
    SoilType: "",
    ExistingGroundCondition: "",

    IsLandConvertedToNonAgricultural: false,
    IsAccessRoadAvailable: false,
    IsElectricityConnectionNearby: false,
    IsUnderLitigationOrStayOrder: false,
    Is712Available: false,

    FSIPermissible: false,
    WaterSupplyAvailable: "",
    SurroundingLandUse: "",
    TypeOfLandTenureType: "",
    LandOwnershipType: "",

    DistanceFromNearestTownKM: 0,
    DistanceFromHighwayKM: 0,
    DistanceFromRailwayStationKM: 0,
    DistanceFromAirportKM: 0,

    TotalNumberOfTreesonSite: 0,
    // PhotoUrl: null,
    Photo: null,
    Remark: "",
    ClientRegistrationId: 0,
    CountryMasterId: "",
    StateMasterId: "",
    DistrictMasterId: "",
    CityMasterId: "",
};

type FormErrors = Partial<
    Record<keyof RedevelopmentLandRequest, string>
>;

export type CurrentStep = "BASIC" | "BUSINESS" | "PROFESSIONAL" | "FINAL";

export const useRedevelopmentLand = () => {

    const { showError, showSuccess } = useToast();
    const navigate = useNavigate();

    // #regionForm
    const [formState, setFormState] = useState<RedevelopmentLandRequest>(initialState);
    const [errors, setErrors] = useState<FormErrors>({});

    const handleFieldChange = <K extends keyof RedevelopmentLandRequest>(
        field: K,
        value: RedevelopmentLandRequest[K],
    ) => {
        setFormState((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
    };

    //#region STEPS
    const [currentStep, setCurrentStep] = useState<CurrentStep>("BASIC");
    const [currentStepCount, setCurrentStepCount] = useState(1);
    const isFirstStep = currentStep === "BASIC";
    const isLastStep = currentStep === "FINAL";
    //#endregion

    //#region VALIDATORS
    const applyErrors = (validationErrors: FormErrors) => {
        setErrors((prev) => ({ ...prev, ...validationErrors }));
        return Object.keys(validationErrors).length === 0;
    };

    const validateBusinessStep = (): FormErrors => {
        const validationErrors: FormErrors = {};
        if (!formState.LandOwnerName?.trim()) {
            validationErrors.LandOwnerName = "Land Owner Name is required.";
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
            validationErrors.Photo = "Land Photograph is required.";
        }
        if (!formState.LandAddress) {
            validationErrors.LandAddress = "Land Address is required.";
        }
        return validationErrors;
    };

    const validateProfessionalStep = (): FormErrors => {
        const validationErrors: FormErrors = {};
        if (!formState.WardNumberZone) {
            validationErrors.WardNumberZone = "Ward Number Zone is required.";
        }
        if (!formState.TotalPlotAreaSqM) {
            validationErrors.TotalPlotAreaSqM = "Total Plot Area SqM is required.";
        }
        if (!formState.LatitudeLongitude?.trim()) {
            validationErrors.LatitudeLongitude = "Latitude Longitude is required.";
        }
        if (!formState.IdentificationLocation?.trim()) {
            validationErrors.IdentificationLocation = "Identification and Location is required.";
        }
        if (!formState.ContactPersonName) {
            validationErrors.ContactPersonName = "Contact Person Name is required.";
        }
        if (!formState.ContactPersonMobile) {
            validationErrors.ContactPersonMobile = "Contact Person Mobile Number is required.";
        }
        if (!formState.ContactPersonEmail) {
            validationErrors.ContactPersonEmail = "Contact Person Email Id is required.";
        }
        return validationErrors;
    };

    const validateFinalStep = (): FormErrors => {
        const validationErrors: FormErrors = {};
        if (!formState.PlotShape) {
            validationErrors.PlotShape = "Plot Shape is required.";
        }
        if (!formState.PlotDepth) {
            validationErrors.PlotDepth = "Depth Of The Plot is required.";
        }
        if (!formState.RoadWidth) {
            validationErrors.RoadWidth = "Road Width is required.";
        }
        if (!formState.SoilType) {
            validationErrors.SoilType = "Soil type is required.";
        }
        if (!formState.ExistingGroundCondition) {
            validationErrors.ExistingGroundCondition = "Existing Ground Conditions are required.";
        }
        if (!formState.WaterSupplyAvailable) {
            validationErrors.WaterSupplyAvailable = "Water Supply Available is required.";
        }
        if (!formState.SurroundingLandUse) {
            validationErrors.SurroundingLandUse = "Surrounding land use is required.";
        }
        if (!formState.TypeOfLandTenureType) {
            validationErrors.TypeOfLandTenureType = "Type Of Land Tenure is required.";
        }
        if (!formState.LandOwnershipType) {
            validationErrors.LandOwnershipType = "Land Ownership Type is required.";
        }
        if (!formState.DistanceFromNearestTownKM) {
            validationErrors.DistanceFromNearestTownKM = "Distance From Nearest Town is required.";
        }
        if (!formState.DistanceFromHighwayKM) {
            validationErrors.DistanceFromHighwayKM = "Distance From Highway is required.";
        }
        if (!formState.DistanceFromRailwayStationKM) {
            validationErrors.DistanceFromRailwayStationKM = "Distance Railway Station is required.";
        }
        if (!formState.DistanceFromAirportKM) {
            validationErrors.DistanceFromAirportKM = "Distance From Airport is required.";
        }
        if (!formState.TotalNumberOfTreesonSite) {
            validationErrors.TotalNumberOfTreesonSite = "Total Number Of Trees On site is required.";
        }
        if (!formState.Remark.trim()) {
            validationErrors.Remark = "Remarks are required.";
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
                Name: formState.Name,
                MobileNumberCountryCode: formState.MobileNumberCountryCode,
                MobileNumber: formState.MobileNumber,
                ProjectLandId: formState.ProjectLandId,
                Uniquekey: formState.Uniquekey,
                LandOwnerName: formState.LandOwnerName,
                LandAddress: formState.LandAddress,
                CountryMasterId: formState.CountryMasterId,
                StateMasterId: formState.StateMasterId,
                DistrictMasterId: formState.DistrictMasterId,
                CityMasterId: formState.CityMasterId,
                PinCode: formState.PinCode,
                PlotNumberCtsnumberSurveyNumberSubdivisionNumber: formState.PlotNumberCtsnumberSurveyNumberSubdivisionNumber,
                WardNumberZone: formState.WardNumberZone,
                TotalPlotAreaSqM: formState.TotalPlotAreaSqM,
                IdentificationLocation: formState.IdentificationLocation,
                LatitudeLongitude: formState.LatitudeLongitude,
                ContactPersonName: formState.ContactPersonName,
                ContactPersonMobile: formState.ContactPersonMobile,
                ContactPersonEmail: formState.ContactPersonEmail,
                IsAnyPowerofAttorneyInvolved: formState.IsAnyPowerofAttorneyInvolved,
                IsFencingBoundaryWallPresent: formState.IsFencingBoundaryWallPresent,
                PlotShape: formState.PlotShape,
                Frontage: formState.Frontage,
                PlotDepth: formState.PlotDepth,
                RoadWidth: formState.RoadWidth,
                SoilType: formState.SoilType,
                ExistingGroundCondition: formState.ExistingGroundCondition,
                IsLandConvertedToNonAgricultural: formState.IsLandConvertedToNonAgricultural,
                IsAccessRoadAvailable: formState.IsAccessRoadAvailable,
                IsElectricityConnectionNearby: formState.IsElectricityConnectionNearby,
                IsUnderLitigationOrStayOrder: formState.IsUnderLitigationOrStayOrder,
                Is712Available: formState.Is712Available,
                FSIPermissible: formState.FSIPermissible,
                WaterSupplyAvailable: formState.WaterSupplyAvailable,
                SurroundingLandUse: formState.SurroundingLandUse,
                TypeOfLandTenureType: formState.TypeOfLandTenureType,
                LandOwnershipType: formState.LandOwnershipType,
                DistanceFromNearestTownKM: formState.DistanceFromNearestTownKM,
                DistanceFromHighwayKM: formState.DistanceFromHighwayKM,
                DistanceFromRailwayStationKM: formState.DistanceFromRailwayStationKM,
                DistanceFromAirportKM: formState.DistanceFromAirportKM,
                TotalNumberOfTreesonSite: formState.TotalNumberOfTreesonSite,
                Photo: formState.Photo,
                Remark: formState.Remark,
                ClientRegistrationId: formState.ClientRegistrationId
            });

            const response =
                await RedevelopmentLandService.apiCallRedevelopmentLandRegistration(
                    formData,
                );
            if (response.IsSuccess) {
                showSuccess(
                    response.SuccessMessage && response.SuccessMessage.length
                        ? response.SuccessMessage[0]
                        : "User Registered Successfully",
                );
                navigate(`/login?role=${Role.REDEVELOPMENT_LAND}`);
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



