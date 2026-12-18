import type { RedevelopmentMainRequest } from "../../api/redevelopmentRegister.request";
import { Input } from "@/shared/components/Forms/Input";
import { Button } from "@/shared/components/Forms/Button";
import { SinglePageSelection } from "@/shared/components/DropDown/SinglePageSelection";
import { CATEGORY } from "@/shared/constants/staticData";
import { DatePickerInput } from "@/shared/components/Forms/DatePickerInput";
import DocumentUploadCard from "@/features/register/shared/components/DocumentUploadCard/DocumentUploadCard";
import { usePreview } from "@/features/register/shared/hooks/usePreview";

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

    const tenderPhoto = formData.values.TenderPhoto;
    const photoPreview = usePreview(tenderPhoto);

    const EXISTING_BUIDLING_TYPES = [
        "Residential",
        "Commercial",
        "Mixed Use (Residential + Retail)"
    ]
    return (
        <>
            <div data-lenis-prevent className="mt-8 min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll space-y-8">
                <div>
                    <SinglePageSelection
                        label="Category"
                        required
                        placeholder="Select Category"
                        options={CATEGORY.map((opt) => ({
                            label: opt.name,
                            value: opt.id,
                        }))}
                        value={formData.values.CategoryType}
                        onChange={(e) => formData.handleFieldChange("CategoryType", String(e))}
                        error={formData.errors.CategoryType}
                    />

                    {formData.values.CategoryType === 'Tender' && (
                        <>
                            <div className="mt-5 ">
                                <h1>Tender Amount Details</h1>

                                <div className=" grid grid-cols-2 gap-x-6 gap-y-6 mt-7">
                                    <Input
                                        label="Amount (₹)"
                                        name="Amount"
                                        placeholder="Enter Amount"
                                        value={formData.values.Amount}
                                        onChange={(e) =>
                                            formData.handleFieldChange("Amount", Number(e.target.value))
                                        }
                                        required
                                        error={formData.errors.Amount}
                                        maxLength={50}
                                    />

                                    <DatePickerInput
                                        label="Purchase Start Date"
                                        name="PurchaseStartDate"
                                        placeholder="DD-MM-YYYY"
                                        value={formData.values.PurchaseStartDate}
                                        onChange={(value) =>
                                            formData.handleFieldChange("PurchaseStartDate", value)
                                        }
                                        required
                                        error={formData.errors.PurchaseStartDate}
                                    />
                                    <DatePickerInput
                                        label="Purchase End Date"
                                        name="PurchaseEndDate"
                                        placeholder="DD-MM-YYYY"
                                        value={formData.values.PurchaseEndDate}
                                        onChange={(value) =>
                                            formData.handleFieldChange("PurchaseEndDate", value)
                                        }
                                        required
                                        error={formData.errors.PurchaseEndDate}
                                    />

                                    <Input
                                        label="EMD Amount (₹)"
                                        name="Amount"
                                        placeholder="Enter EMD Amount"
                                        value={formData.values.Amount}
                                        onChange={(e) =>
                                            formData.handleFieldChange("Amount", Number(e.target.value))
                                        }
                                        maxLength={50}
                                    />


                                </div>
                                <div className="mt-5">
                                    <DocumentUploadCard
                                        variant="dropzone"
                                        label="Tender Paper Cutout Image"
                                        actionText="Click to browse or drag & drop building photograph"
                                        subLabel="PNG, JPG or WEBP"
                                        accept="image/*"
                                        file={tenderPhoto}
                                        previewUrl={photoPreview}
                                        onUpload={(file: File) => { formData.handleFieldChange("TenderPhoto", file); }}
                                        onRemove={() => { formData.handleFieldChange("TenderPhoto", null) }}
                                        mandatory={true}
                                        error={formData.errors.TenderPhoto}
                                    />
                                </div>
                            </div>
                        </>
                    )}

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

                        <div className="mt-5">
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

                            <div className="mt-4">
                                <Input
                                    label="Number Of Existing Floors"
                                    name="numberOfExistingFloors"
                                    placeholder="Enter Number Of Existing Floors"
                                    value={formData.values.NumberOfExistingFloors ? String(formData.values.NumberOfExistingFloors) : ""}
                                    onChange={(e) => {
                                        const digits = e.target.value.replace(/\D/g, "");
                                        formData.handleFieldChange("NumberOfExistingFloors", digits ? Number(digits) : 0);
                                    }}
                                    maxLength={2}
                                />

                            </div>


                        </div>

                    </div>

                    <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <Input
                            label="Number Of Residential Units"
                            name="numberOfResidentialUnits"
                            placeholder="Enter Residential Units"
                            value={formData.values.NumberOfResidentialUnits ? String(formData.values.NumberOfResidentialUnits) : ""}
                            onChange={(e) => {
                                const digits = e.target.value.replace(/\D/g, "");
                                formData.handleFieldChange("NumberOfResidentialUnits", digits ? Number(digits) : 0);
                            }}
                            maxLength={2}
                        />
                        <Input
                            label="Number Of Commercial Units"
                            name="numberOfCommercialUnits"
                            placeholder="Enter Commercial Units"
                            value={formData.values.NumberOfCommercialUnits ? String(formData.values.NumberOfCommercialUnits) : ""}
                            onChange={(e) => {
                                const digits = e.target.value.replace(/\D/g, "");
                                formData.handleFieldChange("NumberOfCommercialUnits", digits ? Number(digits) : 0);
                            }}

                            maxLength={2}
                        />
                        <Input
                            label="Total Number Of Units"
                            name="totalNumberOfUnits"
                            readOnly
                            value={
                                (Number(formData.values.NumberOfResidentialUnits) || 0) +
                                    (Number(formData.values.NumberOfCommercialUnits) || 0)
                                    ? String(
                                        (Number(formData.values.NumberOfResidentialUnits) || 0) +
                                        (Number(formData.values.NumberOfCommercialUnits) || 0)
                                    )
                                    : ""
                            }
                        />
                    </div>

                    <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <Input
                            label="Total Area Utilized By Residential Units"
                            name="totalAreaUtilizedByResidentialUnits"
                            placeholder="Enter Area"
                            value={formData.values.AreaUtilizedByResidentialUnits ? String(formData.values.AreaUtilizedByResidentialUnits) : ""}
                            onChange={(e) => {
                                const digits = e.target.value.replace(/\D/g, "");
                                formData.handleFieldChange("AreaUtilizedByResidentialUnits", digits ? Number(digits) : 0);
                            }}

                            maxLength={10}
                        />
                        <Input
                            label="Total Area Utilized By Commercial Units"
                            name="totalAreaUtilizedByCommercialUnits"
                            placeholder="Enter Area"
                            value={formData.values.AreaUtilizedByCommercialUnits ? String(formData.values.AreaUtilizedByCommercialUnits) : ""}
                            onChange={(e) => {
                                const digits = e.target.value.replace(/\D/g, "");
                                formData.handleFieldChange("AreaUtilizedByCommercialUnits", digits ? Number(digits) : 0);
                            }}

                            maxLength={10}
                        />
                        <Input
                            label="Total Area Utilized By Units"
                            name="totalAreaUtilizedByUnits"
                            readOnly
                            value={
                                (Number(formData.values.AreaUtilizedByResidentialUnits) || 0) +
                                    (Number(formData.values.AreaUtilizedByCommercialUnits) || 0)
                                    ? String(
                                        (Number(formData.values.AreaUtilizedByResidentialUnits) || 0) +
                                        (Number(formData.values.AreaUtilizedByCommercialUnits) || 0)
                                    )
                                    : ""
                            }
                        />
                    </div>

                    <div>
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