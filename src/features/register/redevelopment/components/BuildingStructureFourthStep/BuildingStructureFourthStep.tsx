import InputField from "@/shared/components/InputField/InputField";
import type { RedevelopmentMainRequest } from "../../api/redevelopmentRegister.request";
import FilterDropdown from "@/shared/components/FilterDropdown/FilterDropdown";
import { Button } from "@/shared/components/Forms/Button";

interface BuildingStructureFourthStepProps {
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

const BUILDING_STRUCTURE_VALUES: {
    key: keyof RedevelopmentMainRequest;
    label: string;
}[] =
    [
        { key: "IsLiftAvailable", label: "Lift Available?" },
        { key: "IsFireSafetyProvisionspresent", label: "Fire Safety Provisions Present?" },
        { key: "IsPlotUnderLitigationStayOrders", label: "Plot Under Litigation / Stay Orders?" },
        { key: "IsConveyanceDeed", label: "Conveyance Deed?" },

    ]

export default function BuildingStructureFourthStep({
    formData,
    continueWithBusinessInformation,
    backFromBusinessInformation }
    : BuildingStructureFourthStepProps) {

    const CONSTRUCTION_TYPE = [
        { label: "RCC", value: "RCC" },
        { label: "Load - Bearing", value: "Load - Bearing" }
    ]

    return (
        <>
            <div data-lenis-prevent className="mt-8 min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll space-y-8">
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                    <InputField
                        label="Number of Existing Building / Wings"
                        name="NumberOfExistingBuildings"
                        placeholder="Enter Number of Existing Building / Wings"
                        value={String(formData.values.NumberOfExistingBuildings)}
                        onChange={(e) =>
                            formData.handleFieldChange("NumberOfExistingBuildings", Number(e.target.value))
                        }
                        mandatory={true}
                        error={formData.errors.NumberOfExistingBuildings}

                    />
                    <InputField
                        label="Number Of Floor Per Wings"
                        name="numberOfFloorPerWing"
                        placeholder="Enter Number Of Floor Per Wing"
                        value={String(formData.values.NumberOfFloorPerWings)}
                        onChange={(e) =>
                            formData.handleFieldChange("NumberOfFloorPerWings", Number(e.target.value))
                        }
                        mandatory={true}
                        error={formData.errors.NumberOfFloorPerWings}
                    />
                    <InputField
                        label="Total Build-Up Area (Sq.Ft)"
                        name="totalBuildUpArea"
                        placeholder="Enter Total Build-Up Area (Sq.Ft)"
                        value={String(formData.values.TotalBuildUpArea)}
                        onChange={(e) =>
                            formData.handleFieldChange("TotalBuildUpArea", Number(e.target.value))
                        }
                        mandatory={true}
                        error={formData.errors.TotalBuildUpArea}
                    />
                    <InputField
                        label="Total Carpet Area (Sq.Ft)"
                        name="totalCarpetArea"
                        placeholder="Enter Total Carpet Area (Sq.Ft)"
                        value={String(formData.values.TotalCarpetArea)}
                        onChange={(e) =>
                            formData.handleFieldChange("TotalCarpetArea", Number(e.target.value))
                        }
                        mandatory={true}
                        error={formData.errors.TotalCarpetArea}
                    />
                    <InputField
                        label="Total Common Area (Sq.Ft)"
                        name="totalCommonArea"
                        placeholder="Enter Total Common Area (Sq.Ft)"
                        value={String(formData.values.TotalCommanArea)}
                        onChange={(e) =>
                            formData.handleFieldChange("TotalCommanArea", Number(e.target.value))
                        }
                        mandatory={true}
                        error={formData.errors.TotalCommanArea}
                    />
                    <FilterDropdown
                        label="Construction Type"
                        name="constructionType"
                        placeholder="Select Construction Type"
                        theme="light"
                        selectedOption={{
                            label: formData.values.ConstructionType || 'Select Construction Type',
                            value: formData.values.ConstructionType,
                        }}
                        options={CONSTRUCTION_TYPE}
                        onChange={(opt) =>
                            formData.handleFieldChange("ConstructionType", opt.value)
                        }
                        mandatory={true}
                        error={formData.errors.ConstructionType}
                    />

                    <div className="mt-4 ">
                        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 pt-2 ">
                            {BUILDING_STRUCTURE_VALUES.map(({ key, label }) => {
                                const selected = Boolean(formData.values[key]);

                                return (
                                    <button
                                        key={String(key)}
                                        type="button"
                                        onClick={() =>
                                            formData.handleFieldChange(
                                                key,
                                                (!selected) as RedevelopmentMainRequest[typeof key]
                                            )
                                        }
                                        className={`flex w-full items-center justify-start gap-3 rounded-full  cursor-pointer border px-5 py-2.5 text-left text-sm font-medium transition-all
                                       ${selected
                                                ? "border-primary bg-primary text-white"
                                                : "border-slate-300 bg-white text-slate-700 hover:border-primary"
                                            }`}
                                    >
                                        {/* Custom Checkbox Square */}
                                        <span
                                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all
                                           ${selected
                                                    ? "border-white bg-white text-primary"
                                                    : "border-slate-300 bg-slate-100"
                                                }`}
                                        >
                                            {selected && (
                                                <svg
                                                    className="h-3.5 w-3.5 stroke-[3]"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <polyline points="20 6 9 17 4 12" />
                                                </svg>
                                            )}
                                        </span>

                                        <span className="text-xs">{label}</span>
                                    </button>
                                );
                            })}
                        </div>

                    </div>

                    <InputField
                        label="Remark"
                        name="remark"
                        placeholder="Enter Remark"
                        value={(formData.values.Remarks)}
                        onChange={(e) =>
                            formData.handleFieldChange("Remarks", e.target.value)
                        }
                        mandatory={true}
                        error={formData.errors.Remarks}
                    />

                    <div className="md:col-span-2 mt-10 flex flex-col gap-4 sm:flex-row sm:justify-between">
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
                            Save
                        </Button>
                    </div>
                </div>
            </div>
        </>
    )
}