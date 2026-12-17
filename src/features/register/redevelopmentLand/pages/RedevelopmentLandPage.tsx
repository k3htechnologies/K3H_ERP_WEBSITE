import RegistrationBasicInfoStep from "@/features/register/shared/components/RegistrationBasicInfoStep/RegistrationBasicInfoStep";
import { useRedevelopmentLand, type CurrentStep } from "@/features/register/redevelopmentLand/hooks/useRedevelopmentLand";
import { ToastContainer } from "@/shared/components/Toast";
import ProgressBar from "@/features/register/shared/components/ProgressBar/ProgressBar";
import { useToast } from "@/app/provider/ToastProvider/ToastProvider";
import { Role } from "@/shared/constants";
import PropertyDetailsFirstStep from "@/features/register/redevelopmentLand/components/PropertyDetailsFirstStep/PropertyDetailsFirstStep";
import PlotAndContactInformationSecondStep from "@/features/register/redevelopmentLand/components/PlotAndContactInformationSecondStep/PlotAndContactInformationSecondStep";
import LandAndPlotCharacteristicsThirdStep from "@/features/register/redevelopmentLand/components/LandAndPlotCharacteristicsThirdStep/LandAndPlotCharacteristicsThirdStep";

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
        heading: "Land And Plot Characteristics",
        subHeading:
            "Configure your partner profile to receive tailored project updates and commission structures.",
    },
    FINAL: {
        heading: "Final",
        subHeading:
            "Configure your partner profile to receive tailored project updates and commission structures.",
    },

};

const RedevelopmentLandPage = () => {
    const {
        step,
        form,
        continueFromBasicInformation,
        backFromBusinessInformation,
        continueWithBusinessInformation,
        backFromProfessionalInformation,
        continueWithProfessionalInformation,
        backFromFinalInformation,
        register,
    } = useRedevelopmentLand();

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
                    <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8">
                        <div className={`w-full ${step.current === "PROFESSIONAL" ? "max-w-200" : "max-w-150"} rounded-[30px] border border-white/30 bg-white/70 p-8 shadow-2xl backdrop-blur-xl`}>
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
                            {step.current === "BASIC" && (
                                <RegistrationBasicInfoStep
                                    values={form.values}
                                    onFieldChange={form.handleFieldChange}
                                    module="REDEVELOPMENT_LAND"
                                    role={Role.REDEVELOPMENT_LAND}
                                    onVerified={continueFromBasicInformation}
                                />
                            )}
                            {/* Step 2 */}
                            {step.current === "BUSINESS" && (
                                <PropertyDetailsFirstStep
                                    formData={form}
                                    continueWithBusinessInformation={
                                        continueWithBusinessInformation
                                    }
                                    backFromBusinessInformation={backFromBusinessInformation}
                                />
                            )}

                            {/* Step 3 */}
                            {step.current === "PROFESSIONAL" && (
                                <PlotAndContactInformationSecondStep
                                    formData={form}
                                    continueWithProfessionalInformation={
                                        continueWithProfessionalInformation
                                    }
                                    backFromProfessionalInformation={backFromProfessionalInformation}
                                />
                            )}

                            {step.current === "FINAL" && (
                                <LandAndPlotCharacteristicsThirdStep
                                    formData={form}
                                    continueWithFinalInformation={register}
                                    backFromFinalInformation={backFromFinalInformation}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default RedevelopmentLandPage;