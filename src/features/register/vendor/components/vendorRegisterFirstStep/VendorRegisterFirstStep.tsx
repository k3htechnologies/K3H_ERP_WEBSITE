import type { vendorRegisterRequest } from "@/features/register/vendor/api/vendorRegister.request";
import { Button } from "@/shared/components/Forms/Button";
import { Input } from "@/shared/components/Forms/Input";
import { SinglePageSelection } from "@/shared/components/DropDown/SinglePageSelection";
import { OWNERSHIP_TYPE, VENDOR_COMPANY_TYPE, VENDOR_TYPE_OPTIONS } from "@/shared/constants/staticData";

interface vendorRegisterFirstStepProps {
    formData: {
        values: vendorRegisterRequest;
        errors: Partial<Record<keyof vendorRegisterRequest, string>>;
        handleFieldChange: <K extends keyof vendorRegisterRequest>(
            field: K,
            value: vendorRegisterRequest[K],
        ) => void;
    };
    continueWithBusinessInformation: () => void;
    backFromBusinessInformation: () => void;
}

export default function VendorRegisterFirstStep({
    formData,
    continueWithBusinessInformation,
    backFromBusinessInformation,
}: vendorRegisterFirstStepProps) {

    const BUSINESS_TYPE = [
        "Dealer",
        "Manufacturer",
        "Both",
    ];

    return (
        <>
            <div data-lenis-prevent className="mt-8 min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll">
                <div>
                    <div className="md:col-span-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

                            <Input
                                label="Vendor Name"
                                readOnly
                                name="Name"
                                placeholder="Enter Vendor Full Name"
                                value={formData.values.Name}
                                onChange={(e: any) =>
                                    formData.handleFieldChange("Name", e.target.value)
                                }
                            />
                            <SinglePageSelection
                                label="Vendor Type"
                                required
                                placeholder="Select Type"
                                options={VENDOR_TYPE_OPTIONS.map((opt) => ({
                                    label: opt.name,
                                    value: opt.id,
                                }))}
                                value={formData.values.VendorType}
                                onChange={(e) => formData.handleFieldChange("VendorType", String(e))}
                                error={formData.errors.VendorType}
                            />
                        </div>

                        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">

                            <Input
                                label="Contact Mobile Number"
                                readOnly
                                name="contactMobileNumber"
                                placeholder="Mobile Number"
                                value={formData.values.MobileNumber}
                                onChange={(e) => formData.handleFieldChange("MobileNumber", e.target.value.replace(/\D/g, "").slice(0, 10))}
                                maxLength={10}
                            />

                            <div>
                                <Input
                                    label="Email Id"
                                    name="contactEmailId"
                                    placeholder="Email Id "
                                    value={formData.values.EmailId}
                                    onChange={(e) => formData.handleFieldChange("EmailId", (e.target.value))}
                                    error={formData.errors.EmailId}
                                />
                            </div>

                        </div>
                        <div className="mt-5">
                            <Input
                                label="Company Name"
                                name="companyName"
                                required
                                placeholder="Company Name"
                                value={formData.values.CompanyName}
                                onChange={(e) =>
                                    formData.handleFieldChange("CompanyName", e.target.value)
                                }
                                error={formData.errors.CompanyName}
                            />
                        </div>

                        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                            <SinglePageSelection
                                label="Company Type"
                                required
                                placeholder="Select Company Type"
                                options={VENDOR_COMPANY_TYPE.map((opt) => ({
                                    label: opt.name,
                                    value: opt.id,
                                }))}
                                value={formData.values.CompanyType}
                                onChange={(e) => formData.handleFieldChange("CompanyType", String(e))}
                                error={formData.errors.CompanyType}
                            />

                            <SinglePageSelection
                                label="Ownership Type"
                                required
                                placeholder="Select Company Type"
                                options={OWNERSHIP_TYPE.map((opt) => ({
                                    label: opt.name,
                                    value: opt.id,
                                }))}
                                value={formData.values.OwnershipType}
                                onChange={(e) => formData.handleFieldChange("OwnershipType", String(e))}
                                error={formData.errors.OwnershipType}
                            />
                        </div>

                        <div>
                            <label className="mb-3 mt-5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Business Type <span className="text-red-500">*</span>
                            </label>

                            <div className="flex flex-wrap gap-3">
                                {BUSINESS_TYPE.map((VendorBusinessType) => {
                                    const selected = formData.values.VendorBusinessType === VendorBusinessType;
                                    return (
                                        <button
                                            key={VendorBusinessType}
                                            type="button"
                                            onClick={() =>
                                                formData.handleFieldChange("VendorBusinessType", VendorBusinessType)
                                            }
                                            className={`rounded-full border px-5 py-2 text-sm transition-all
                    ${selected
                                                    ? "border-primary bg-primary text-white"
                                                    : "border-slate-300 bg-white text-slate-700 hover:border-primary"
                                                }`}
                                        >
                                            {VendorBusinessType}
                                        </button>
                                    );
                                })}

                            </div>
                            {formData.errors.VendorBusinessType && (
                                <p className="mt-2 text-sm text-red-500">
                                    {formData.errors.VendorBusinessType}
                                </p>
                            )}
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
            </div>
        </>
    )
} 