import FilterDropdown from "@/shared/components/FilterDropdown/FilterDropdown";
import type { vendorRegisterRequest } from "../../api/vendorRegister.request";
import { Button } from "@/shared/components/Forms/Button";
import { Input } from "@/shared/components/Forms/Input";
import { useEffect } from "react";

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

    const VENDOR_TYPE = [
        { label: 'Material', value: 'Material' },
        { label: 'Contractor', value: 'Contractor' },
        { label: 'Both', value: 'Both' },
    ]

    const COMPANY_TYPE = [
        { label: 'LLP', value: 'LLP' },
        { label: 'Partnership', value: 'Partnership' },
        { label: 'Private Limited Company', value: 'Private Limited Company' },
        { label: 'Proprietorship', value: 'Proprietorship' },
    ];

    const BUSINESS_TYPE = [
        "Dealer",
        "Manufacturer",
        "Both",
    ];

    const OWNERSHIP_TYPE = [
        { label: 'Owner', value: 'Owner' },
        { label: 'Partner', value: 'Partner' },
    ]

    // Default value for business value
    useEffect(() => {
        if (!formData.values.VendorBusinessType && BUSINESS_TYPE.length > 0) {
            formData.handleFieldChange("VendorBusinessType", BUSINESS_TYPE[0]);
        }
    }, []);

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
                                error={formData.errors.Name}
                            />

                            <FilterDropdown
                                label="Vendor Type"
                                name="vendorType"
                                placeholder="Select Vendor Type"
                                theme="light"
                                selectedOption={{
                                    label:
                                        VENDOR_TYPE.find(
                                            (b) => b.value === formData.values.VendorType
                                        )?.label || "Select Vendor Type",
                                    value: formData.values.VendorType,
                                }}
                                options={VENDOR_TYPE}
                                onChange={(opt) =>
                                    formData.handleFieldChange("VendorType", opt.value)
                                }
                                mandatory={true}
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
                                error={formData.errors.MobileNumber}
                                maxLength={10}
                            />

                            <div className="">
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
                                placeholder="Company Name"
                                value={formData.values.CompanyName}
                                onChange={(e) =>
                                    formData.handleFieldChange("CompanyName", e.target.value)
                                }
                                error={formData.errors.CompanyName}
                            />
                        </div>

                        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                            <FilterDropdown
                                label="Company Type"
                                name="companyType"
                                placeholder="Select Company Type"
                                theme="light"
                                selectedOption={{
                                    label:
                                        COMPANY_TYPE.find((b) => b.value === formData.values.CompanyType)?.label ||
                                        'Select Company Type',
                                    value: formData.values.CompanyType
                                }}
                                options={COMPANY_TYPE}
                                onChange={(opt) =>
                                    formData.handleFieldChange("CompanyType", opt.value)
                                }
                                mandatory={true}
                                error={formData.errors.CompanyType}
                            />

                            <FilterDropdown
                                label="Ownership Type"
                                name="ownershipType"
                                placeholder="Select Ownership Type"
                                theme="light"
                                selectedOption={{
                                    label:
                                        OWNERSHIP_TYPE.find(
                                            (b) => b.value === formData.values.OwnershipType
                                        )?.label || "Select Ownership Type",
                                    value: formData.values.OwnershipType,
                                }}
                                options={OWNERSHIP_TYPE}
                                onChange={(opt) =>
                                    formData.handleFieldChange("OwnershipType", opt.value)
                                }
                                mandatory={true}
                                error={formData.errors.OwnershipType}
                            />

                        </div>

                        <div>
                            <label className="mb-3 mt-5 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Business Type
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