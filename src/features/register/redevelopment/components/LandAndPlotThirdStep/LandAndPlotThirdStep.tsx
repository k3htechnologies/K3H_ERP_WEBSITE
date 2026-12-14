import { Input } from "@/shared/components/Forms/Input";
import type { RedevelopmentMainRequest } from "../../api/redevelopmentRegister.request";
import FilterDropdown from "@/shared/components/FilterDropdown/FilterDropdown";
import { Button } from "@/shared/components/Forms/Button";

interface LandAndPlotThirdStepProps {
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

export default function LandAndPlotThirdStep({
    formData,
    continueWithBusinessInformation,
    backFromBusinessInformation }: LandAndPlotThirdStepProps) {

    const PLOT_SHAPE = [
        { label: "Rectangular", value: "Rectangular" },
        { label: "Irregular", value: "Irregular" },
        { label: "L - Shape", value: "L - Shape" },
        { label: "Circle", value: "Circle" }
    ]
    const ROAD_WIDTH = [
        { label: "6.10 M", value: "6.10 M" },
        { label: "9.15 M", value: "9.15 M" },
        { label: "12.20 M", value: "12.20 M" },
        { label: "13.40 M", value: "13.40 M" },
        { label: "18.3 M", value: "18.3 M" },
        { label: "27.45 M", value: "27.45 M" },
        { label: "36.6 M", value: "36.6 M" }
    ]

    const CONSTRUCTION_TYPE = [
        { label: "RCC", value: "RCC" },
        { label: "Load - Bearing", value: "Load - Bearing" }
    ]

    const TYPE_OF_LAND_TENURE = [
        "Forehold",
        "Leasehold",
        "Collector",
        "MHADA",
        "SRA",
        "BMC",
        "Builder"
    ]

    const BUILDING_STRUCTURE_VALUE_NEW: {
        key: keyof RedevelopmentMainRequest;
        label: string;
    }[] =
        [
            { key: "IsLiftAvailable", label: "Lift Available?" },
            { key: "IsFireSafetyProvisionPresent", label: "Fire Safety Provisions Present?" },
            { key: "IsPlotUnderLitigationStay", label: "Plot Under Litigation / Stay Orders?" },
            { key: "IsConveyanceDeed", label: "Conveyance Deed?" },

        ]

    return (
        <div data-lenis-prevent className="mt-8 min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll space-y-8">
            <div>
                <label className="mb-3 block text-xs font-semibold  tracking-wider text-slate-500">
                    Type Of Land Tenure
                </label>

                <div className="flex flex-wrap gap-3">
                    {TYPE_OF_LAND_TENURE.map((k) => {
                        const selected = formData.values.TypeOfLandTenure === k;
                        return (
                            <button
                                key={k}
                                type="button"
                                onClick={() =>
                                    formData.handleFieldChange("TypeOfLandTenure", k)
                                }
                                className={`rounded-full border px-5 py-2 text-sm transition-all cursor-pointer
                                                   ${selected
                                        ? "border-primary bg-primary text-white"
                                        : "border-slate-300 bg-white text-slate-700 hover:border-primary"
                                    }`}
                            >
                                {k}
                            </button>
                        );
                    })}

                </div>

                <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6" >
                    <FilterDropdown
                        label="Plot Shape"
                        name="plotShape"
                        placeholder="Select Plot Shape"
                        theme="light"
                        selectedOption={{
                            label: formData.values.PlotShape || 'Select Plot Shape',
                            value: formData.values.PlotShape ?? "",
                        }}
                        options={PLOT_SHAPE}
                        onChange={(opt) =>
                            formData.handleFieldChange("PlotShape", opt.value)
                        }
                        mandatory={true}
                        error={formData.errors.PlotShape}
                    />

                    {/* <SinglePageSelection
                        label="Plot Shape"
                        placeholder="Select plot type"
                        options={PLOT_SHAPE.map((opt) => ({
                            label: opt.name,
                            value: opt.id,
                        }))}
                        value={formData.values.FirmsType}
                        onChange={(e) => formData.handleFieldChange("FirmsType", String(e))}
                        error={formData.errors.FirmsType}
                    /> */}

                    <FilterDropdown
                        label="Road Width"
                        name="roadWidth"
                        placeholder="Select Road Width"
                        theme="light"
                        selectedOption={{
                            label: formData.values.RoadWidth || 'Select Road Width',
                            value: formData.values.RoadWidth ?? "",
                        }}
                        options={ROAD_WIDTH}
                        onChange={(opt) =>
                            formData.handleFieldChange("RoadWidth", opt.value)
                        }
                        mandatory={true}
                        error={formData.errors.RoadWidth}
                    />
                </div>

                {/* hereee */}
                <div className="mt-4">
                    <Input
                        label="Depth Of Plot"
                        name="depthOfPlot"
                        placeholder="Enter Depth Of Plot"
                        value={formData.values.PlotDepth ? String(formData.values.PlotDepth) : ""}
                        onChange={(e) =>
                            formData.handleFieldChange("PlotDepth", Number(e.target.value) || 0)
                        }
                        required
                        error={formData.errors.PlotDepth}
                    />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6 ">
                    <Input
                        label="Number of Existing Building / Wings"
                        name="NumberOfExistingBuildings"
                        placeholder="Enter Number of Existing Building / Wings"
                        value={formData.values.NumberOfExistingBuildingsWings ? String(formData.values.NumberOfExistingBuildingsWings) : ""}
                        onChange={(e) =>
                            formData.handleFieldChange("NumberOfExistingBuildingsWings", Number(e.target.value) || 0)
                        }
                        required
                        error={formData.errors.NumberOfExistingBuildingsWings}
                        maxLength={2}
                    />

                    <Input
                        label="Number Of Floor Per Wings"
                        name="numberOfFloorPerWing"
                        placeholder="Enter Number Of Floor Per Wing"
                        value={formData.values.NumberOfFloorsPerWing ? String(formData.values.NumberOfFloorsPerWing) : ""}
                        onChange={(e) =>
                            formData.handleFieldChange("NumberOfFloorsPerWing", Number(e.target.value) || 0)
                        }
                        required
                        error={formData.errors.NumberOfFloorsPerWing}
                        maxLength={2}
                    />

                    <Input
                        label="Total Build-Up Area (Sq.Ft)"
                        name="totalBuildUpArea"
                        placeholder="Enter Total Build-Up Area (Sq.Ft)"
                        value={formData.values.TotalBuildUpArea ? String(formData.values.TotalBuildUpArea) : ""}
                        onChange={(e) =>
                            formData.handleFieldChange("TotalBuildUpArea", Number(e.target.value) || 0)
                        }
                        required
                        error={formData.errors.TotalBuildUpArea}
                    />

                    <Input
                        label="Total Carpet Area (Sq.Ft)"
                        name="totalCarpetArea"
                        placeholder="Enter Total Carpet Area (Sq.Ft)"
                        value={formData.values.TotalCarpetArea ? String(formData.values.TotalCarpetArea) : ""}
                        onChange={(e) =>
                            formData.handleFieldChange("TotalCarpetArea", Number(e.target.value) || 0)
                        }
                        required
                        error={formData.errors.TotalCarpetArea}
                    />

                    <Input
                        label="Total Common Area (Sq.Ft)"
                        name="totalCommonArea"
                        placeholder="Enter Total Common Area (Sq.Ft)"
                        value={formData.values.TotalCommonArea ? String(formData.values.TotalCommonArea) : ""}
                        onChange={(e) =>
                            formData.handleFieldChange("TotalCommonArea", Number(e.target.value) || 0)
                        }
                        required
                        error={formData.errors.TotalCommonArea}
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
                </div>


                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-100/80 p-4">
                    <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                        {BUILDING_STRUCTURE_VALUE_NEW.map(({ key, label }) => {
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
                                    className="flex w-full items-center justify-start gap-3 rounded-lg border-0 bg-transparent text-left transition-all"
                                >
                                    {/* Checkbox */}
                                    <span
                                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-all
                            ${selected
                                                ? "border-sky-500 bg-sky-500 text-white"
                                                : "border-slate-300 bg-white"
                                            }`}
                                    >
                                        {selected && (
                                            <svg
                                                className="h-4 w-4 stroke-[3]"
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

                                    {/* Label */}
                                    <span className="text-sm font-medium text-slate-700">
                                        {label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-5">
                    <Input
                        label="Remark"
                        name="remark"
                        placeholder="Enter Remark"
                        value={formData.values.Remarks ?? ""}
                        onChange={(e) =>
                            formData.handleFieldChange("Remarks", e.target.value)
                        }
                        required
                        error={formData.errors.Remarks}
                    />

                </div>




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
            </div >

        </div >
    )
}