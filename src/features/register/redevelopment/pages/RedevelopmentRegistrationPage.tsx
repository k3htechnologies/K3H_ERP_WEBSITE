import RegistrationBasicInfoStep from "../../shared/components/RegistrationBasicInfoStep/RegistrationBasicInfoStep";
import { useRedevelomentMainRegistration, type CurrentStep } from "../hooks/useRedevelomentMainRegistration";
import { ToastContainer } from "@/shared/components/Toast";
import ProgressBar from "../../shared/components/ProgressBar/ProgressBar";
import { useToast } from "@/app/provider/ToastProvider/ToastProvider";
import { Role } from "@/shared/constants";
import PropertyDetailsFirstStep from "../components/PropertyDetailsFirstStep/PropertyDetailsFirstStep";
import PlotContactSecondStep from "../components/PlotContactSecondStep/PlotContactSecondStep";
import LandAndPlotThirdStep from "../components/LandAndPlotThirdStep/LandAndPlotThirdStep";
// import BuildingStructureFourthStep from "../components/BuildingStructureFourthStep/BuildingStructureFourthStep";

type StepHeading = {
  heading: string;
  subHeading: string;
};

export const STEP_HEADINGS: Record<CurrentStep, StepHeading> = {
  BASIC: {
    heading: "REGISTER HERE",
    subHeading:
      "Redevelopment main registration page.",
  },
  BUSINESS: {
    heading: "Property Details",
    subHeading: "Provide core building and location details for feasibility assessment.",
  },
  PROFESSIONAL: {
    heading: "GIS Mapping & Contact",
    subHeading:
      "Enter municipal zones, plot boundaries and GIS co-ordinates.",
  },
  PLOT: {
    heading: "Land & Building Specifications",
    subHeading:
      "Specify tenure classification, structural dimensions and area measurements.",
  },
};

const RedevelopmentRegistrationPage = () => {
  const {
    step,
    form,
    continueFromBasicInformation,
    backFromBusinessInformation,
    continueWithBusinessInformation,
    backFromProfessionalInformation,
    continueWithProfessionalInformation,
    backFromPlotInformation,
    register,
  } = useRedevelomentMainRegistration();

  const { toasts, removeToast } = useToast();

  return (
    <>
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
      <div
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/registration-background.jpg")',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(109.67deg, rgba(0,0,0,0.45) -2.12%, rgba(255,255,255,0.45) 47.39%, rgba(0,0,0,0.45) 100%)",
          }}
        />
        {/* Content */}
        <div className="relative z-10">
          <div className="relative z-10 flex min-h-screen items-center justify-center px-4 pt-40 pb-8">
            <div
              className={`w-full ${step.current === "PROFESSIONAL" ? "max-w-200" : "max-w-150"} h-[700px] rounded-[30px] border border-white/30 bg-white/70 p-8 shadow-2xl backdrop-blur-xl flex flex-col`}
            >
              {/* Logo */}
              <img
                src="/Hrishabraj-logo-dark.svg"
                alt="Logo"
                className="mb-4 h-10 object-contain"
              />
              <h1 className="text-3xl font-bold text-slate-900">
                {STEP_HEADINGS[step.current].heading}
              </h1>
              <p className="mt-3 text-lg leading-8 text-slate-600">
                {STEP_HEADINGS[step.current].subHeading}
              </p>
              {/* Progress */}
              <ProgressBar currentStep={step.currentStepCount} totalSteps={4} />

              {/* Step-1 */}
              {step.current === "BASIC" && (
                <RegistrationBasicInfoStep
                  values={form.values}
                  onFieldChange={form.handleFieldChange}
                  module="REDEVELOPMENT_MAIN"
                  role={Role.REDEVELOPMENT_MAIN}
                  onVerified={continueFromBasicInformation}
                />
              )}

              {/* Step-2 */}
              {step.current === "BUSINESS" && (
                <PropertyDetailsFirstStep
                  formData={form}
                  continueWithBusinessInformation={
                    continueWithBusinessInformation
                  }
                  backFromBusinessInformation={backFromBusinessInformation}
                />
              )}

              {/* Step-3 */}
              {step.current === "PROFESSIONAL" && (
                <PlotContactSecondStep
                  formData={form}
                  continueWithBusinessInformation={
                    continueWithProfessionalInformation
                  }
                  backFromBusinessInformation={backFromProfessionalInformation}
                />
              )}

              {/* Step - 4 */}
              {step.current === "PLOT" && (
                <LandAndPlotThirdStep
                  formData={form}
                  continueWithBusinessInformation={register}
                  backFromBusinessInformation={backFromPlotInformation}
                />
              )}

              {/* Step-5
              {step.current === "REMARK" && (
                <BuildingStructureFourthStep
                  formData={form}
                  continueWithBusinessInformation={register}
                  backFromBusinessInformation={backFromRemarkInformation}
                />
              )} */}
            </div>
          </div>
        </div>
      </div>
    </>
  );

};

export default RedevelopmentRegistrationPage;