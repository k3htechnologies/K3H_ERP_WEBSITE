export interface Option {
    id: string
    name: string
}

export const MASTER_DATA = {
    channelPartnerType: ['International Channel Partner (IPC)', 'Institutional Channel Partner (ICP)', 'Retail Channel Partner (RCP)'],
    firmsType: ['LLP', 'Private Limited Company', 'Proprietorship'],
    companyType: ['Existing Company', 'New Company'],
    designations: ['Business Head', 'Cluster Head', 'Owner', 'Partner', 'Team Member'],
    type: ["International Channel Partner (IPC)", "Institutional Channel Partner (ICP)", "Retail Channel Partner (RCP)"],
    vendorType: ["Material", "Contractor", "Both"],
    vendorCompanyType: ["LLP", "Partnership", "Private Limited Company", "Proprietorship"],
    vendorBusinessType: ["Dealer", "Manufacturer", "Both"],
    ownershipType: ["Owner", "Partner"],
    plotShape: ["Rectangular", "Irregular", "L - Shape", "Circle"],
    roadWidth: ["6.10 M", "9.15 M", "12.20 M", "13.40 M", "18.3 M", "27.45 M", "36.6 M"],
    constructionType: ["RCC", "Load - Bearing"],
    category: ["Direct", "Tender"],
    soilType: ["Clay", "Black Cotton", "Sandy", "Rocky"],
    existingGroundConditions: ["Vacant", "Barren", "Vegetation", "Encroachements"],
    waterSupplyAvailable: ["Borewell", "Municipal"],
    surroundingLandUse: ["Agricultural", "Residential", "Industrial", "Vacant"],
    landOwnerShipType: ["Individual", "Joint", "Trust", "Company", "Government", "Society"]

}


export const toOptions = (list: readonly string[]): Option[] =>
    list.map(item => ({ id: item, name: item }))

export const CHANNE_PARTNER_TYPE = toOptions(MASTER_DATA.channelPartnerType);
export const FIRMS_TYPE_OPTIONS = toOptions(MASTER_DATA.firmsType)
export const COMPANY_TYPE_OPTIONS = toOptions(MASTER_DATA.companyType);
export const DESIGNATIONS_OPTIONS = toOptions(MASTER_DATA.designations);
export const TYPE_OPTIONS = toOptions(MASTER_DATA.type);
export const VENDOR_TYPE_OPTIONS = toOptions(MASTER_DATA.vendorType);
export const VENDOR_COMPANY_TYPE = toOptions(MASTER_DATA.vendorCompanyType);
export const VENDOR_BUSINESS_TYPE = toOptions(MASTER_DATA.vendorBusinessType);
export const OWNERSHIP_TYPE = toOptions(MASTER_DATA.ownershipType);
export const ROAD_WIDTH = toOptions(MASTER_DATA.roadWidth);
export const PLOT_SHAPE = toOptions(MASTER_DATA.plotShape);
export const CONSTRUCTION_TYPE = toOptions(MASTER_DATA.constructionType);
export const SOIL_TYPE = toOptions(MASTER_DATA.soilType);
export const EXISITING_GROUND_CONDITIONS = toOptions(MASTER_DATA.existingGroundConditions);
export const WATER_SUPPLY_AVAILABLE = toOptions(MASTER_DATA.waterSupplyAvailable);
export const SURROUNDING_LAND_USE = toOptions(MASTER_DATA.surroundingLandUse);
export const LAND_OWNERSHIP_TYPE = toOptions(MASTER_DATA.landOwnerShipType);
export const CATEGORY = toOptions(MASTER_DATA.category);


