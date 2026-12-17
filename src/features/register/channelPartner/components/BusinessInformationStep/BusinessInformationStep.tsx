import type { ChannelPartnerRegistrationRequest } from "@/features/register/channelPartner/api/register.request";
import { Input } from "@/shared/components/Forms/Input";
import { Checkbox } from "@/shared/components/Forms/Checkbox";
import { DatePickerInput } from "@/shared/components/Forms/DatePickerInput";
import { Button } from "@/shared/components/Forms/Button";
import { SinglePageSelection } from "@/shared/components/DropDown/SinglePageSelection";
import { FIRMS_TYPE_OPTIONS, TYPE_OPTIONS } from "@/shared/constants/staticData";

interface BusinessInformationStepProps {
  formData: {
    values: ChannelPartnerRegistrationRequest;
    errors: Partial<Record<keyof ChannelPartnerRegistrationRequest, string>>;
    handleFieldChange: <K extends keyof ChannelPartnerRegistrationRequest>(
      field: K,
      value: ChannelPartnerRegistrationRequest[K],
    ) => void;
  };
  continueWithBusinessInformation: () => void;
  backFromBusinessInformation: () => void;
}

export default function BusinessInformationStep({
  formData,
  continueWithBusinessInformation,
  backFromBusinessInformation,
}: BusinessInformationStepProps) {

  return (
    <div data-lenis-prevent className="mt-8 min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll">
      <div>
        <div className="md:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
            <Input
              label="Full Name"
              readOnly
              required
              placeholder="Enter Full Name"
              value={formData.values.Name}
              onChange={(e) => {
                formData.handleFieldChange("Name", e.target.value);
              }}
              error={formData.errors.Name}
            />

            <DatePickerInput
              label="Date Of Birth"
              name="DateOfBirth"
              placeholder="DD-MM-YYYY"
              value={formData.values.DateOfBirth}
              onChange={(value) => formData.handleFieldChange("DateOfBirth", value)}
              error={formData.errors.DateOfBirth}
              maxDate={new Date()}
            />
            <Input
              label="Mobile Number"
              name="MobileNumber"
              placeholder="Enter Mobile Number"
              value={formData.values.MobileNumber ?? ""}
              onChange={(e) => formData.handleFieldChange("MobileNumber", e.target.value)}
              required
              error={formData.errors.MobileNumber}
              maxLength={10}
              readOnly
            />

            <Input
              label="Email Id"
              name="contactEmailId"
              placeholder="Email Id "
              value={formData.values.EmailId}
              onChange={(e) => formData.handleFieldChange("EmailId", (e.target.value))}
              error={formData.errors.EmailId}
            />

            <Input
              label="Alternative Mobile Number"
              name="AlternativeMobileNumber"
              placeholder="Enter Alternative Mobile Number"
              value={formData.values.AlternativeMobileNumber ?? ""}
              onChange={(e) => formData.handleFieldChange("AlternativeMobileNumber", e.target.value)}
              error={formData.errors.AlternativeMobileNumber}
              maxLength={10}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 mt-5 gap-y-5">

            <Input
              label="Company Name"
              required
              placeholder="Enter Company Name"
              maxLength={250}
              value={formData.values.CompanyName ?? ""}
              onChange={(e) => {
                formData.handleFieldChange("CompanyName", e.target.value);
              }}
              error={formData.errors.CompanyName}
            />

            <SinglePageSelection
              label="Firms Type"
              required
              placeholder="Select your Firms Type"
              options={FIRMS_TYPE_OPTIONS.map((opt) => ({
                label: opt.name,
                value: opt.id,
              }))}
              value={formData.values.FirmsType}
              onChange={(e) => formData.handleFieldChange("FirmsType", String(e))}
              error={formData.errors.FirmsType}
            />
          </div>

          <div className="mt-4">
            <SinglePageSelection
              label="Type"
              required
              placeholder="Select Type"
              options={TYPE_OPTIONS.map((opt) => ({
                label: opt.name,
                value: opt.id,
              }))}
              value={formData.values.Type}
              onChange={(e) => formData.handleFieldChange("Type", String(e))}
              error={formData.errors.Type}
            />
          </div>

          <div className="mt-4">
            <Input
              label="Website URL"
              placeholder="Enter Website URl"
              value={formData.values.WebsiteURL}
              onChange={(e) => {
                formData.handleFieldChange("WebsiteURL", e.target.value.replace(/\s+/g, ""));
              }}
              onKeyDown={(e) => {
                if (e.key === " ") {
                  e.preventDefault();
                }
              }}
              error={formData.errors.WebsiteURL}
            />
          </div>

          <div className="mt-4 border-b border-slate-200 pb-2">
            <Checkbox
              label="Do you have RERA Number?"
              checked={formData.values.IsRERANumber === "true"}
              onChange={(e) => {
                const checked = e.target.checked;
                formData.handleFieldChange("IsRERANumber", checked ? "true" : "false");
                if (!checked) {
                  formData.handleFieldChange("RERANumber", "");
                }
              }}
            />
          </div>

          <div className="mt-4">
            <Input
              label="RERA Number"
              required={formData.values.IsRERANumber === "true"}
              value={formData.values.RERANumber}
              onChange={(e) => {
                formData.handleFieldChange("RERANumber", e.target.value);
              }}
              error={formData.errors.RERANumber}
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-between">
          <Button
            variant="outline"
            className="h-11 w-full sm:w-33.75"
            onClick={backFromBusinessInformation}
          >
            Previous
          </Button>
          <Button
            className="h-11 w-full sm:w-41.25"
            onClick={continueWithBusinessInformation}
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
