import { useState, useMemo, useEffect } from "react";
import { Search, Plus, Trash2 } from "lucide-react";
import type { vendorRegisterRequest } from "../../api/vendorRegister.request";
import { Button } from "@/shared/components/Forms/Button";
import { VendorMaterialService } from "@/shared/static/VendorMaterialList/VendorMaterial.service";
import { VendorContractService } from "@/shared/static/VendorContractList/VendorContract.service";

interface ItemOption {
    id: string;
    name: string;
    category: string;
}

interface VendorRegisterThirdStepProps {
    formData: {
        values: vendorRegisterRequest;
        errors: Partial<Record<keyof vendorRegisterRequest, string>>;
        handleFieldChange: <K extends keyof vendorRegisterRequest>(
            field: K,
            value: vendorRegisterRequest[K],
        ) => void;
    };
    isSubmitting: boolean;
    goToBusinessInformation: () => void;
    submitRegistration: () => void;
}

export default function VendorRegisterThirdStep({
    formData,
    goToBusinessInformation,
    submitRegistration,
    isSubmitting,
}: VendorRegisterThirdStepProps) {
    const [activeTab, setActiveTab] = useState<"Material" | "Contract">("Material");
    const [searchQuery, setSearchQuery] = useState("");
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    // Material options fetched from API
    const [materialOptions, setMaterialOptions] = useState<ItemOption[]>([]);
    const [isLoadingMaterials, setIsLoadingMaterials] = useState(false);
    const [materialError, setMaterialError] = useState<string | null>(null);

    // Contract options fetched from API
    const [contractOptions, setContractOptions] = useState<ItemOption[]>([]);
    const [isLoadingContracts, setIsLoadingContracts] = useState(false);
    const [contractError, setContractError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const fetchMaterials = async () => {
            try {
                setIsLoadingMaterials(true);
                setMaterialError(null);
                const response = await VendorMaterialService.apiCallPullVendorMaterial();
                if (!isMounted) return;

                const mappedOptions: ItemOption[] = (response.Data ?? []).map((item) => ({
                    id: String(item.SubMaterialMasterId),
                    name: item.SubMaterialName,
                    category: item.MaterialName,
                }));
                setMaterialOptions(mappedOptions);
            } catch {
                if (!isMounted) return;
                setMaterialError("Failed to load material options.");
            } finally {
                if (isMounted) {
                    setIsLoadingMaterials(false);
                }
            }
        };

        const fetchContracts = async () => {
            try {
                setIsLoadingContracts(true);
                setContractError(null);
                const response = await VendorContractService.apiCallPullVendorContract({
                    pageNumber: 1,
                    pageSize: 100,
                    levelType: "L1",
                });
                if (!isMounted) return;

                const mappedOptions: ItemOption[] = (response.Data ?? [])
                    .filter((item) => item.IsActive && !item.IsDeleted)
                    .map((item) => ({
                        id: String(item.SpecificationMasterId),
                        name: item.CategoryName,
                        category: "",
                    }));
                setContractOptions(mappedOptions);
            } catch {
                if (!isMounted) return;
                setContractError("Failed to load contract options.");
            } finally {
                if (isMounted) {
                    setIsLoadingContracts(false);
                }
            }
        };

        fetchMaterials();
        fetchContracts();

        return () => {
            isMounted = false;
        };
    }, []);

    // Selected IDs state 
    const [selectedMaterials, setSelectedMaterials] = useState<string[]>(() =>
        formData.values.AvailableMaterialList
            ? formData.values.AvailableMaterialList.split(",").filter(Boolean)
            : []
    );
    const [selectedContracts, setSelectedContracts] = useState<string[]>(() =>
        formData.values.AvailableContractList
            ? formData.values.AvailableContractList.split(",").filter(Boolean)
            : []
    );

    const currentList = activeTab === "Material" ? materialOptions : contractOptions;
    const currentSelectedIds = activeTab === "Material" ? selectedMaterials : selectedContracts;
    const isCurrentLoading = activeTab === "Material" ? isLoadingMaterials : isLoadingContracts;
    const currentError = activeTab === "Material" ? materialError : contractError;

    // Search filter
    const filteredList = useMemo(() => {
        return currentList.filter(
            (item) =>
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [currentList, searchQuery]);

    // Toggle Add / Delete
    const handleToggleItem = (id: string) => {
        if (activeTab === "Material") {
            const updated = selectedMaterials.includes(id)
                ? selectedMaterials.filter((item) => item !== id)
                : [...selectedMaterials, id];
            setSelectedMaterials(updated);
            formData.handleFieldChange("AvailableMaterialList", updated.join(","));
        } else {
            const updated = selectedContracts.includes(id)
                ? selectedContracts.filter((item) => item !== id)
                : [...selectedContracts, id];
            setSelectedContracts(updated);
            formData.handleFieldChange("AvailableContractList", updated.join(","));
        }
    };

    const handleTabSwitch = (tab: "Material" | "Contract") => {
        setActiveTab(tab);
        setSearchQuery("");
    };

    return (
        <div className="flex min-h-0 flex-1 flex-col">
            {/* Tabs & Selected Counter */}
            <div className="mt-6 flex items-center justify-between border-b border-slate-200">
                <div className="flex gap-6">
                    {(["Material", "Contract"] as const).map((tab) => {
                        const isActive = activeTab === tab;
                        return (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => handleTabSwitch(tab)}
                                className={`relative pb-2.5 text-sm font-semibold transition-colors ${isActive
                                    ? "text-[#0ea5e9]"
                                    : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                {tab}
                                {isActive && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0ea5e9]" />
                                )}
                            </button>
                        );
                    })}
                </div>

                <span className="pb-2 text-xs font-medium text-slate-500">
                    {currentSelectedIds.length} selected
                </span>
            </div>

            {/* Search Bar */}
            <div className="relative mt-5">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search By ${activeTab} Name`}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none"
                />
            </div>

            {/* Scrollable Items List */}
            <div
                data-lenis-prevent
                className="mt-4 min-h-0 flex-1 space-y-3 overflow-y-auto pr-1 thin-scroll"
            >
                {isCurrentLoading ? (
                    <div className="py-8 text-center text-sm text-slate-400">
                        Loading {activeTab.toLowerCase()}s...
                    </div>
                ) : currentError ? (
                    <div className="py-8 text-center text-sm text-red-500">
                        {currentError}
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="py-8 text-center text-sm text-slate-400">
                        No {activeTab.toLowerCase()}s found.
                    </div>
                ) : (
                    filteredList.map((item) => {
                        const isSelected = currentSelectedIds.includes(item.id);
                        return (
                            <div
                                key={item.id}
                                onClick={() => handleToggleItem(item.id)}
                                className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 transition-all ${isSelected
                                    ? "border-[#0ea5e9] bg-[#e0f2fe]/70"
                                    : "border-transparent bg-slate-50/90 hover:border-slate-200 hover:bg-slate-100/80"
                                    }`}
                            >
                                <div>
                                    <p className="text-sm font-semibold text-slate-800">
                                        {item.name}
                                    </p>
                                    {item.category && (
                                        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                                            {item.category}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    aria-label={isSelected ? "Remove item" : "Add item"}
                                    className="rounded-lg p-1.5 transition-colors hover:bg-white/60"
                                >
                                    {isSelected ? (
                                        <Trash2 className="h-4 w-4 text-red-500" />
                                    ) : (
                                        <Plus className="h-4 w-4 text-slate-500" />
                                    )}
                                </button>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Sticky Footer: Terms & Action Buttons */}
            <div className="mt-4 border-t border-slate-200 pt-4">
                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600">
                    <input
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0ea5e9] focus:ring-[#0ea5e9]"
                    />
                    <span>
                        I agree to the{" "}
                        <a
                            href="/terms"
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium text-[#0ea5e9] hover:underline"
                        >
                            Terms of Association
                        </a>{" "}
                        and the{" "}
                        <a
                            href="/privacy"
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium text-[#0ea5e9] hover:underline"
                        >
                            Privacy Policy
                        </a>
                        . I confirm that all provided professional data is accurate and valid.
                    </span>
                </label>

                <div className="mt-5 flex items-center justify-between gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={goToBusinessInformation}
                        className="w-44"
                    >
                        Previous
                    </Button>

                    <Button
                        type="button"
                        onClick={submitRegistration}
                        disabled={isSubmitting || !agreedToTerms}
                        className="w-52"
                    >
                        {isSubmitting ? "Submitting..." : "Submit Registration"}
                    </Button>
                </div>
            </div>
        </div>
    );
}