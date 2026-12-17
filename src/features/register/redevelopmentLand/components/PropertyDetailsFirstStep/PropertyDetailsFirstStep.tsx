import { SinglePageSelection } from "@/shared/components/DropDown/SinglePageSelection";
import type { RedevelopmentLandRequest } from "@/features/register/redevelopmentLand/api/redevelopmentLand.request";
import { Input } from "@/shared/components/Forms/Input";
import DocumentUploadCard from "@/features/register/shared/components/DocumentUploadCard/DocumentUploadCard";
import { useEffect, useState } from "react";
import { Button } from "@/shared/components/Forms/Button";
import { useCountryStateCityDistrictVillageData } from "@/app/provider/CountryStateCityDistrictVillageProvider/CountryStateCityDistrictVillageProvider";

interface PropertyDetailsFirstStepProps {
  formData: {
    values: RedevelopmentLandRequest;
    errors: Partial<Record<keyof RedevelopmentLandRequest, string>>;
    handleFieldChange: <K extends keyof RedevelopmentLandRequest>(
      field: K,
      value: RedevelopmentLandRequest[K],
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
  const [photoPreview, setPhotoPreview] = useState<string>("");

  useEffect(() => {
    if (!buildingPhoto) {
      setPhotoPreview("");
      return;
    }
    const objectUrl = URL.createObjectURL(buildingPhoto);
    setPhotoPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [buildingPhoto]);

  const handlePhotoUpload = (file: File) => {
    formData.handleFieldChange("Photo", file);
  };

  const removePhoto = () => {
    formData.handleFieldChange("Photo", null);
  };

  const {
    isLoading: isLocationLoading,
    countries,
    statesByCountryId,
    districtsByStateId,
    citiesByDistrictId,
  } = useCountryStateCityDistrictVillageData();

  const selectedCountryId = formData.values.CountryMasterId
    ? Number(formData.values.CountryMasterId)
    : null;
  const selectedStateId = formData.values.StateMasterId
    ? Number(formData.values.StateMasterId)
    : null;
  const selectedDistrictId = formData.values.DistrictMasterId
    ? Number(formData.values.DistrictMasterId)
    : null;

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
    <div className="mt-8 flex max-h-[70vh] flex-col">
      {/* Scrollable Form Fields */}
      <div
        data-lenis-prevent
        className="min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
          <div className="md:col-span-2">
            <Input
              label="Land Owner Name"
              required
              placeholder="Enter Land Owner Name"
              value={formData.values.LandOwnerName || ""}
              onChange={(e) =>
                formData.handleFieldChange("LandOwnerName", e.target.value)
              }
              error={formData.errors.LandOwnerName}
              maxLength={50}
            />
            <div className="mt-4">
              <Input
                label="Plot / CTS / Survey / Subdivision Number"
                name="subdivisionNumber"
                placeholder="Enter Plot Number"
                value={formData.values.PlotNumberCtsnumberSurveyNumberSubdivisionNumber || ""}
                onChange={(e) =>
                  formData.handleFieldChange("PlotNumberCtsnumberSurveyNumberSubdivisionNumber", e.target.value)
                }
                required
                error={formData.errors.PlotNumberCtsnumberSurveyNumberSubdivisionNumber}
                maxLength={60}
              />
            </div>
          </div>

          {/* Country */}
          <SinglePageSelection
            label="Country"
            placeholder="Select Country"
            options={countryOptions}
            value={selectedCountryId || ""}
            disabled={isLocationLoading}
            onChange={(val) => {
              const nextId = val ? String(val) : "";
              formData.handleFieldChange("CountryMasterId", nextId);
              formData.handleFieldChange("StateMasterId", "");
              formData.handleFieldChange("DistrictMasterId", "");
              formData.handleFieldChange("CityMasterId", "");
            }}
            required={true}
            error={formData.errors.CountryMasterId}
          />

          {/* State */}
          <SinglePageSelection
            label="State"
            placeholder="Select State"
            options={stateOptions}
            value={selectedStateId || ""}
            disabled={isLocationLoading || !selectedCountryId}
            onChange={(val) => {
              const nextId = val ? String(val) : "";
              formData.handleFieldChange("StateMasterId", nextId);
              formData.handleFieldChange("DistrictMasterId", "");
              formData.handleFieldChange("CityMasterId", "");
            }}
            required={true}
            error={formData.errors.StateMasterId}
          />

          {/* District */}
          <SinglePageSelection
            label="District"
            placeholder="Select District"
            options={districtOptions}
            value={selectedDistrictId || ""}
            disabled={isLocationLoading || !selectedStateId}
            onChange={(val) => {
              const nextId = val ? String(val) : "";
              formData.handleFieldChange("DistrictMasterId", nextId);
              formData.handleFieldChange("CityMasterId", "");
            }}
            required={true}
            error={formData.errors.DistrictMasterId}
          />

          {/* City */}
          <SinglePageSelection
            label="City / Taluka"
            placeholder="Select City"
            options={cityOptions}
            value={formData.values.CityMasterId ? Number(formData.values.CityMasterId) : ""}
            disabled={isLocationLoading || !selectedDistrictId}
            onChange={(val) => {
              formData.handleFieldChange("CityMasterId", val ? String(val) : "");
            }}
            required={true}
            error={formData.errors.CityMasterId}
          />
        </div>

        <div className="mt-5">
          <Input
            label="Pin Code"
            name="pinCode"
            placeholder="Enter 6-digit Pin Code (e.g. 400503)"
            value={formData.values.PinCode}
            maxLength={6}
            onChange={(e) =>
              formData.handleFieldChange("PinCode", e.target.value)
            }
            required
            error={formData.errors.PinCode}
          />
        </div>

        <div className="md:col-span-2 mt-5">
          <DocumentUploadCard
            variant="dropzone"
            label="Land Photograph"
            actionText="Click to browse or drag & drop land photograph"
            subLabel="PNG, JPG or WEBP"
            accept="image/*"
            file={buildingPhoto}
            previewUrl={photoPreview}
            onUpload={handlePhotoUpload}
            onRemove={removePhoto}
            mandatory={true}
            error={formData.errors.Photo}
          />
        </div>

        <div className="md:col-span-2 mt-5">
          <Input
            label="Land Address"
            name="landAddress"
            placeholder="Enter Land Address"
            value={formData.values.LandAddress || ""}
            onChange={(e) =>
              formData.handleFieldChange("LandAddress", e.target.value)
            }
            required
            error={formData.errors.LandAddress}
            maxLength={150}
          />
        </div>
      </div>

      {/* Sticky Footer Buttons */}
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