import { makeAutoObservable, observable } from "mobx";
import { getPersistedStore, makePersistable } from "mobx-persist-store";
import { AddvanceSettingAPI, ContactAPI, IResponseSource, ITax, OrderAPI, PosAPI, ProductAPI, RealEstateAPI, SystemAPI, TagAPI, UserAPI, WarehouseAPI } from "../based/servers";
import { TaskAPI } from "../based/servers/api/task.api";
import { CustomerType } from "../based/services";
import { Category, IPOS, IRole, IWarehouseAddress, LegalModel, SalesTrackingRules, TaskProjectModel, VendorModel } from "../models";
import { TagModel } from "../models/tag-model";
import { ObserverablePersis, localStore, platform } from "./ObserverablePersis";

export class CacheStore {
    @observable sources: IResponseSource[] = [];
    @observable fieldImportContact: any[] = [];
    @observable categories: Category[] = [];
    @observable listCustomerTypes: CustomerType[] = [];
    @observable listPaymentMethods: any = [];
    @observable listTag: TagModel[] = [];
    @observable listRole: IRole[] = [];
    @observable taxes: ITax[] = [];
    @observable listPOSAddress: IPOS[] = [];
    @observable warehouses: IWarehouseAddress[] = [];
    @observable listVendors: VendorModel[] = [];
    @observable listProject: TaskProjectModel[] = [];
    @observable listMenus: any[] = [];
    @observable listSubMenus: any[] = [];
    @observable infoCompany: LegalModel = new LegalModel();
    @observable accountChat: any = [];
    @observable listProjectCategory: any[] = [];
    @observable systemDefaultConfig?: SalesTrackingRules = undefined
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        if (platform !== 'web') {
            makePersistable(this, {
                name: 'CacheStore',
                properties: ['sources', 'fieldImportContact', 'categories', "listVendors",
                    'listCustomerTypes', 'listPaymentMethods', 'listTag', 'listRole', 'taxes',
                    'listPOSAddress', 'warehouses', "listProject", "listMenus", "listSubMenus",
                    "infoCompany"
                ],
                storage: localStore,
                expireIn: 63115200000,
                // removeOnExpiration: true,
                // stringify: false,
                // debugMode: true,
            });
        } else {
            ObserverablePersis(this, 'sources', 'CacheStore.sources');
            ObserverablePersis(this, 'fieldImportContact', 'CacheStore.fieldImportContact');
            ObserverablePersis(this, 'categories', 'CacheStore.categories');
            ObserverablePersis(this, 'listCustomerTypes', 'CacheStore.listCustomerTypes');
            ObserverablePersis(this, 'listPaymentMethods', 'CacheStore.listPaymentMethods');
            ObserverablePersis(this, 'listTag', 'CacheStore.listTag');
            ObserverablePersis(this, 'listRole', 'CacheStore.listRole');
            ObserverablePersis(this, 'taxes', 'CacheStore.taxes');
            ObserverablePersis(this, 'listPOSAddress', 'CacheStore.listPOSAddress');
            ObserverablePersis(this, 'warehouses', 'CacheStore.warehouses');
            ObserverablePersis(this, 'listVendors', 'CacheStore.listVendors');
            ObserverablePersis(this, 'listProject', 'CacheStore.listProject');
            ObserverablePersis(this, 'listProject', 'CacheStore.listProject');
            ObserverablePersis(this, 'listMenus', 'CacheStore.listMenus');
            ObserverablePersis(this, 'listSubMenus', 'CacheStore.listSubMenus');
            ObserverablePersis(this, 'infoCompany', 'CacheStore.infoCompany');
            ObserverablePersis(this, 'systemDefaultConfig', 'CacheStore.systemDefaultConfig');
            ObserverablePersis(this, 'listProjectCategory', 'CacheStore.listProjectCategory');
        }
    }

    async init(token?: string) {
        if (!token) return;
        this.getFiedImportContact();
        this.getSource();
        this.getCategory();
        this.getCustomerType();
        this.getPaymentMethod();
        this.getTagChat();
        this.getTaxes();
        this.getPosAddress();
        this.getWarehouses();
        this.getVendors();
        this.getProjectTask();
        this.getRoles();
        this.getMenu();
        this.getInfoCompany();
        this.getSettingSaleTrackingRule()
        this.getListCategories();
    }

    getMenu() {
        this.listMenus = [];
        this.listSubMenus = [];
        SystemAPI.listMenuFromDomain().then((res) => {
            if (res.Status) {
                if (res.Data.data.length > 0) {
                    this.listMenus = res.Data.data[0].value.menu;
                    this.listSubMenus = res.Data.data[0].value.sub_menu;
                }

            }
        })
    }

    getRoles() {
        this.listRole = [];
        UserAPI.listRole().then((res) => {
            if (res.Status)
                this.listRole = res.Data.data
        })
    }

    getSettingSaleTrackingRule() {
         SystemAPI.getSaleTrackingRule().then((res) => {
            if (res.Status) {
                this.systemDefaultConfig = res.Data.data
            }
        })
    }

    getVendors() {
        this.listVendors = [];
        ProductAPI.getVendorLists({ page: 1, page_size: 100 }).then((res) => {
            if (res.Status)
                this.listVendors = res.Data.data
        })
    }

    getTagChat() {
        this.listTag = [];
        // if (this.listTag.length === 0) {
        let param = {
            // target_object: "chat"
        }
        TagAPI.list(param).then((res) => {
            if (res.Status)
                this.listTag = res.Data.data
        })
        // }
    }

    getPaymentMethod() {
        this.listPaymentMethods = [];
        OrderAPI.createPaymentMethods().then((res) => {
            if (res.Status)
                this.listPaymentMethods = res.Data.data
        })
    }

    getTaxes() {
        ProductAPI.getTaxes().then((res) => {
            if (res.Status)
                this.taxes = res.Data.data
        })
    }

    getPosAddress() {
        this.listPOSAddress = [];
        PosAPI.listAddress({ page: 1, page_size: 100, status: 1 }).then((res) => {
            if (res.Status) {
                this.listPOSAddress = res.Data.data
            }
        })
    }

    getWarehouses() {
        this.warehouses = [];
        WarehouseAPI.getWarehouses({ page: 1, page_size: 100 }).then((res) => {
            if (res.Status) {
                this.warehouses = res.Data.data
            }
        })
    }
    getListCategories () {
        this.listProjectCategory = [];
        RealEstateAPI.getPropProjectCategories({}).then((res) => {
            if (res.Status) {
                this.listProjectCategory = res.Data.data
            }
        })
    }

    getCustomerType() {
        this.listCustomerTypes = [];
        ContactAPI.typesCustomer().then((res) => {
            if (res.Status)
                this.listCustomerTypes = [{
                    id: 0,
                    name: 'Mặc định',
                }, ...res.Data.data]
        }
        )
    }

    getCategory() {
        this.categories = []
        ProductAPI.categories().then((res) => {
            if (res.Status) {
                let dataTemp: Category[] = res.Data.data?.filter(x => x.parent_id === 0);
                this.convertCategory(res.Data.data, dataTemp)
                this.categories = dataTemp
            } else {
                this.categories = []
            }
        })
    }

    convertCategory(source, data) {
        data.forEach(element => {
            element.children = source.filter(x => x.parent_id === element.id);
            this.convertCategory(source, element.children)
        });
    }
    getFiedImportContact() {
        this.fieldImportContact = [];
        ContactAPI.fieldImportContact().then((res) => {
            if (res.Status) {
                let data = res.Data.data;
                let temp: any[] = [];
                for (const key in data) {
                    let item = {
                        key: key,
                        value: data[key]
                    }
                    temp = [...temp, item];
                }
                this.fieldImportContact = temp;
            }
        })
    }

    getSource() {
        this.fetchInternalSource();
    }

    fetchInternalSource() {
        this.sources = []
        ContactAPI.listSource().then((res) => {
            if (res.Status) {
                this.sources = res.Data.data;
            }
        })
    }

    async getProjectTask() {
        this.listProject = [];
        TaskAPI.projects().then((res) => {
            if (res.Status) {
                this.listProject = res.Data.data
            }
        })
    }
    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            this.sources = data?.sources || []
            this.fieldImportContact = data?.fieldImportContact || []
            this.categories = data?.categories || []
            this.listCustomerTypes = data?.listCustomerTypes || []
            this.listPaymentMethods = data?.listPaymentMethods || []
            this.listTag = data?.listTag || []
            this.listRole = data?.listRole || []
            this.taxes = data?.taxes || []
            this.listPOSAddress = data?.listPOSAddress || []
            this.warehouses = data?.warehouses || [];
            this.listProject = data?.listProject || [];
            this.listMenus = data?.listMenus || [];
            this.listSubMenus = data?.listSubMenus || [];
            return data;
        } catch (e) {
            return null;
        }
    }

    getInfoCompany() {
        this.infoCompany = new LegalModel();
        AddvanceSettingAPI.getLegalRepresentative().then((res) => {
            if (res.Status) {
                if (res.Data.data.length > 0) {
                    this.infoCompany = res.Data?.data[0]?.value;
                }

            }
        })
    }


}