import { Button } from "@/shared/components/Forms/Button";
import type { ChannelPartnerRegistrationRequest } from "../../api/register.request";
import { Input } from "@/shared/components/Forms/Input";
import { useCountryStateCityDistrictVillageData } from "@/app/provider/CountryStateCityDistrictVillageProvider/CountryStateCityDistrictVillageProvider";
import { SinglePageSelection } from "@/shared/components/DropDown/SinglePageSelection";

interface ProfessionalInformationStepProps {
  formData: {
    values: ChannelPartnerRegistrationRequest;
    errors: Partial<Record<keyof ChannelPartnerRegistrationRequest, string>>;
    handleFieldChange: <K extends keyof ChannelPartnerRegistrationRequest>(
      field: K,
      value: ChannelPartnerRegistrationRequest[K],
    ) => void;
  };
  goToBusinessInformation: () => void;
  continueWithProfessionalInformation: () => void;
}

const DESIGNATIONS = [
  {
    id: "Business Head",
    title: "Business Head",
    description: "Leads Business Operations",
  },
  {
    id: "Cluster Head",
    title: "Cluster Head",
    description: "Manages Regional Teams",
  },
  {
    id: "Owner",
    title: "Owner",
    description: "Firm Owner",
  },
  {
    id: "Partner",
    title: "Partner",
    description: "Business Partner",
  },
  {
    id: "Team Member",
    title: "Team Member",
    description: "Sales Team Member",
  },
];

const SPECIALITIES = [
  "Commercial Sale",
  "Commercial Leasing",
  "Residential Sale",
  "Commercial + Residential Sale",
];

export default function ProfessionalInformationStep({
  formData,
  goToBusinessInformation,
  continueWithProfessionalInformation,
}: ProfessionalInformationStepProps) {

  const {
    isLoading: isLocationLoading,
    countries,
    statesByCountryId,
    districtsByStateId,
    citiesByDistrictId,
    villagesByCityId
  } = useCountryStateCityDistrictVillageData();

  const selectedCountryId = formData.values.CountryMasterId || null;
  const selectedStateId = formData.values.StateMasterId || null;
  const selectedDistrictId = formData.values.DistrictMasterId || null;
  const selectedCityId = formData.values.CityMasterId || null;

  const countryOptions = countries.map((c) => ({
    label: c.name,
    value: c.id,
  }));

  const stateOptions =
    selectedCountryId != null
      ? (statesByCountryId[selectedCountryId] || []).map((s) => ({
        label: s.name,
        value: s.id,
      }))
      : [];

  const districtOptions =
    selectedStateId != null
      ? (districtsByStateId[selectedStateId] || []).map((d) => ({
        label: d.name,
        value: d.id,
      }))
      : [];

  const cityOptions =
    selectedDistrictId != null
      ? (citiesByDistrictId[selectedDistrictId] || []).map((c) => ({
        label: c.name,
        value: c.id,
      }))
      : [];

  const villageOptions =
    selectedCityId != null
      ? (villagesByCityId[selectedCityId] || []).map((v) => ({
        label: v.name,
        value: v.id,
      }))
      : [];

  return (
    <>
      <div data-lenis-prevent className="mt-8 min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll space-y-8">
        <div>
          <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Select Designation <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            {DESIGNATIONS.map((designation) => {
              const isSelected = formData.values.Designation === designation.id;
              return (
                <button
                  key={designation.id}
                  type="button"
                  onClick={() =>
                    formData.handleFieldChange("Designation", designation.id)
                  }
                  className={`rounded-xl border p-4 text-center transition-all
                    ${isSelected
                      ? "border-primary bg-[#CEE8F2]"
                      : "border-slate-200 bg-white hover:border-primary"
                    }`}
                >
                  <h3 className="font-medium text-slate-900">
                    {designation.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500">
                    {designation.description}
                  </p>
                </button>
              );
            })}
          </div>

          {formData.errors.Designation && (
            <p className="mt-2 text-sm text-red-500">
              {formData.errors.Designation}
            </p>
          )}
        </div>
        <div>
          <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Speciality <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {SPECIALITIES.map((speciality) => {
              const selected = formData.values.Speciality === speciality;
              return (
                <button
                  key={speciality}
                  type="button"
                  onClick={() =>
                    formData.handleFieldChange("Speciality", speciality)
                  }
                  className={`rounded-full border px-5 py-2 text-sm transition-all
                    ${selected
                      ? "border-primary bg-primary text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-primary"
                    }`}
                >
                  {speciality}
                </button>
              );
            })}
          </div>
          {formData.errors.Speciality && (
            <p className="mt-2 text-sm text-red-500">
              {formData.errors.Speciality}
            </p>
          )}
        </div>

        <div>
          <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Address Details
          </label>

          <div className="mt-5">
            <SinglePageSelection
              label="Country"
              placeholder="Select Country"
              options={countryOptions}
              value={formData.values.CountryMasterId || ""}
              disabled={isLocationLoading}
              onChange={(val) => {
                const nextId = val ? Number(val) : 0;
                formData.handleFieldChange("CountryMasterId", nextId);
                formData.handleFieldChange("StateMasterId", 0);
                formData.handleFieldChange("DistrictMasterId", 0);
                formData.handleFieldChange("CityMasterId", 0);
                formData.handleFieldChange("VillageMasterId", 0);
              }}
              required={true}
              error={formData.errors.CountryMasterId}
            />

          </div>


          <div className="mt-5">
            {/* State */}
            <SinglePageSelection
              label="State"
              placeholder="Select State"
              options={stateOptions}
              value={formData.values.StateMasterId || ""}
              disabled={isLocationLoading || !selectedCountryId}
              onChange={(val) => {
                const nextId = val ? Number(val) : 0;
                formData.handleFieldChange("StateMasterId", nextId);
                formData.handleFieldChange("DistrictMasterId", 0);
                formData.handleFieldChange("CityMasterId", 0);
                formData.handleFieldChange("VillageMasterId", 0);
              }}
              required={true}
              error={formData.errors.StateMasterId}
            />

          </div>

          <div className="mt-5">
            {/* District */}
            <SinglePageSelection
              label="District"
              placeholder="Select District"
              options={districtOptions}
              value={formData.values.DistrictMasterId || ""}
              disabled={isLocationLoading || !selectedStateId}
              onChange={(val) => {
                const nextId = val ? Number(val) : 0;
                formData.handleFieldChange("DistrictMasterId", nextId);
                formData.handleFieldChange("CityMasterId", 0);
                formData.handleFieldChange("VillageMasterId", 0);
              }}
              required={true}
              error={formData.errors.DistrictMasterId}
            />
          </div>

          <div className="mt-5">
            {/* City */}
            <SinglePageSelection
              label="City / Taluka"
              placeholder="Select City"
              options={cityOptions}
              value={formData.values.CityMasterId || ""}
              disabled={isLocationLoading || !selectedDistrictId}
              onChange={(val) => {
                const nextId = val ? Number(val) : 0;
                formData.handleFieldChange("CityMasterId", nextId);
                formData.handleFieldChange("VillageMasterId", 0);
              }}
              required={true}
              error={formData.errors.CityMasterId}
            />
          </div>


          <div className="mt-5">
            {/* Village */}
            <SinglePageSelection
              label="Village"
              placeholder="Select Village"
              options={villageOptions}
              value={formData.values.VillageMasterId || ""}
              disabled={isLocationLoading || !selectedCityId}
              onChange={(val) => {
                formData.handleFieldChange("VillageMasterId", val ? Number(val) : 0);
              }}
              required={true}
              error={formData.errors.VillageMasterId}
            />
          </div>
          <div className="mt-5">
            <Input
              label="Office Address"
              required
              placeholder="Enter Office Number "
              value={formData.values.OfficeAddress}
              onChange={(e) => {
                formData.handleFieldChange("OfficeAddress", e.target.value);
              }}
              error={formData.errors.OfficeAddress}
            />
          </div>
        </div>

        <hr />

      </div>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-between">
        <Button
          variant="outline"
          className="h-11 w-full sm:w-33.75"
          onClick={goToBusinessInformation}
        >
          Previous
        </Button>
        <Button
          className="h-11 w-full sm:w-41.25"
          onClick={continueWithProfessionalInformation}
        >
          Continue
        </Button>
      </div>
    </>
  );
}
