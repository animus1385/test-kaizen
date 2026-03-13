import type { Wagon, WagonStatus } from '@/entities/wagon/model/types'

const GROUPS = ['Группа №1', 'Группа №2', 'Группа №3', 'Группа №4', 'Группа №5']
const STATUSES: WagonStatus[] = ['Рабочий', 'Ремонт']
const SPECS = ['Цистерна', 'Полувагон', 'Крытый', 'Платформа', 'Хоппер', 'Рефрижератор']
const MODELS = ['ЦИСТ', 'ПОЛУВ', 'КРЫТ', 'ПЛАТ', 'ХОПП', 'РЕФ']
const KIND_CODES = ['ЦС.СУГ', 'ПВ.ЛК', 'КР.УН', 'ПЛ.УН', 'ХП.ЗР', 'РФ.АВ']
const KIND_NAMES = ['Цистерна СУГ', 'Полувагон люковый', 'Крытый универсал.', 'Платформа универсал.', 'Хоппер-зерновоз', 'Рефрижератор авт.']
const TYPE_CODES = ['ЦС', 'ПВЛ', 'КРУ', 'ПЛУ', 'ХПЗ', 'РФА']
const TYPE_NAMES = ['Цистерна СУГ', 'Полувагон люк.', 'Крытый унив.', 'Платформа унив.', 'Хоппер-зерн.', 'Реф. автономн.']
const GENUSES = ['ЦС', 'ПВ', 'КР', 'ПЛ', 'ХП', 'РФ']
const FEATURES = ['Стандарт', 'Модиф. А', 'Модиф. Б', 'Спец.']
const STATIONS = [
  'Москва-Тов.', 'СПб-Сорт.', 'Екб-Сорт.', 'Новосиб-Гл.', 'Челябинск',
  'Красноярск', 'Самара', 'Омск-Сорт.', 'Казань-2', 'Н.Новгород',
  'Волгоград-1', 'Ростов-Тов.', 'Краснодар', 'Иркутск', 'Владивосток',
]
const DEPOTS = ['ВРЗ Москва', 'ВРЗ Екб', 'ВРЗ Новосиб', 'ВРЗ Челяб', 'ВРЗ Самара']
const COMPANIES = ['ОАО «РЖД»', 'ПАО «ТрансК»', 'ООО «Модум»', 'АО «ФГК»', 'АО «ПГК»']
const RAILWAYS = ['МСК', 'ОКТ', 'СВЕР', 'ЗСИБ', 'ДВОСТ', 'ЮУР', 'КБШ', 'ГОРЬК']
const CARGOS = ['Нефтепродукты', 'Уголь', 'Зерно', 'Лес', 'Металл', 'Щебень']
const CARGO_CATS = ['Опасный', 'Обычный', 'Негабаритный', 'Скоропортящийся']
const REPAIR_TYPES = ['КР', 'ДР', 'ТР-1', 'ТР-2']
const TRANSPORT = ['Повагонная', 'Групповая', 'Маршрутная', 'Контейнерная']
const TECH_CONDITIONS = ['Исправен', 'Неисправен', 'Ограничен']
const PA_TYPES = ['Авт.', 'Руч.', 'Комб.']
const COUNTRIES = ['Россия', 'Казахстан', 'Беларусь']
const TERRITORIES = ['Центр', 'Урал', 'Сибирь', 'Юг', 'Д.Восток', 'Поволжье']
const FACTORIES = ['УВЗТ', 'АзовМаш', 'Рузхиммаш', 'Алтайвагон', 'БМЗ']

function rnd(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pick<T>(arr: T[]): T {
  return arr[rnd(0, arr.length - 1)]
}

function rndDate(y1: number, y2: number): string {
  const s = new Date(y1, 0, 1).getTime()
  const e = new Date(y2, 11, 31).getTime()
  return new Date(s + Math.random() * (e - s)).toISOString()
}

function rndCode(len: number): string {
  let r = ''
  for (let i = 0; i < len; i++) r += rnd(0, 9)
  return r
}

export function generateWagons(count: number): Wagon[] {
  return Array.from({ length: count }, (_, i) => {
    const idx = rnd(0, SPECS.length - 1)
    return {
      id: i + 1,
      number: rndCode(8),
      group: pick(GROUPS),
      status: Math.random() > 0.15 ? STATUSES[0] : STATUSES[1],
      specCode: rndCode(3),
      specName: SPECS[idx],
      model: MODELS[idx],
      capacity: rnd(40, 75),
      tareWeight: rnd(20, 32),
      caliber: rnd(1500, 1600),
      axleCount: pick([4, 6, 8]),
      axleLength: rnd(12, 22),
      bodyVolume: rnd(60, 120),
      usableVolume: rnd(50, 110),
      weightTons: rnd(20, 80),
      kindCode: KIND_CODES[idx],
      kindName: KIND_NAMES[idx],
      typeCode: TYPE_CODES[idx],
      typeName: TYPE_NAMES[idx],
      genus: GENUSES[idx],
      genusEnterprise: pick(GENUSES),
      modelFeatureCode: MODELS[idx] + rnd(1, 3),
      modelFeature: pick(FEATURES),
      workStation: pick(STATIONS),
      currentMileage: rnd(1000, 300000),
      residualMileage: rnd(5000, 100000),
      mileageNorm: rnd(100000, 200000),

      buildDate: rndDate(1990, 2023),
      techCondition: pick(TECH_CONDITIONS),
      nextRepairDate: rndDate(2025, 2028),
      nextRepairType: pick(REPAIR_TYPES),
      lastVogiDate: rndDate(2022, 2025),
      lastVogiPlace: pick(DEPOTS),
      lastPprDate: rndDate(2021, 2025),
      lastPprPlace: pick(DEPOTS),
      nextPprDate: rndDate(2025, 2028),
      daysToRepair: rnd(0, 365),
      repairPurpose: pick(REPAIR_TYPES),
      repairWorks: pick(['Кузов', 'Ходовая', 'Тормоза', 'Рама', 'Котёл']),
      repairGroup: pick(['А', 'Б', 'В', 'Г']),
      lifeExtension: pick(['Нет', 'До 2028', 'До 2030', 'До 2032']),
      expiryDate: rndDate(2028, 2040),
      ownerCodeRzd: rndCode(4),
      ownerRzd: pick(COMPANIES),
      ownerCountry: pick(COUNTRIES),
      tenantCodeRzd: rndCode(4),
      tenantRzd: pick(COMPANIES),
      ownerBranch: pick(COMPANIES),
      tenantBranch: pick(COMPANIES),
      purchaseContract: 'ДКП-' + rndCode(6),
      leaseContract: 'АР-' + rndCode(6),
      ownershipSign: pick(['Собств.', 'Аренда', 'Лизинг']),
      territory: pick(TERRITORIES),
      managementCompany: pick(COMPANIES),
      homeStation: pick(STATIONS),
      homeRailway: pick(RAILWAYS),
      lastCargoGroup: pick(['1', '2', '3', '4']),
      lastCargoEtCode: rndCode(5),
      lastCargoEtName: pick(CARGOS),
      lastCargo: pick(CARGOS),
      lastShipmentDate: rndDate(2024, 2026),
      cargoCategory: pick(CARGO_CATS),
      factoryName: pick(FACTORIES),
      factoryNumber: rndCode(7),
      registrationDate: rndDate(1990, 2023),
      leaseEndDate: rndDate(2025, 2030),
      leaseEndDateGvc: rndDate(2025, 2030),
      depotDr: pick(DEPOTS),
      depotKr: pick(DEPOTS),
      tariffGroupCode: rndCode(2),
      proxyOperator: pick(COMPANIES),
      opStation: pick(STATIONS),
      opDate: rndDate(2025, 2026),
      destStation: pick(STATIONS),
      origStation: pick(STATIONS),
      departDate: rndDate(2025, 2026),
      idleDays: rnd(0, 30),
      nextEmptyDest: pick(STATIONS),
      nextEmptyEtranId: 'ЭТ-' + rndCode(8),
      nextEmptyDestCode: rndCode(5),
      nextEmptyWaybill: 'НК-' + rndCode(7),
      lastTr2Enterprise: pick(DEPOTS),
      lastTr1Date: rndDate(2023, 2026),
      lastTr2Date: rndDate(2022, 2025),
      lastTr1Enterprise: pick(DEPOTS),
      transportType: pick(TRANSPORT),
      paType: pick(PA_TYPES),
      zpaType: pick(PA_TYPES),
      sl: pick(['', '1', '2']),
      a: pick(['', 'А', 'Б']),
      pr: pick(['', 'Пр1', 'Пр2']),
      factory: pick(FACTORIES),
      depotDrShort: pick(DEPOTS).slice(0, 8),
      drDate: rndDate(2021, 2025),
      depotKrShort: pick(DEPOTS).slice(0, 8),
      thresholdSign: pick(['', 'Да', 'Нет']),
      note2: '',
      note3: '',
      note4: '',
      vn: pick(['', '1', '2']),
      rs: pick(['', 'Да', 'Нет']),
      ov: pick(['', 'Да', 'Нет']),
    }
  })
}
