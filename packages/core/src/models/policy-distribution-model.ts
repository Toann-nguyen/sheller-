import { makeAutoObservable } from 'mobx'

export enum TYPE_SERVICE_POLICY_DISTRIBUTION {
  DISTRIBUTION_SERVICE = 0,
  BROKERAGE_SERVICE = 1
}

export enum STATUS_POLICY_DISTRIBUTION {
  ACTIVE = 1,
  LOCK = 0
}

export enum SHIPPING_POLICY {
  FREE_SHIPPING_TO_DEALER = 0,
  SHIPPING_FEES_ARE_CHARGED = 1,
  FREE_SHIPPING_TO_END_CUSTOMERS = 2
}

export enum DEPLOY_INSTALLATION {
  AGENTS_HANDLE_IT_THEMSELVES = 0,
  INSTALLATION_AND_DEPLOYMENT_SUPPORT = 1
}

export enum SUPPORT_CUSTOMER {
  AGENTS_PROVIDE_DIRECT_SUPPORT = 0,
  DIRECT_SUPPORT_FROM_THE_SUPPLIER = 1,
  NOT_DETERMINED = 2
}

export enum COMMISSION_DEADLINE_BROKERAGE_SERVICE {
  DAYS = 0,
  MONTHLY = 1,
  QUARTERLY = 2,
  YEARLY = 3
}

export enum PRICING_FOR_END_CUSTOMERS {
  FIXED_PRICE = 0,
  COMMISSION_BASED = 1
}

export enum COMMISSION_CYCLE {
  MONTHLY = 1,
  QUARTERLY = 2,
  YEARLY = 3
}

export enum COLLECT_MONEY_FROM_CUSTOMERS {
  AGENTS_COLLECT_MONEY = 0,
  SUPPLIER_COLLECT_MONEY = 1
}

export enum DEBT_DISTRIBUTION_SERVICE {
  PAY_WHEN_ORDERING = 0,
  PAY_FULL = 1,
  OUTSTANDING_DEBT = 2,
  OTHER = 3
}

export enum RANKING_CYCLE {
  MONTHLY = 0,
  QUARTERLY = 1,
  YEARLY = 2
}
class ErrMessage {
  name: string = ''
  constructor() {
    makeAutoObservable(this)
  }
}

class DebtDistributionService {
  payWhenOrdering: string = ''
  payUponReceipt: string = ''
  type: DEBT_DISTRIBUTION_SERVICE = DEBT_DISTRIBUTION_SERVICE.PAY_FULL
  constructor() {
    makeAutoObservable(this)
  }
}

class CommissionDeadlineBrokerageService {
  days: string = ''
  type: COMMISSION_DEADLINE_BROKERAGE_SERVICE = COMMISSION_DEADLINE_BROKERAGE_SERVICE.DAYS

  constructor() {
    makeAutoObservable(this)
  }
}

export class DistributionService {
  price: string = ''
  rankingCycle: RANKING_CYCLE = RANKING_CYCLE.MONTHLY
  minimumRevenueForThePeriod: string = ''
  debt: DebtDistributionService = new DebtDistributionService()
  shippingPolicy: SHIPPING_POLICY[] = []
  deployInstallation: DEPLOY_INSTALLATION = DEPLOY_INSTALLATION.AGENTS_HANDLE_IT_THEMSELVES
  supportCustomer: SUPPORT_CUSTOMER = SUPPORT_CUSTOMER.AGENTS_PROVIDE_DIRECT_SUPPORT
  constructor() {
    makeAutoObservable(this)
  }
}

export class BrokerageService {
  pricingForEndCustomers: PRICING_FOR_END_CUSTOMERS = PRICING_FOR_END_CUSTOMERS.FIXED_PRICE
  commissionLevel: string = ''
  commissionCycle: COMMISSION_CYCLE = COMMISSION_CYCLE.MONTHLY
  commissionDeadline: CommissionDeadlineBrokerageService = new CommissionDeadlineBrokerageService()
  collectMoneyFromCustomers: COLLECT_MONEY_FROM_CUSTOMERS = COLLECT_MONEY_FROM_CUSTOMERS.AGENTS_COLLECT_MONEY
  shippingPolicy: SHIPPING_POLICY[] = []
  deployInstallation: DEPLOY_INSTALLATION = DEPLOY_INSTALLATION.AGENTS_HANDLE_IT_THEMSELVES
  supportCustomer: SUPPORT_CUSTOMER = SUPPORT_CUSTOMER.AGENTS_PROVIDE_DIRECT_SUPPORT
  constructor() {
    makeAutoObservable(this)
  }
}

export class PolicyDistributionModel {
  id: string = crypto.randomUUID()
  name: string = ''
  code: string = Math.floor(Math.random() * 1000000).toString()
  status: STATUS_POLICY_DISTRIBUTION = STATUS_POLICY_DISTRIBUTION.LOCK
  releaseDate: Date = new Date()
  applyDate: Date = new Date()
  applyServiceType: TYPE_SERVICE_POLICY_DISTRIBUTION[] = []
  distributionService: DistributionService = new DistributionService()
  brokerageServices: BrokerageService = new BrokerageService()
  other: string = ''
  errMessage: ErrMessage = new ErrMessage()
  constructor() {
    makeAutoObservable(this)
  }

  onAddApplyServiceType = (serviceType: TYPE_SERVICE_POLICY_DISTRIBUTION, checked: boolean) => {
    if (checked) {
      this.applyServiceType = [...this.applyServiceType, serviceType]
    } else {
      this.applyServiceType = this.applyServiceType.filter((item) => item !== serviceType)
    }
  }

  setDistributionServiceShippingPolicy = (value: SHIPPING_POLICY) => {
    if (this.distributionService.shippingPolicy.includes(value)) {
      this.distributionService.shippingPolicy = this.distributionService.shippingPolicy.filter((item) => item !== value)
    } else {
      this.distributionService.shippingPolicy = [...this.distributionService.shippingPolicy, value]
    }
  }

  setBrokerageServiceShippingPolicy = (value: SHIPPING_POLICY) => {
    if (this.brokerageServices.shippingPolicy.includes(value)) {
      this.brokerageServices.shippingPolicy = this.brokerageServices.shippingPolicy.filter((item) => item !== value)
    } else {
      this.brokerageServices.shippingPolicy = [...this.brokerageServices.shippingPolicy, value]
    }
  }

  setPolicyDistribution = (data: PolicyDistributionModel) => {
    this.id = data.id
    this.name = data.name
    this.code = data.code
    this.status = data.status
    this.releaseDate = new Date()
    this.applyDate = data.applyDate
    this.applyServiceType = data.applyServiceType
    this.distributionService = data.distributionService
    this.brokerageServices = data.brokerageServices
    this.other = data.other
  }

  reset = () => {
    this.id = crypto.randomUUID()
    this.name = ''
    this.code = Math.floor(Math.random() * 1000000).toString()
    this.status = STATUS_POLICY_DISTRIBUTION.LOCK
    this.releaseDate = new Date()
    this.applyDate = new Date()
    this.applyServiceType = []
    this.distributionService = new DistributionService()
    this.brokerageServices = new BrokerageService()
    this.errMessage = new ErrMessage()
    this.other = ''
  }
}
