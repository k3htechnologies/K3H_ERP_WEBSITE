export interface Option {
    id: string
    name: string
}

export const MASTER_DATA = {
    channelPartnerType: ['International Channel Partner (IPC)', 'Institutional Channel Partner (ICP)', 'Retail Channel Partner (RCP)'],
    firmsType: ['LLP', 'Private Limited Company', 'Proprietorship'],
    companyType: ['Existing Company', 'New Company'],
    designations: ['Business Head', 'Cluster Head', 'Owner', 'Partner', 'Team Member'],
    type: ["International Channel Partner (IPC)", "Institutional Channel Partner (ICP)", "Retail Channel Partner (RCP)"]
}


export const toOptions = (list: readonly string[]): Option[] =>
    list.map(item => ({ id: item, name: item }))

export const CHANNE_PARTNER_TYPE = toOptions(MASTER_DATA.channelPartnerType);
export const FIRMS_TYPE_OPTIONS = toOptions(MASTER_DATA.firmsType)
export const COMPANY_TYPE_OPTIONS = toOptions(MASTER_DATA.companyType);
export const DESIGNATIONS_OPTIONS = toOptions(MASTER_DATA.designations);
export const TYPE_OPTIONS = toOptions(MASTER_DATA.type);
