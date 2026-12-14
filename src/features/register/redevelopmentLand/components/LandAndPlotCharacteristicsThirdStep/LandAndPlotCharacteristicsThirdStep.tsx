import FilterDropdown from "@/shared/components/FilterDropdown/FilterDropdown";
import type { RedevelopmentLandRequest } from "../../api/redevelopmentLand.request";
// import Input from "@/shared/components/Input/Input";
import { Button } from "@/shared/components/Forms/Button";
import { Input } from "@/shared/components/Forms/Input";

interface PlotAndContactInformationSecondStepProps {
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

export default function LandAndPlotCharacteristicsThirdStep({ formData,
    continueWithBusinessInformation,
    backFromBusinessInformation }: PlotAndContactInformationSecondStepProps) {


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

    const soilType = [
        { label: "Clay", value: "Clay" },
        { label: "Black Cotton", value: "Black Cotton" },
        { label: "Sandy", value: "Sandy" },
        { label: "Rocky", value: "Rocky" },
    ]

    const existingGroundConditions = [
        { label: "Vacant", value: "Vacant" },
        { label: "Barren", value: "Barren" },
        { label: "Vegetation", value: "Vegetation" },
        { label: "Encroachements", value: "Encroachements" },
    ]

    const waterSupplyAvailable = [
        { label: "Borewell", value: "Borewell" },
        { label: "Municipal", value: "Municipal" },
    ]

    const surroundingLandUse = [
        { label: "Agricultural", value: "Agricultural" },
        { label: "Residential", value: "Residential" },
        { label: "Industrial", value: "Industrial" },
        { label: "Vacant", value: "Vacant" },
    ]

    const landOwnerShipType = [
        { label: "Individual", value: "Individual" },
        { label: "Joint", value: "Joint" },
        { label: "Trust", value: "Trust" },
        { label: "Company", value: "Company" },
        { label: "Government", value: "Government" },
        { label: "Society", value: "Society" },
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

    const PLOT_CHARACTERISTIC_FLAGS: {
        key: keyof RedevelopmentLandRequest;
        label: string;
    }[] = [
            { key: "IsAnyPowerofAttorneyInvolved", label: "Any Power Of Attorney(POA) Involved?" },
            { key: "IsFencingBoundaryWallPresent", label: "Fencing/Boundary Wall Present?" },
            { key: "IsLandConvertedToNonAgricultural", label: "Land Converted to Non-Agriculture?" },
            { key: "IsAccessRoadAvailable", label: "Availability Of Access Road?" },
            { key: "IsElectricityConnectionNearby", label: "Electricity Connection Near By?" },
            { key: "IsUnderLitigationOrStayOrder", label: "Plot Under Litigation/ Stay Orders?" },
            { key: "Is712Available", label: "7/12 ?" },
        ];

    return (
        <>
            <div className="mt-8 flex max-h-[70vh] flex-col">
                <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto pr-2 thin-scroll">
                    <div className="" >
                        <label className="mb-3 block text-xs font-semibold  tracking-wider text-slate-500">
                            Type Of Land Tenure
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {TYPE_OF_LAND_TENURE.map((k) => {
                                const selected = formData.values.TypeOfLandTenureType === k;
                                return (
                                    <button
                                        key={k}
                                        type="button"
                                        onClick={() =>
                                            formData.handleFieldChange("TypeOfLandTenureType", k)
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

                        <div className="mt-5 grid grid-cols-2 gap-4 ">
                            <FilterDropdown
                                label="Plot Shape"
                                name="plotShape"
                                placeholder="Select Plot Shape"
                                theme="light"
                                selectedOption={{
                                    label: formData.values.PlotShape || 'Select Plot Shape',
                                    value: formData.values.PlotShape || '',
                                }}
                                options={PLOT_SHAPE}
                                onChange={(opt) =>
                                    formData.handleFieldChange("PlotShape", opt.value)
                                }
                                mandatory={true}
                                error={formData.errors.PlotShape}
                            />

                            <Input
                                label="Depth Of Plot"
                                name="depthOfPlot"
                                placeholder="Enter Depth Of Plot"
                                value={String(formData.values.PlotDepth || "")}
                                onChange={(e) => formData.handleFieldChange("PlotDepth", Number(e.target.value) || 0)}
                                required
                                error={formData.errors.PlotDepth}
                            />

                        </div>

                        <div className="mt-4">
                            <FilterDropdown
                                label="Road Width"
                                name="roadWidth"
                                placeholder="Select Road Width"
                                theme="light"
                                selectedOption={{
                                    label: formData.values.RoadWidth || 'Select Road Width',
                                    value: formData.values.RoadWidth || '',
                                }}
                                options={ROAD_WIDTH}
                                onChange={(opt) =>
                                    formData.handleFieldChange("RoadWidth", opt.value)
                                }
                                mandatory={true}
                                error={formData.errors.RoadWidth}
                            />
                        </div>

                        <div className="mt-5">
                            <FilterDropdown
                                label="Soil Type"
                                name="soilType"
                                placeholder="Select Soil Type"
                                theme="light"
                                selectedOption={{
                                    label: formData.values.SoilType || 'Select Soil Type',
                                    value: formData.values.SoilType || '',
                                }}
                                options={soilType}
                                onChange={(opt) =>
                                    formData.handleFieldChange("SoilType", opt.value)
                                }
                                mandatory={true}
                                error={formData.errors.SoilType}
                            />
                        </div>

                        <div className="mt-5">
                            <FilterDropdown
                                label="Existing Ground Conditions"
                                name="existingGroundConditions"
                                placeholder="Existing Ground Conditions"
                                theme="light"
                                selectedOption={{
                                    label: formData.values.ExistingGroundCondition || 'Select Existing Ground Conditions',
                                    value: formData.values.ExistingGroundCondition || '',
                                }}
                                options={existingGroundConditions}
                                onChange={(opt) =>
                                    formData.handleFieldChange("ExistingGroundCondition", opt.value)
                                }
                                mandatory={true}
                                error={formData.errors.ExistingGroundCondition}
                            />
                        </div>

                        <div className="mt-5">
                            <FilterDropdown
                                label="FSI Permissible"
                                name="fsiPermissible"
                                placeholder="Select FSI Permissible"
                                theme="light"
                                selectedOption={{
                                    label: formData.values.FSIPermissible ? "Yes" : "No",
                                    value: String(formData.values.FSIPermissible),
                                }}
                                options={[
                                    { label: "Yes", value: "true" },
                                    { label: "No", value: "false" },
                                ]}
                                onChange={(opt) => formData.handleFieldChange("FSIPermissible", opt.value === "true")}
                                mandatory={true}
                                error={formData.errors.FSIPermissible}
                            />

                        </div>

                        <div className="mt-5">
                            <FilterDropdown
                                label="Type Of Water Supply"
                                name="typeOfWaterSupply"
                                placeholder="Select Type Of Water Supply"
                                theme="light"
                                selectedOption={{
                                    label: formData.values.WaterSupplyAvailable || 'Select Type Of Water Supply',
                                    value: formData.values.WaterSupplyAvailable || '',
                                }}
                                options={waterSupplyAvailable}
                                onChange={(opt) =>
                                    formData.handleFieldChange("WaterSupplyAvailable", opt.value)
                                }
                                mandatory={true}
                                error={formData.errors.WaterSupplyAvailable}
                            />
                        </div>

                        <div className="mt-5">
                            <FilterDropdown
                                label="Surrounding Land Use"
                                name="surroundingLandUse"
                                placeholder="Select Surrounding Land Use"
                                theme="light"
                                selectedOption={{
                                    label: formData.values.SurroundingLandUse || 'Select Surrounding Land Use',
                                    value: formData.values.SurroundingLandUse || '',
                                }}
                                options={surroundingLandUse}
                                onChange={(opt) =>
                                    formData.handleFieldChange("SurroundingLandUse", opt.value)
                                }
                                mandatory={true}
                                error={formData.errors.SurroundingLandUse}
                            />

                        </div>

                        <div className="mt-5">
                            <FilterDropdown
                                label="Land Ownership Type"
                                name="landOwnerShipType"
                                placeholder="Select Land Ownership Type"
                                theme="light"
                                selectedOption={{
                                    label: formData.values.LandOwnershipType || 'Select Land Ownership Type',
                                    value: formData.values.LandOwnershipType || '',
                                }}
                                options={landOwnerShipType}
                                onChange={(opt) =>
                                    formData.handleFieldChange("LandOwnershipType", opt.value)
                                }
                                mandatory={true}
                                error={formData.errors.LandOwnershipType}
                            />

                        </div>

                        <div className="mt-5">
                            <Input
                                label="Distance From Nr. Town (KM)"
                                name="distanceFromNearestTown"
                                placeholder="Enter Distance From Nearest Town"
                                value={String(formData.values.DistanceFromNearestTownKM || "")}
                                onChange={(e) => formData.handleFieldChange("DistanceFromNearestTownKM", Number(e.target.value) || 0)}
                                required
                                error={formData.errors.DistanceFromNearestTownKM}
                            />
                        </div>


                        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6" >
                            <Input
                                label="Distance From Highway (KM)"
                                name="distanceFromHighway"
                                placeholder="Enter Distance From Highway"
                                value={String(formData.values.DistanceFromHighwayKM || "")}
                                onChange={(e) => formData.handleFieldChange("DistanceFromHighwayKM", Number(e.target.value) || 0)}
                                required
                                error={formData.errors.DistanceFromHighwayKM}
                            />

                            <Input
                                label="Distance From Railway St. (KM)"
                                name="distanceFromRailwayStation"
                                placeholder="Enter Distance From Railway Station"
                                value={String(formData.values.DistanceFromRailwayStationKM || "")}
                                onChange={(e) => formData.handleFieldChange("DistanceFromRailwayStationKM", Number(e.target.value) || 0)}
                                required
                                error={formData.errors.DistanceFromRailwayStationKM}
                            />
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6">
                            <Input
                                label="Distance From Airport (KM)"
                                name="distanceFromAirport"
                                placeholder="Enter Distance From Airport"
                                value={String(formData.values.DistanceFromAirportKM || "")}
                                onChange={(e) => formData.handleFieldChange("DistanceFromAirportKM", Number(e.target.value) || 0)}
                                required
                                error={formData.errors.DistanceFromAirportKM}
                            />

                            <Input
                                label="Total Number Of Trees On Site"
                                name="totalNumberOfTreesOnSite"
                                placeholder="Enter Total Number Of Trees On Site"
                                value={String(formData.values.TotalNumberOfTreesonSite || "")}
                                onChange={(e) => formData.handleFieldChange("TotalNumberOfTreesonSite", Number(e.target.value) || 0)}
                                required
                                error={formData.errors.TotalNumberOfTreesonSite}
                            />

                        </div>




                    </div>

                    {/* Multi-Checkboxes */}
                    <div className="mt-4 ">
                        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 pt-2 ">
                            {PLOT_CHARACTERISTIC_FLAGS.map(({ key, label }) => {
                                const selected = Boolean(formData.values[key]);

                                return (
                                    <button
                                        key={String(key)}
                                        type="button"
                                        onClick={() =>
                                            formData.handleFieldChange(
                                                key,
                                                (!selected) as RedevelopmentLandRequest[typeof key]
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

                    <div className="mt-4">
                        <Input
                            label="Remarks"
                            name="remarks"
                            placeholder="Enter Remarks"
                            value={formData.values.Remark}
                            onChange={(e) => formData.handleFieldChange("Remark", e.target.value)}
                            required
                            error={formData.errors.Remark}
                        />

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
                        Save
                    </Button>
                </div>
            </div>
        </>
    )
}