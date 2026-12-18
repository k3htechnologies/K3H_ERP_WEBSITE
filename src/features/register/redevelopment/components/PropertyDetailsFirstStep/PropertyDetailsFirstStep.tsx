import { SinglePageSelection } from "@/shared/components/DropDown/SinglePageSelection";
import type { RedevelopmentMainRequest } from "../../api/redevelopmentRegister.request";
import { Input } from "@/shared/components/Forms/Input";
import DocumentUploadCard from "@/features/register/shared/components/DocumentUploadCard/DocumentUploadCard";
import { Button } from "@/shared/components/Forms/Button";
import { useCountryStateCityDistrictVillageData } from "@/app/provider/CountryStateCityDistrictVillageProvider/CountryStateCityDistrictVillageProvider";
import { usePreview } from "@/features/register/shared/hooks/usePreview";

interface PropertyDetailsFirstStepProps {
  formData: {
    values: RedevelopmentMainRequest;
    errors: Partial<Record<keyof RedevelopmentMainRequest, string>>;
    handleFieldChange: <K extends keyof RedevelopmentMainRequest>(
      field: K,
      value: RedevelopmentMainRequest[K],
    ) => void;
  };
  continueWithBusinessInformation: () => void;
  backFromBusinessInformation: () => void;
}

export default function PropertyDetailsFirstStep({
  formData,
  continueWithBusinessInformation,
  backFromBusinessInformation,
}: PropertyDetailsFirstStepProps) {
  const buildingPhoto = formData.values.Photo;

  const { Photo } = formData.values;
  const photoPreview = usePreview(Photo);

  // const [photoPreview, setPhotoPreview] = useState<string>("");

  const {
    isLoading: isLocationLoading,
    countries,
    statesByCountryId,
    districtsByStateId,
    citiesByDistrictId,
  } = useCountryStateCityDistrictVillageData();

  const selectedCountryId = formData.values.CountryMasterId || null;
  const selectedStateId = formData.values.StateMasterId || null;
  const selectedDistrictId = formData.values.DistrictMasterId || null;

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

  return (
    <div className="mt-8 flex min-h-0 flex-1 flex-col">
      {/* Scrollable Form Content */}
      <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

          {/* Building Name */}
          <div className="md:col-span-2">
            <Input
              label="Building Name"
              required
              placeholder="Enter Building Name"
              value={formData.values.BuildingName}
              onChange={(e) =>
                formData.handleFieldChange("BuildingName", e.target.value)
              }
              error={formData.errors.BuildingName}
            />


          </div>

          {/* Country */}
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
            }}
            required={true}
            error={formData.errors.CountryMasterId}
          />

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
            }}
            required={true}
            error={formData.errors.StateMasterId}
          />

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
            }}
            required={true}
            error={formData.errors.DistrictMasterId}
          />

          {/* City */}
          <SinglePageSelection
            label="City / Taluka"
            placeholder="Select City"
            options={cityOptions}
            value={formData.values.CityMasterId || ""}
            disabled={isLocationLoading || !selectedDistrictId}
            onChange={(val) => {
              formData.handleFieldChange("CityMasterId", val ? Number(val) : 0);
            }}
            required={true}
            error={formData.errors.CityMasterId}
          />
        </div>

        {/* Pin Code */}
        <div className="mt-5">
          <Input
            label="Pin Code"
            name="pinCode"
            placeholder="Enter 6-digit Pin Code (e.g. 400503)"
            value={formData.values.PinCode ?? ""}
            maxLength={6}
            onChange={(e) =>
              formData.handleFieldChange("PinCode", e.target.value)
            }
            required
            error={formData.errors.PinCode}
          />
        </div>

        <div className="mt-4">
          <Input
            label="Ward Number / Zone"
            name="wardNumber"
            placeholder="Enter Ward Number / Zone"
            value={formData.values.WardNumberZone ?? ""}
            onChange={(e) =>
              formData.handleFieldChange("WardNumberZone", e.target.value)
            }
            error={formData.errors.WardNumberZone}
          />

        </div>

        <div className="mt-4">
          <Input
            label="Plot / CTS / Survey / Subdivision Number"
            name="subdivisionNumber"
            placeholder="Enter Plot Number"
            value={formData.values.PlotNumberCtsnumberSurveyNumberSubdivisionNumber ?? ""}
            onChange={(e) =>
              formData.handleFieldChange("PlotNumberCtsnumberSurveyNumberSubdivisionNumber", e.target.value)
            }
            required
            error={formData.errors.PlotNumberCtsnumberSurveyNumberSubdivisionNumber}
          />
        </div>

        {/* Building Photograph */}
        <div className="mt-5">
          <DocumentUploadCard
            variant="dropzone"
            label="Building Photograph"
            actionText="Click to browse or drag & drop building photograph"
            subLabel="PNG, JPG or WEBP"
            accept="image/*"
            file={buildingPhoto}
            previewUrl={photoPreview}
            onUpload={(file: File) => { formData.handleFieldChange("Photo", file); }}
            onRemove={() => { formData.handleFieldChange("Photo", null) }}
            mandatory={true}
            error={formData.errors.Photo}
          />
        </div>

        {/* Building Address */}
        <div className="mt-5">
          <Input
            label="Building Address"
            name="buildingAddress"
            placeholder="Enter Building Address"
            value={formData.values.BuildingAddress ?? ""}
            onChange={(e) =>
              formData.handleFieldChange("BuildingAddress", e.target.value)
            }
            required
            error={formData.errors.BuildingAddress}
          />
        </div>

        <div className="mt-5">
          <Input
            label="Identification And Location "
            name="identificationLocation"
            placeholder="Enter Identification Location"
            value={formData.values.IdentificationLocation ?? ""}
            onChange={(e) => formData.handleFieldChange("IdentificationLocation", e.target.value)}
            required
            error={formData.errors.IdentificationLocation}
          />
        </div>

        <div className="mt-5">
          <Input
            label="Latitude & Longitude (For GIS Mapping)"
            name="latituteLongitude"
            placeholder="Enter Latitude & Longitude"
            value={formData.values.LatitudeLongitude ?? ""}
            onChange={(e) => formData.handleFieldChange("LatitudeLongitude", e.target.value)}
            error={formData.errors.LatitudeLongitude}
            maxLength={50}
          />

        </div>
      </div>

      {/* Fixed Buttons */}
      <div className="mt-6 shrink-0 flex flex-col gap-4 sm:flex-row sm:justify-between">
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