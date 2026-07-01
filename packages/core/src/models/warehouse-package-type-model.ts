export class WarehousePackageTypeModel {
    id!: number;
    name!: string;
    notes!: string;
    active!: number;
    created_at!: string;
    created_by!: {
        id: number;
        fullname: string;
    }
    package_materials!: PackageMaterialModel[]
}
export class PackageMaterialModel {
    id!: number;
    name!: string;
    notes!: string;
    active!: number;
    created_at!: string;
    created_by!: {
        id: number;
        fullname: string;
    };
}

export enum StatusTemplate {
    ACTIVE = 1,
    INACTIVE = 0
}