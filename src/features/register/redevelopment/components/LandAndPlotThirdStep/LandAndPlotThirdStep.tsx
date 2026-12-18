import { Input } from "@/shared/components/Forms/Input";
import type { RedevelopmentMainRequest } from "@/features/register/redevelopment/api/redevelopmentRegister.request";
import { Button } from "@/shared/components/Forms/Button";
import { SinglePageSelection } from "@/shared/components/DropDown/SinglePageSelection";
import { CONSTRUCTION_TYPE, PLOT_SHAPE, ROAD_WIDTH } from "@/shared/constants/staticData";
import AsyncDropdown, { type DropdownOption, type LoadOptionsResult } from "@/shared/components/AsyncDropdown/AsyncDropdown";
import { RedevelopmentMainRegisterService } from "../../service/redevelopment.register.service";
import { useState } from "react";

interface LandAndPlotThirdStepProps {
    formData: {
        values: RedevelopmentMainRequest;
        errors: Partial<Record<keyof RedevelopmentMainRequest, string>>;
        handleFieldChange: <K extends keyof RedevelopmentMainRequest>(
            field: K,
            value: RedevelopmentMainRequest[K],
        ) => void;
    };

    continueWithPlotInformation: () => void;
    backFromPlotInformation: () => void;
}

export default function LandAndPlotThirdStep({
    formData,
    continueWithPlotInformation,
    backFromPlotInformation
}: LandAndPlotThirdStepProps) {

    // const loadEmployees = async ({
    //     page,
    //     pageSize,
    // }: {
    //     page: number;
    //     pageSize: number;
    // }): Promise<LoadOptionsResult> => {
    //     const response = await RedevelopmentMainRegisterService.apiCallPullEmployeeRegistration({
    //         pageNumber: page,
    //         pageSize,
    //     });
    //     if (response && response.Data && response.Data.length) {
    //         const data: DropdownOption[] = response.Data.map((project) => ({
    //             id: String(project.EmployeeId),
    //             label: project.EmployeeName,
    //         }));
    //         return {
    //             data,
    //             totalRecords: response.TotalNumberOfRecord ?? 0,
    //         };
    //     }
    //     return {
    //         data: [],
    //         totalRecords: 0,
    //     };
    // };

    const TYPE_OF_LAND_TENURE = ["Leasehold", "Freehold", "Collectors Land", "MHADA", "SRA", "BMC", "Builder"]
    const [selectedEmployee, setSelectedEmployee] = useState<any>(null);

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

                    <div className="mt-4">
                        <SinglePageSelection
                            label="Road Width"
                            required
                            placeholder="Select road width type"
                            options={ROAD_WIDTH.map((opt) => ({
                                label: opt.name,
                                value: opt.id,
                            }))}
                            value={formData.values.RoadWidth}
                            onChange={(e) => formData.handleFieldChange("RoadWidth", String(e))}
                            error={formData.errors.RoadWidth}
                        />

                    </div>

                    <div className="mt-4">
                        <SinglePageSelection
                            label="Plot Shape"
                            placeholder="Select plot type"
                            options={PLOT_SHAPE.map((opt) => ({
                                label: opt.name,
                                value: opt.id,
                            }))}
                            value={formData.values.PlotShape}
                            onChange={(e) => formData.handleFieldChange("PlotShape", String(e))}
                            error={formData.errors.PlotShape}
                        />

                    </div>

                </div>

                <div className="mt-5">
                    <Input
                        label="Depth Of Plot"
                        name="depthOfPlot"
                        placeholder="Enter Depth Of Plot"
                        value={formData.values.PlotDepth ? String(formData.values.PlotDepth) : ""}
                        onChange={(e) =>
                            formData.handleFieldChange("PlotDepth", Number(e.target.value) || 0)
                        }

                    />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-x-6 gap-y-6 ">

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
                        label="Number of Existing Building / Wings"
                        name="NumberOfExistingBuildings"
                        placeholder="Enter Number of Existing Building / Wings"
                        value={formData.values.NumberOfExistingBuildingsWings ? String(formData.values.NumberOfExistingBuildingsWings) : ""}
                        onChange={(e) =>
                            formData.handleFieldChange("NumberOfExistingBuildingsWings", Number(e.target.value) || 0)
                        }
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
                    />



                    <Input
                        label="Total Common Area (Sq.Ft)"
                        name="totalCommonArea"
                        placeholder="Enter Total Common Area (Sq.Ft)"
                        value={formData.values.TotalCommonArea ? String(formData.values.TotalCommonArea) : ""}
                        onChange={(e) =>
                            formData.handleFieldChange("TotalCommonArea", Number(e.target.value) || 0)
                        }
                    />

                    <div className="mt-5">
                        <SinglePageSelection
                            label="Construction Type"
                            placeholder="Select construction type"
                            options={CONSTRUCTION_TYPE.map((opt) => ({
                                label: opt.name,
                                value: opt.id,
                            }))}
                            value={formData.values.ConstructionType}
                            onChange={(e) => formData.handleFieldChange("ConstructionType", String(e))}
                            error={formData.errors.ConstructionType}
                        />

                    </div>
                </div>

                <div className="mt-5">
                    <Input
                        label="Year Of Original Construction"
                        name="yearOfOriginalConstruction"
                        placeholder="Enter Year Of Original Construction"
                        value={formData.values.YearOfOriginalConstruction}
                        onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
                            formData.handleFieldChange("YearOfOriginalConstruction", digits);
                        }}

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

                    />
                    {/* Will be binded properly as soon as the API is received. */}
                    <div className="mt-4">
                        {/* <AsyncDropdown
                            label="Responsible Person"
                            placeholder="Select responsible person"
                            // loadOptions={() => {
                            //     return null;
                            // }}
                            value={formData.values.EmployeeId}
                            onChange={(option) => {
                                formData.handleFieldChange("EmployeeId", option);
                                setSelectedEmployee(option);
                            }}
                            error={formData.errors.EmployeeId}
                        /> */}
                    </div>


                    {selectedEmployee && (
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border border-[#C5DDF5] bg-[#EFF7FF] p-5">

                            <div>
                                <p className="text-gray-500 text-sm mb-1">
                                    Department
                                </p>
                                <p className="text-gray-900 font-medium">
                                    {selectedEmployee.Department || "-"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm mb-1">
                                    Designation
                                </p>
                                <p className="text-gray-900 font-medium">
                                    {selectedEmployee.Designation || "-"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm mb-1">
                                    Personal Mobile Number
                                </p>
                                <p className="text-gray-900 font-medium">
                                    {selectedEmployee.PersonalMobileNumber || "-"}
                                </p>
                            </div>

                        </div>
                    )}


                </div>

                <div className="md:col-span-2 mt-10 flex flex-col gap-4 sm:flex-row sm:justify-between">
                    <Button
                        variant="outline"
                        className="h-11 w-full sm:w-33.75"
                        onClick={backFromPlotInformation}
                    >
                        Previous
                    </Button>
                    <Button
                        className="h-11 w-full sm:w-41.25"
                        onClick={continueWithPlotInformation}
                    >
                        Save
                    </Button>
                </div>
            </div >
        </div >
    )
}