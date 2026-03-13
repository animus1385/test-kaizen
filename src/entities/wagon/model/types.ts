export type WagonStatus = 'Рабочий' | 'Ремонт'

export type ColType = 'text' | 'num' | 'date' | 'badge' | 'bool'
export type ColAlign = 'left' | 'right' | 'center'

export interface Wagon {
  id: number
  number: string
  group: string
  status: WagonStatus
  specCode: string
  specName: string
  model: string
  capacity: number
  tareWeight: number
  caliber: number
  axleCount: number
  axleLength: number
  bodyVolume: number
  usableVolume: number
  weightTons: number
  kindCode: string
  kindName: string
  typeCode: string
  typeName: string
  genus: string
  genusEnterprise: string
  modelFeatureCode: string
  modelFeature: string
  workStation: string
  currentMileage: number
  residualMileage: number
  mileageNorm: number

  buildDate: string
  techCondition: string
  nextRepairDate: string
  nextRepairType: string
  lastVogiDate: string
  lastVogiPlace: string
  lastPprDate: string
  lastPprPlace: string
  nextPprDate: string
  daysToRepair: number
  repairPurpose: string
  repairWorks: string
  repairGroup: string
  lifeExtension: string
  expiryDate: string
  ownerCodeRzd: string
  ownerRzd: string
  ownerCountry: string
  tenantCodeRzd: string
  tenantRzd: string
  ownerBranch: string
  tenantBranch: string
  purchaseContract: string
  leaseContract: string
  ownershipSign: string
  territory: string
  managementCompany: string
  homeStation: string
  homeRailway: string
  lastCargoGroup: string
  lastCargoEtCode: string
  lastCargoEtName: string
  lastCargo: string
  lastShipmentDate: string
  cargoCategory: string
  factoryName: string
  factoryNumber: string
  registrationDate: string
  leaseEndDate: string
  leaseEndDateGvc: string
  depotDr: string
  depotKr: string
  tariffGroupCode: string
  proxyOperator: string
  opStation: string
  opDate: string
  destStation: string
  origStation: string
  departDate: string
  idleDays: number
  nextEmptyDest: string
  nextEmptyEtranId: string
  nextEmptyDestCode: string
  nextEmptyWaybill: string
  lastTr2Enterprise: string
  lastTr1Date: string
  lastTr2Date: string
  lastTr1Enterprise: string
  transportType: string
  paType: string
  zpaType: string
  sl: string
  a: string
  pr: string
  factory: string
  depotDrShort: string
  drDate: string
  depotKrShort: string
  thresholdSign: string
  note2: string
  note3: string
  note4: string
  vn: string
  rs: string
  ov: string
}

export interface WagonStats {
  total: number
  working: number
  notWorking: number
  other: number
}

export type SortDir = 'asc' | 'desc'

export interface SortState {
  col: keyof Wagon | null
  dir: SortDir
}

export interface WagonColumn {
  key: keyof Wagon
  label: string
  width: string
  align: ColAlign
  type: ColType
  sortable?: boolean
}

export type WagonTab = 'all' | 'fav1' | 'fav2' | 'archive'
