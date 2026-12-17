import RegistrationBasicInfoStep from "@/features/register/shared/components/RegistrationBasicInfoStep/RegistrationBasicInfoStep";
import { useChannelPartnerRegistration, type CurrentStep } from "@/features/register/channelPartner/hooks/useChannelPartnerRegistration";
import { ToastContainer } from "@/shared/components/Toast";
import BusinessInformationStep from "@/features/register/channelPartner/components/BusinessInformationStep/BusinessInformationStep";
import ProgressBar from "@/features/register/shared/components/ProgressBar/ProgressBar";
import ProfessionalInformationStep from "@/features/register/channelPartner/components/ProfessionalInformationStep/ProfessionalInformationStep";
import FinalInformationStep from "@/features/register/channelPartner/components/FinalInformationStep/FinalInformationStep";
import { Role } from "@/shared/constants";
import useToast from "@/app/provider/ToastProvider/ToastProvider";

type StepHeading = {
  heading: string;
  subHeading: string;
};

const STEP_HEADINGS: Record<CurrentStep, StepHeading> = {
  BASIC: {
    heading: "Become a Channel Partner",
    subHeading:
      "Join our trusted partner network and access exclusive projects & benefits.",
  },
  BUSINESS: {
    heading: "Business Information",
    subHeading: "Tell us about your professional firm.",
  },
  PROFESSIONAL: {
    heading: "Professional Details",
    subHeading:
      "Configure your partner profile to receive tailored project updates and commission structures.",
  },
  FINAL: {
    heading: "Final Details",
    subHeading:
      "Upload your KYC and AOP documents to complete your registration.",
  },
};

const ChannelPartnerRegistrationPage = () => {
  const {
    step,
    form,
    continueFromBasicInformation,
    backFromBusinessInformation,
    backFromProfessionalInformation,
    backFromFinalInformation,
    continueWithBusinessInformation,
    continueWithProfessionalInformation,
    register,
    isSubmitting,
  } = useChannelPartnerRegistration();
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
            <div
              className={`w-full ${step.current === "PROFESSIONAL" || step.current === "FINAL" ? "max-w-200" : "max-w-150"} h-[700px] rounded-[30px] border border-white/30 bg-white/70 p-8 shadow-2xl backdrop-blur-xl flex flex-col`}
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
                  module="CHANNEL_PARTNER"
                  role={Role.CP}
                  onVerified={continueFromBasicInformation}
                />
              )}
              {step.current === "BUSINESS" && (
                <BusinessInformationStep
                  formData={form}
                  continueWithBusinessInformation={
                    continueWithBusinessInformation
                  }
                  backFromBusinessInformation={backFromBusinessInformation}
                />
              )}
              {step.current === "PROFESSIONAL" && (
                <ProfessionalInformationStep
                  formData={form}
                  goToProfessionalInformation={backFromProfessionalInformation}
                  continueWithProfessionalInformation={
                    continueWithProfessionalInformation
                  }
                />
              )}
              {step.current === "FINAL" && (
                <FinalInformationStep
                  formData={form}
                  goToFinalInformation={backFromFinalInformation}
                  submitRegistration={register}
                  isSubmitting={isSubmitting}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChannelPartnerRegistrationPage;
