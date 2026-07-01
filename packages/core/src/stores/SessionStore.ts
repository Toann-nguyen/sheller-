import {
    action,
    computed,
    // action,
    // flow,
    // autorun,
    // computed,
    makeAutoObservable,
    makeObservable,
    observable
} from 'mobx';
import { clearPersistedStore, getPersistedStore, makePersistable } from 'mobx-persist-store';
import { dataURLs } from '../based/configs';
import { UserAPI, setBaseUrl, setToken } from '../based/servers';
import { cacheService } from '../based/services/CacheService';
import { IPOS, IRole } from '../models';
import { RoleModel } from '../models/role-model';
import CodePushDeploymentInfo from './codepush.json';
import { ObserverablePersis, localStore, platform } from './ObserverablePersis';

class CompanyInfo {
    id!: string;
    name!: string;
    address!: string;
}
export class ISession {
    token?: string;
    username?: string;
    fullname?: string;
    password?: string;
    companyCode?: string;
    companyInfo?: CompanyInfo;
}

export interface ICallAccount {
    id?: number,
    username?: string;
    phone_number?: string;
    password?: string;
    domain?: string;
    api_version?: string;
    port?: string;
}

export interface IPropetiesApprove {
    has_approval_permission?: number;
    is_notificated: number;

}
export interface IApprovePermission {
    quote?: IPropetiesApprove;
    order?: IPropetiesApprove;
    contract?: IPropetiesApprove;
}

export class IProfile {
    @observable id?: number;
    @observable fullname?: string;
    @observable text?: string;
    @observable email?: string;
    @observable username?: string;
    @observable phone_number?: string;
    @observable dob?: string;
    @observable gender?: number;
    @observable address?: string;
    @observable note?: string;
    @observable language?: number;
    @observable avatar?: string;
    @observable shortcut_role?: string;
    @observable user_entity_type_id?: number;
    @observable role_info?: any = undefined;
    @observable call_accounts?: ICallAccount[] = []
    @observable roles?: IRole[];
    @observable approval_permissions?: IApprovePermission;
    @observable token_omeet?: string;
    @observable meet_id?: string;
    @observable avatar_image_id?: string;

    constructor() {
        makeObservable(this)
    }
}

export enum DeployEnviroment {
    Production = 'Production',
    Staging = 'Staging',
    Dev = 'Dev',
}
export class SessionStore {
    @observable baseURL?: string = '';
    @observable companyCode?: string = '';
    @observable username?: string = '';
    @observable infoCompany?: any = undefined;
    @observable isSupportedFaceId: boolean = false;
    @observable schatURL?: string = '';
    @observable schatToken?: string = '';

    @observable listDeployment: string[] = ['Production', 'Staging', 'Dev'];

    @observable deployEnviroment: string = DeployEnviroment.Production;

    @observable time_session?: number = undefined;
    @observable session?: ISession = undefined;
    @observable tokenNotif?: string | null = null;
    @observable voipToken?: string | null = null;
    @observable profile?: IProfile = undefined;
    @observable warehouse_working?: any = undefined;
    @observable role_working?: IRole = undefined;
    @observable role_info?: RoleModel = undefined;
    @observable posAddress?: IPOS = undefined;

    listener: any = null;

    @observable nowKey: string =
        platform === 'ios'
            ? CodePushDeploymentInfo.ios[this.deployEnviroment]
            : CodePushDeploymentInfo.android[this.deployEnviroment];

    sessionLogin: any = {};

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        if (platform === "web") {
            ObserverablePersis(this, 'session', 'SessionStore.session');
            ObserverablePersis(this, 'deployEnviroment', 'SessionStore.deployEnviroment');
            ObserverablePersis(this, 'baseURL', 'SessionStore.baseURL');
            ObserverablePersis(this, 'tokenNotif', 'SessionStore.tokenNotif');
            ObserverablePersis(this, 'voipToken', 'SessionStore.voipToken');
            ObserverablePersis(this, 'profile', 'SessionStore.profile');
            ObserverablePersis(this, 'companyCode', 'SessionStore.companyCode');
            ObserverablePersis(this, 'username', 'SessionStore.username');
            ObserverablePersis(this, 'infoCompany', 'SessionStore.infoCompany');
            ObserverablePersis(this, 'isSupportedFaceId', 'SessionStore.isSupportedFaceId');
            ObserverablePersis(this, 'time_session', 'SessionStore.time_session');
            ObserverablePersis(this, 'role_working', 'SessionStore.role_working');
            ObserverablePersis(this, 'warehouse_working', 'SessionStore.warehouse_working');
            ObserverablePersis(this, 'role_info', 'SessionStore.role_info');
            ObserverablePersis(this, 'posAddress', 'SessionStore.posAddress');
            this.init()
        } else {
            makePersistable(this, {
                name: 'SessionStore',
                properties: ['session', "deployEnviroment", 'baseURL', 'tokenNotif', "voipToken", "profile", "companyCode", "username", "infoCompany", "isSupportedFaceId", 'time_session', 'role_working', 'warehouse_working', "role_info", 'posAddress'],
                storage: localStore,
                expireIn: 63115200000,
                // removeOnExpiration: true,
                // stringify: false,
                // debugMode: true,
            });
        }

    }

    @computed get deploymentKey() {
        let key = platform === 'ios'
            ? CodePushDeploymentInfo.ios[this.deployEnviroment]
            : CodePushDeploymentInfo.android[this.deployEnviroment];
        return key;
    }

    @computed get deployment() {
        return this.deployEnviroment;
    }

    @action changeDeployEnvirmonent = (deployment: string) => {
        if (deployment === this.deployEnviroment) return;
        this.deployEnviroment = deployment;
        this.nowKey =
            platform === 'ios'
                ? CodePushDeploymentInfo.ios[this.deployEnviroment]
                : CodePushDeploymentInfo.android[this.deployEnviroment];
        if (this.listener) {
            setTimeout(() => {
                this.listener();
            }, 1000);
        }
    };

    @action setListener = (listener: any) => {
        this.listener = listener;
    };


    @action changeURL = (url) => {
        this.baseURL = url;
    }

    onSwitchAccount = async (value: ISession) => {
        setToken(value.token)
        let domaim = dataURLs.find(x => x.companyCode === value.companyCode);
        this.baseURL = domaim?.domain;
        setBaseUrl(domaim?.domain)
        this.session = value;
        this.companyCode = value.companyCode;
        this.infoCompany = value.companyInfo;
        this.username = value.username;
        cacheService.init(this.session?.token);
        this.loadProfile()
    }

    async onLogout() {
        this.session = undefined;
        this.profile = undefined;
        // const { callStore } = useCoreStores();
        // await callStore.clearPersistedData();
        // let databaseInstance = RealmDatabase.getInstance();
        // const realm = await databaseInstance.open();
        // realm.write(() => {
        //     realm.deleteAll()
        // })
    }


    async clearPersistedData() {
        await clearPersistedStore(this);
    }

    async getPersistedData() {
        const data = await getPersistedStore(this);
        this.session = data?.session;
        this.tokenNotif = data?.tokenNotif;
        this.voipToken = data?.voipToken;
        this.profile = data?.profile;
        this.username = data?.username;
        this.companyCode = data?.companyCode;
        this.infoCompany = data?.infoCompany;
        this.isSupportedFaceId = data?.isSupportedFaceId || false;
        this.time_session = data?.time_session;
        this.role_working = data?.role_working;
        this.warehouse_working = data?.warehouse_working;
        this.role_info = data?.role_info;
        this.posAddress = data?.posAddress;

        if (data?.session?.token) {
            setToken(data?.session?.token)
            setBaseUrl(data.baseURL)
            // this.changeURL(data.baseURL)
            cacheService.init(this.session?.token);
            this.loadProfile()
        }
        return data;
    }

    get myWarehouses() {
        return this.role_working?.warehouse;
    }

    init() {
        if (this.session?.token) {
            setToken(this.session?.token)
            // setBaseUrl(this.baseURL)
            cacheService.init(this.session?.token);
            this.loadProfile()
        }
    }

    async loadProfile() {
        let res = await UserAPI.getProfile()
        if (res.Status) {
            this.profile = res.Data.data;
            if (this.profile?.call_accounts && this.profile?.call_accounts.length > 0) {
                cacheService.phone_default = this.profile?.call_accounts[0]
            }
        }
    }

    loadRoleInfo() {

        if (this.role_working?.id)
            UserAPI.listRole({ id: this.role_working?.id }).then((res) => {
                if (res.Status && res.Data.data && res.Data.data.length > 0) {
                    this.role_info = res.Data.data[0];
                } else {
                    this.role_info = undefined;
                }
            }).catch((err) => {
                this.role_info = undefined;
            })
        else {
            this.role_info = undefined;
        }
    }

    logout() {
        this.time_session = undefined;
        this.session = undefined;
        this.tokenNotif = null;
        this.voipToken = null;
        this.profile = undefined
        this.warehouse_working = undefined
        this.role_working = undefined
        this.role_info = undefined;
        this.posAddress = undefined;
        this.schatURL = undefined;
        this.schatToken = undefined;
    }
}