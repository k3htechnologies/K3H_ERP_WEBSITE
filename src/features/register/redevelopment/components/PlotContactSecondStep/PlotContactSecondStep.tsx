import type { RedevelopmentMainRequest } from "../../api/redevelopmentRegister.request";
import { Input } from "@/shared/components/Forms/Input";
import { Button } from "@/shared/components/Forms/Button";

interface PlotContactSecondStepProps {
    formData: {
        values: RedevelopmentMainRequest;
        errors: Partial<Record<keyof RedevelopmentMainRequest, string>>;
        handleFieldChange: <K extends keyof RedevelopmentMainRequest>(
            field: K,
            value: RedevelopmentMainRequest[K],
        ) => void;
    };
    continueWithProfessionalInformation: () => void;
    backFromProfessionalInformation: () => void;


}

export default function PlotContactSecondStep({
    formData,
    continueWithProfessionalInformation,
    backFromProfessionalInformation

}
    : PlotContactSecondStepProps) {

    const EXISTING_BUIDLING_TYPES = [
        "Residential",
        "Commercial",
        "Mixed Use (Residential + Retail)"
    ]
    return (
        <>
            <div data-lenis-prevent className="mt-8 min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll space-y-8">
                <div>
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

                    <div className="grid grid-cols-2 gap-x-6 gap-y-6 mt-7">
                        <Input
                            label="Total Plot Area (SQ. MT.)"
                            name="totalPlotArea"
                            placeholder="Enter Total Plot Area"
                            value={formData.values.TotalPlotAreaSqM}
                            onChange={(e) =>
                                formData.handleFieldChange("TotalPlotAreaSqM", e.target.value)
                            }
                            required
                            error={formData.errors.TotalPlotAreaSqM}
                            maxLength={50}
                        />
                        <Input
                            label="Year Of Original Construction"
                            name="yearOfOriginalConstruction"
                            placeholder="Enter Year Of Original Construction"
                            value={formData.values.YearOfOriginalConstruction}
                            onChange={(e) => {
                                const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
                                formData.handleFieldChange("YearOfOriginalConstruction", digits);
                            }}
                            required
                            error={formData.errors.YearOfOriginalConstruction}
                        />
                    </div>

                    <div className="mt-7">
                        <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Existing Building Type
                        </label>
                        <div className="flex flex-wrap gap-3">
                            {EXISTING_BUIDLING_TYPES.map((ebt) => {
                                const selected = formData.values.ExistingBuildingType === ebt;
                                return (
                                    <button
                                        key={ebt}
                                        type="button"
                                        onClick={() =>
                                            formData.handleFieldChange("ExistingBuildingType", ebt)
                                        }
                                        className={`rounded-full border px-5 py-2 text-sm transition-all cursor-pointer
                                                   ${selected
                                                ? "border-primary bg-primary text-white"
                                                : "border-slate-300 bg-white text-slate-700 hover:border-primary"
                                            }`}
                                    >
                                        {ebt}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6">
                        <Input
                            label="Number Of Existing Floors"
                            name="numberOfExistingFloors"
                            placeholder="Enter Number Of Existing Floors"
                            value={formData.values.NumberOfExistingFloors ? String(formData.values.NumberOfExistingFloors) : ""}
                            onChange={(e) => {
                                const digits = e.target.value.replace(/\D/g, "");
                                formData.handleFieldChange("NumberOfExistingFloors", digits ? Number(digits) : 0);
                            }}
                            required
                            error={formData.errors.NumberOfExistingFloors}
                            maxLength={2}
                        />

                        <div>
                            <Input
                                label="Total Number Of Existing Flats"
                                name="totalNumberOfExistingFlats"
                                placeholder="Enter Total Number Of Existing Flats"
                                value={formData.values.TotalNumberExistingFlatsUnits ? String(formData.values.TotalNumberExistingFlatsUnits) : ""}
                                onChange={(e) => {
                                    const digits = e.target.value.replace(/\D/g, "");
                                    formData.handleFieldChange("TotalNumberExistingFlatsUnits", digits ? Number(digits) : 0);
                                }}
                                required
                                error={formData.errors.TotalNumberExistingFlatsUnits}
                                maxLength={3}
                            />
                        </div>
                    </div>

                    <div>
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

                        <div className="mt-5">
                            <Input
                                label="Identification Location "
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
                                label="Contact Person Name"
                                name="contactPersonName"
                                placeholder="Enter Contact Person Name"
                                value={formData.values.ContactPersonName ?? ""}
                                onChange={(e) => formData.handleFieldChange("ContactPersonName", e.target.value)}
                                required
                                error={formData.errors.ContactPersonName}
                                maxLength={100}
                            />
                        </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-6">
                        <Input
                            label="Contact Person Mobile Number"
                            name="contactPersonMobileNumber"
                            placeholder="Enter Contact Person Mobile Number"
                            value={formData.values.ContactPersonMobile ?? ""}
                            onChange={(e) => formData.handleFieldChange("ContactPersonMobile", e.target.value)}
                            required
                            error={formData.errors.ContactPersonMobile}
                            maxLength={10}
                        />

                        <div>
                            <Input
                                label="Contact Person Email-Id"
                                name="contactPersonEmail_id"
                                placeholder="Enter Contact Person Email-Id"
                                value={formData.values.ContactPersonEmail ?? ""}
                                onChange={(e) => formData.handleFieldChange("ContactPersonEmail", e.target.value)}
                                maxLength={250}
                                error={formData.errors.ContactPersonEmail}
                            />
                        </div>
                    </div>

                    <div className="mt-5">
                        <Input
                            label="Percentage Of Member In Favour (%)"
                            name="percentageOfMemberInFavour"
                            placeholder="Enter Percentage Of Member In Favour (%)"
                            value={formData.values.PercentageMemberInFavor ? String(formData.values.PercentageMemberInFavor) : ""}
                            onChange={(e) => {
                                const digits = e.target.value.replace(/\D/g, "");
                                formData.handleFieldChange("PercentageMemberInFavor", digits ? Number(digits) : 0);
                            }}
                            required
                            error={formData.errors.PercentageMemberInFavor}
                        />
                    </div>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-between">
                        <Button
                            variant="outline"
                            className="h-11 w-full sm:w-33.75"
                            // onClick={backFromBusinessInformation}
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
            </div >
        </>
    )
}