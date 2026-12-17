import { Input } from "@/shared/components/Forms/Input";
import type { RedevelopmentLandRequest } from "@/features/register/redevelopmentLand/api/redevelopmentLand.request";
import { Button } from "@/shared/components/Forms/Button";

interface PlotAndContactInformationSecondStepProps {
    formData: {
        values: RedevelopmentLandRequest;
        errors: Partial<Record<keyof RedevelopmentLandRequest, string>>;
        handleFieldChange: <K extends keyof RedevelopmentLandRequest>(
            field: K,
            value: RedevelopmentLandRequest[K],
        ) => void;
    };

    continueWithProfessionalInformation: () => void;
    backFromProfessionalInformation: () => void;
}


export default function PlotAndContactInformationSecondStep({
    formData,

    continueWithProfessionalInformation,
    backFromProfessionalInformation
}: PlotAndContactInformationSecondStepProps) {

    return (
        <>
            <div className="mt-8 flex max-h-[70vh] flex-col">
                {/* Scrollable Form Fields */}
                <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll">
                    <div>
                        <Input
                            label="Ward Number / Zone"
                            name="wardNumber"
                            placeholder="Enter Ward Number / Zone"
                            value={formData.values.WardNumberZone || ""}
                            onChange={(e) =>
                                formData.handleFieldChange("WardNumberZone", e.target.value)
                            }
                            error={formData.errors.WardNumberZone}
                        />

                        <div className="grid grid-cols-2 gap-x-6 gap-y-6 mt-7">
                            <Input
                                label="Total Plot Area (sq. mt.)"
                                name="totalPlotArea"
                                placeholder="Enter Total Plot Area"
                                value={String(formData.values.TotalPlotAreaSqM || "")}
                                onChange={(e) =>
                                    formData.handleFieldChange("TotalPlotAreaSqM", Number(e.target.value))
                                }
                                required
                                error={formData.errors.TotalPlotAreaSqM}
                            />

                            <Input
                                label="Latitude & Longitude"
                                name="latituteLongitude"
                                placeholder="Enter Latitude & Longitude"
                                value={formData.values.LatitudeLongitude || ""}
                                onChange={(e) =>
                                    formData.handleFieldChange("LatitudeLongitude", e.target.value)
                                }
                                error={formData.errors.LatitudeLongitude}
                            />
                        </div>

                        <div className="mt-4">
                            <Input
                                label="Identification Location (For GIS Mapping)"
                                name="identificationLocation"
                                placeholder="Enter Identification Location"
                                value={formData.values.IdentificationLocation || ""}
                                onChange={(e) =>
                                    formData.handleFieldChange("IdentificationLocation", e.target.value)
                                }
                                required
                                error={formData.errors.IdentificationLocation}
                            />
                        </div>

                        <div className="mt-5">
                            <Input
                                label="Contact Person Land Name"
                                name="contactPersonName"
                                placeholder="Enter Contact Person Name"
                                value={formData.values.ContactPersonName || ""}
                                onChange={(e) =>
                                    formData.handleFieldChange("ContactPersonName", e.target.value)
                                }
                                required
                                error={formData.errors.ContactPersonName}
                            />

                        </div>

                        <div className="mt-5">
                            <Input
                                label="Contact Person Mobile Number"
                                name="contactPersonMobileNumber"
                                placeholder="Enter Contact Person Mobile Number"
                                value={formData.values.ContactPersonMobile || ""}
                                onChange={(e) =>
                                    formData.handleFieldChange("ContactPersonMobile", e.target.value)
                                }
                                maxLength={10}
                                required
                                error={formData.errors.ContactPersonMobile}
                            />

                        </div>

                        <div className="mt-5">
                            <Input
                                label="Contact Person Email-Id"
                                name="contactPersonEmail_id"
                                placeholder="Enter Contact Person Email-Id"
                                value={formData.values.ContactPersonEmail || ""}
                                onChange={(e) =>
                                    formData.handleFieldChange("ContactPersonEmail", e.target.value)
                                }
                                required
                                error={formData.errors.ContactPersonEmail}
                            />

                        </div>

                    </div>
                </div>

                {/* Sticky Footer Buttons */}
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
        </>
    )
}