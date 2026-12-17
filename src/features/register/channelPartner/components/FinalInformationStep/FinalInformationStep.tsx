import { Input } from "@/shared/components/Forms/Input";
import { DatePickerInput } from "@/shared/components/Forms/DatePickerInput";
import type { ChannelPartnerRegistrationRequest } from "@/features/register/channelPartner/api/register.request";
import DocumentUploadCard from "@/features/register/shared/components/DocumentUploadCard/DocumentUploadCard";
import { usePreview } from "@/features/register/shared/hooks/usePreview";
import { Button } from "@/shared/components/Forms/Button";
import AsyncDropdown, {
    type DropdownOption,
    type LoadOptionsResult,
} from "@/shared/components/AsyncDropdown/AsyncDropdown";
import AsyncMultiDropdown from "@/shared/components/AsyncMultiDropdown/AsyncMultiDropdown";
import { EnquiryService } from "@/shared/components/EnquirySection/EnquirySection.service";

interface FinalInformationStepProps {
    formData: {
        values: ChannelPartnerRegistrationRequest;
        errors: Partial<Record<keyof ChannelPartnerRegistrationRequest, string>>;
        handleFieldChange: <K extends keyof ChannelPartnerRegistrationRequest>(
            field: K,
            value: ChannelPartnerRegistrationRequest[K],
        ) => void;
    };
    goToFinalInformation: () => void;
    submitRegistration: () => void;
    isSubmitting: boolean;
}

export default function FinalInformationStep({
    formData,
    goToFinalInformation,
    submitRegistration,
    isSubmitting,
}: FinalInformationStepProps) {

    const loadProjects = async ({
        page,
        pageSize,
    }: {
        page: number;
        pageSize: number;
    }): Promise<LoadOptionsResult> => {
        const response = await EnquiryService.apiCallFetchProjectsBasedOnLocation({
            pageNumber: page,
            pageSize,
        });
        if (response && response.Data && response.Data.length) {
            const data: DropdownOption[] = response.Data.map((project) => ({
                id: String(project.ProjectId),
                label: project.ProjectName,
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


    const { PanCardURL, GSTCertificateURL, AadharCardURL, AOPDocumentURL } = formData.values;
    const panCardPreview = usePreview(PanCardURL);
    const gstCertificatePreview = usePreview(GSTCertificateURL);
    const aadharCardPreview = usePreview(AadharCardURL);
    const aopDocumentPreview = usePreview(AOPDocumentURL);

    return (
        <>
            <div className="mt-8 flex min-h-0 flex-1 flex-col">
                <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll">
                    <div className="">
                        <label className="mb-3 block text-xs font-semibold  tracking-wider text-slate-500">
                            Document Details
                        </label>
                        <div className="mt-5">
                            <Input
                                label="Pan Card Number"
                                name="PanNumber"
                                placeholder="Enter Pan Card Number"
                                value={formData.values.PanNumber}
                                onChange={(e) =>
                                    formData.handleFieldChange(
                                        "PanNumber",
                                        e.target.value.toUpperCase().slice(0, 10)
                                    )
                                }
                            />

                            <div className="mt-5">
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
                                />
                            </div>

                            <div className="mt-5">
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
                                />
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-6">
                            <DocumentUploadCard
                                variant="card"
                                label="PAN Card"
                                subLabel="Upload PAN Card"
                                accept="image/*"
                                file={PanCardURL}
                                previewUrl={panCardPreview}
                                onUpload={(file: File) => formData.handleFieldChange("PanCardURL", file)}
                                onRemove={() => formData.handleFieldChange("PanCardURL", null)}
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
                            />
                        </div>
                    </div>

                    <div className="mt-5">
                        <label className="mb-3 block text-xs font-semibold  tracking-wider text-slate-500 mt-5">
                            Primary And Secondary Project Portfolio
                        </label>

                        <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
                            <AsyncDropdown
                                label="Primary Project Portfolio"
                                placeholder="Select primary project"
                                loadOptions={loadProjects}
                                value={formData.values.PrimaryProject}
                                onChange={(option) => {
                                    formData.handleFieldChange("PrimaryProjectPortfolioId", Number(option.id));
                                    formData.handleFieldChange("PrimaryProject", option);
                                }}
                                error={formData.errors.PrimaryProjectPortfolioId}
                            />

                            <AsyncMultiDropdown
                                label="Secondary Project Portfolio"
                                placeholder="Select secondary projects"
                                loadOptions={loadProjects}
                                value={formData.values.SecondaryProject ?? []}
                                onChange={(options) => {
                                    formData.handleFieldChange(
                                        "SecondaryProjectPortfolioId",
                                        options.length > 0
                                            ? options.map((opt) => opt.id).join(",")
                                            : null
                                    );
                                    formData.handleFieldChange(
                                        "SecondaryProject", options);
                                }}
                                error={formData.errors.SecondaryProjectPortfolioId}
                            />
                        </div>
                    </div>

                    <div className="AOP Details mt-6">

                        <DocumentUploadCard
                            variant="card"
                            label="Upload AOP Document"
                            subLabel="Select AOP Document"
                            accept="image/*"
                            file={AOPDocumentURL}
                            previewUrl={aopDocumentPreview}
                            onUpload={(file: File) => formData.handleFieldChange("AOPDocumentURL", file)}
                            onRemove={() => formData.handleFieldChange("AOPDocumentURL", null)}

                        />

                        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
                            <DatePickerInput
                                label="From Date"
                                name="AOPFromDate"
                                placeholder="DD-MM-YYYY"
                                value={formData.values.AOPFromDate}
                                onChange={(value) =>
                                    formData.handleFieldChange("AOPFromDate", value)
                                }
                                error={formData.errors.AOPFromDate}
                            />

                            <DatePickerInput
                                label="To Date"
                                name="AOPToDate"
                                placeholder="DD-MM-YYYY"
                                value={formData.values.AOPToDate}
                                onChange={(value) =>
                                    formData.handleFieldChange("AOPToDate", value)
                                }
                                minDate={formData.values.AOPFromDate ?? undefined}
                                error={formData.errors.AOPToDate}
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={goToFinalInformation}
                        className="w-44"
                    >
                        Previous
                    </Button>

                    <Button
                        type="button"
                        onClick={submitRegistration}
                        disabled={isSubmitting}
                        className="w-52"
                    >
                        {isSubmitting ? "Submitting..." : "Submit Registration"}
                    </Button>
                </div>
            </div>
        </>
    )
}