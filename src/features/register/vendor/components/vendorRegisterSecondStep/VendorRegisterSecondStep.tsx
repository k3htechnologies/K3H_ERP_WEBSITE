import DocumentUploadCard from "@/features/register/shared/components/DocumentUploadCard/DocumentUploadCard";
import type { vendorRegisterRequest } from "@/features/register/vendor/api/vendorRegister.request";
import { SinglePageSelection } from "@/shared/components/DropDown/SinglePageSelection";
import { Button } from "@/shared/components/Forms/Button";
import { Input } from "@/shared/components/Forms/Input";
import { usePreview } from "@/features/register/shared/hooks/usePreview";
import { useCountryStateCityDistrictVillageData } from "@/app/provider/CountryStateCityDistrictVillageProvider/CountryStateCityDistrictVillageProvider";

interface VendorRegisterSecondStepProps {
    formData: {
        values: vendorRegisterRequest;
        errors: Partial<Record<keyof vendorRegisterRequest, string>>;
        handleFieldChange: <K extends keyof vendorRegisterRequest>(
            field: K,
            value: vendorRegisterRequest[K],
        ) => void;
    };
    continueWithProfessionalInformation: () => void;
    backFromProfessionalInformation: () => void;
}


export default function VendorRegisterSecondStep({
    formData,
    continueWithProfessionalInformation,
    backFromProfessionalInformation
}: VendorRegisterSecondStepProps) {

    const { PanCardURL, GSTCertificateURL, AadharCardURL } = formData.values;

    const panCardPreview = usePreview(PanCardURL);
    const gstCertificatePreview = usePreview(GSTCertificateURL);
    const aadharCardPreview = usePreview(AadharCardURL);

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
    const selectedCityId = formData.values.CityMasterId
        ? Number(formData.values.CityMasterId)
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
        <>
            <div data-lenis-prevent className="mt-8 min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll">
                <div>
                    <Input
                        label="Address"
                        name="wardNumber"
                        placeholder="Enter Address"
                        value={formData.values.Address}
                        onChange={(e) =>
                            formData.handleFieldChange("Address", e.target.value)
                        }
                        required
                        error={formData.errors.Address}
                    />
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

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
                                formData.handleFieldChange("VillageMasterId", "");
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
                                formData.handleFieldChange("VillageMasterId", "");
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
                                formData.handleFieldChange("VillageMasterId", "");
                            }}
                            required={true}
                            error={formData.errors.DistrictMasterId}
                        />

                        {/* City */}
                        <SinglePageSelection
                            label="City / Taluka"
                            placeholder="Select City"
                            options={cityOptions}
                            value={selectedCityId || ""}
                            disabled={isLocationLoading || !selectedDistrictId}
                            onChange={(val) => {
                                const nextId = val ? String(val) : "";
                                formData.handleFieldChange("CityMasterId", nextId);
                                formData.handleFieldChange("VillageMasterId", "");
                            }}
                            required={true}
                            error={formData.errors.CityMasterId}
                        />
                    </div>

                    <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-6">
                        <Input
                            label="Pan Card Number"
                            name="panCardNumber"
                            placeholder="Enter Pan Card Number"
                            value={formData.values.PANCardNumber}
                            onChange={(e) =>
                                formData.handleFieldChange(
                                    "PANCardNumber",
                                    e.target.value.toUpperCase().slice(0, 10)
                                )
                            }
                            required
                            error={formData.errors.PANCardNumber}
                        />

                        <Input
                            label="GST Number"
                            name="gstNumber"
                            placeholder="Enter GST Number"
                            value={formData.values.GSTNumber}
                            onChange={(e) =>
                                formData.handleFieldChange(
                                    "GSTNumber",
                                    e.target.value.toUpperCase().slice(0, 15)
                                )
                            }
                            required
                            error={formData.errors.GSTNumber}
                        />

                        <Input
                            label="Aadhar Card Number"
                            name="aadharCardNumber"
                            placeholder="Enter Aadhar Card Number"
                            value={formData.values.AadharCardNumber}
                            onChange={(e) =>
                                formData.handleFieldChange(
                                    "AadharCardNumber",
                                    e.target.value.replace(/\D/g, "").slice(0, 12)
                                )
                            }
                            error={formData.errors.AadharCardNumber}
                        />

                    </div>

                    <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-6">

                        {/* PAN Photo */}

                        <DocumentUploadCard
                            variant="card"
                            label="PAN Card"
                            subLabel="Upload PAN Card"
                            accept="image/*"
                            file={PanCardURL}
                            previewUrl={panCardPreview}
                            onUpload={(file: File) => formData.handleFieldChange("PanCardURL", file)}
                            onRemove={() => formData.handleFieldChange("PanCardURL", null)}
                            mandatory={true}
                            error={formData.errors.PanCardURL}
                        />

                        <DocumentUploadCard
                            variant="card"
                            label="GST Certificate"
                            subLabel="Upload GST Certificate"
                            accept="image/*"
                            file={GSTCertificateURL}
                            previewUrl={gstCertificatePreview}
                            onUpload={(file: File) => formData.handleFieldChange("GSTCertificateURL", file)}
                            onRemove={() => formData.handleFieldChange("GSTCertificateURL", null)}
                            mandatory={true}
                            error={formData.errors.GSTCertificateURL}
                        />


                        <DocumentUploadCard
                            variant="card"
                            label="Aadhar Card"
                            subLabel="Upload Aadhar Card "
                            accept="image/*"
                            file={AadharCardURL}
                            previewUrl={aadharCardPreview}
                            onUpload={(file: File) => formData.handleFieldChange("AadharCardURL", file)}
                            onRemove={() => formData.handleFieldChange("AadharCardURL", null)}
                            error={formData.errors.AadharCardURL}
                        />
                    </div>


                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-between">
                        <Button
                            variant="outline"
                            className="h-11 w-full sm:w-33.75"
                            onClick={backFromProfessionalInformation}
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
                </div>
            </div>
        </>
    )
}