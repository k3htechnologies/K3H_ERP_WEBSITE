import { useState } from "react";
import type { ChannelPartnerRegistrationRequest } from "../../api/register.request";
import { Input } from "@/shared/components/Forms/Input";
import { Checkbox } from "@/shared/components/Forms/Checkbox";
import { DatePickerInput } from "@/shared/components/Forms/DatePickerInput";
import { Button } from "@/shared/components/Forms/Button";
import { SinglePageSelection } from "@/shared/components/DropDown/SinglePageSelection";
import { COMPANY_TYPE_OPTIONS, FIRMS_TYPE_OPTIONS, TYPE_OPTIONS } from "@/shared/constants/staticData";
import AsyncDropdown, {
  type DropdownOption,
  type LoadOptionsResult,
} from "@/shared/components/AsyncDropdown/AsyncDropdown";
import { ChannelPartnerService } from "@/shared/static/ChannelPartnerList/ChannelPartner.service";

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
  const [_isReadOnly, setIsReadOnly] = useState(false);

  const [selectedCompany, setSelectedCompany] = useState<DropdownOption | null>(
    formData.values.CompanyName && formData.values.CompanyType === "Existing Company"
      ? {
        id: String(formData.values.ChannelPartnerId || formData.values.CompanyName),
        label: formData.values.CompanyName,
      }
      : null
  );

  const resetExistingCompanyData = () => {
    setSelectedCompany(null);
    formData.handleFieldChange("FirmsType", "");
  };

  const loadCompanies = async ({
    page,
    pageSize,
    keyword,
  }: {
    page: number;
    pageSize: number;
    keyword: string;
  }): Promise<LoadOptionsResult> => {
    const response = await ChannelPartnerService.apiCallPullChannelPartner({
      pageNumber: page,
      pageSize,
      companyName: keyword,
    });

    if (response && response.Data && response.Data.length) {
      const data: DropdownOption[] = response.Data.map((company) => ({
        id: String(company.ChannelPartnerId),
        label: company.CompanyName,
      }));
      return {
        data,
        totalRecords: response.TotalNumberOfRecord ?? 0,
      };
    }

    return {
      data: [],
      totalRecords: 0,
    };
  };

  const isExistingPartner = Number(formData.values.ChannelPartnerId || 0) > 0;
  return (
    <div data-lenis-prevent className="mt-8 min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll">
      <div className="md:col-span-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
          <Input
            label="Full Name"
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
            maxYear={new Date().getFullYear()}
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
            required
            error={formData.errors.AlternativeMobileNumber}
            maxLength={10}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 mt-5 gap-y-5">
          {!isExistingPartner && (
            <SinglePageSelection
              label="Company Type"
              placeholder="Select Company Type"
              options={COMPANY_TYPE_OPTIONS.map((opt) => ({
                label: opt.name,
                value: opt.id,
              }))}
              value={formData.values.CompanyType}
              onChange={(e) => {
                const value = String(e);
                formData.handleFieldChange("CompanyType", value);
                formData.handleFieldChange("CompanyName", "");

                if (value === "Existing Company") {
                  resetExistingCompanyData();
                  setIsReadOnly(true);
                } else {
                  setIsReadOnly(false);
                  resetExistingCompanyData();
                }
              }}
              error={formData.errors.CompanyType}
            />
          )}

          {isExistingPartner ? (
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
          ) : (
            <Input
              label="Company Name"
              required
              readOnly={formData.values.CompanyType !== "New Company"}
              placeholder="Enter Company Name"
              maxLength={250}
              value={formData.values.CompanyName ?? ""}
              onChange={(e) => {
                formData.handleFieldChange("CompanyName", e.target.value);
              }}
              error={formData.errors.CompanyName}
            />
          )}

          {formData.values.CompanyType === "Existing Company" && (
            <AsyncDropdown
              label="Company"
              mandatory
              placeholder="Select Company"
              loadOptions={loadCompanies}
              value={selectedCompany}
              error={formData.errors.CompanyName}
              onChange={(option) => {
                setSelectedCompany(option);
                formData.handleFieldChange("CompanyName", option.label);
              }}
            />
          )}

          <SinglePageSelection
            label="Firms Type"
            // disabled={isReadOnly}
            placeholder="Select your Firms Type"
            // required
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
            required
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
  );
}
