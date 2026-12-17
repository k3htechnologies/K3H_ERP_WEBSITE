import useToast from "@/app/provider/ToastProvider/ToastProvider";
import { ToastContainer } from "@/shared/components/Toast";
import { useVendorRegistrationPage, type CurrentStep } from "@/features/register/vendor/hooks/useVendorRegistrationPage";
import ProgressBar from "@/features/register/shared/components/ProgressBar/ProgressBar";
import { Role } from "@/shared/constants";
import VendorRegisterFirstStep from "@/features/register/vendor/components/vendorRegisterFirstStep/VendorRegisterFirstStep";
import VendorRegisterSecondStep from "@/features/register/vendor/components/vendorRegisterSecondStep/VendorRegisterSecondStep";
import VendorRegisterThirdStep from "@/features/register/vendor/components/vendorRegistrationThirdStep/VendorRegisterThirdStep";
import RegistrationBasicInfoStep from "@/features/register/shared/components/RegistrationBasicInfoStep/RegistrationBasicInfoStep";

type StepHeading = {
  heading: string;
  subHeading: string;
};

export const STEP_HEADINGS: Record<CurrentStep, StepHeading> = {
  BASIC: {
    heading: "Vendor Registration",
    subHeading:
      "Join our trusted vendor network and access exclusive projects & benefits.",
  },
  BUSINESS: {
    heading: "Become A Registered Vendor",
    subHeading: "Become a part of our vendor network.",
  },
  PROFESSIONAL: {
    heading: "Address & Government Identifier",
    subHeading: "Provide your registered business address and government identification details.",
  },
  FINAL: {
    heading: "Material & Contract Management",
    subHeading: "Select the materials or contract services your company deals in.",
  },
};

const VendorRegistrationPage = () => {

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
    isSubmitting,
  } = useVendorRegistrationPage();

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
        <div className="relative z-10">
          <div className="relative z-10 flex min-h-screen items-center justify-center px-4 pt-40 pb-8">
            <div
              className={`w-full ${step.current === "PROFESSIONAL" ? "max-w-200" : "max-w-150"
                } h-[700px] rounded-[30px] border border-white/30 bg-white/70 p-8 shadow-2xl backdrop-blur-xl flex flex-col`}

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

              {step.current === "BASIC" && (
                <RegistrationBasicInfoStep
                  values={form.values}
                  onFieldChange={form.handleFieldChange}
                  module="VENDOR_MANAGEMENT"
                  role={Role.VENDOR}
                  onVerified={continueFromBasicInformation}
                />
              )}
              {step.current === "BUSINESS" && (
                <VendorRegisterFirstStep
                  formData={form}
                  continueWithBusinessInformation={
                    continueWithBusinessInformation
                  }
                  backFromBusinessInformation={backFromBusinessInformation}
                />
              )}
              {step.current === "PROFESSIONAL" && (
                <VendorRegisterSecondStep
                  formData={form}
                  continueWithProfessionalInformation={
                    continueWithProfessionalInformation
                  }
                  backFromProfessionalInformation={backFromProfessionalInformation}
                />
              )}
              {step.current === "FINAL" && (
                <VendorRegisterThirdStep
                  formData={form}
                  isSubmitting={isSubmitting}
                  goToBusinessInformation={backFromFinalInformation}
                  submitRegistration={register}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default VendorRegistrationPage;

