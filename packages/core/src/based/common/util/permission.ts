import { useCoreStores } from "../../../stores";

function arrayToEnum<T extends string>(arr: T[]): Record<T, T> {

    return arr.reduce((acc, key) => {
        acc[key] = key;
        return acc;
    }, {} as Record<T, T>);
}

export function checkPermission(group_code) {
    const { sessionStore } = useCoreStores();
    let listGroup = sessionStore.role_info?.permissions?.find(x => x.group_code === group_code);
    if (listGroup) {
        return listGroup.short_alias;
    }
    return undefined;
}

export function checkPermissionRole(role) {
    const { sessionStore } = useCoreStores();
    if (sessionStore.profile?.roles?.find(x => x.id === role)) {
        return true;
    }
    return false;
}

// export function getPermissionAction(menuCode, group_code) {
//     const { sessionStore } = useCoreStores();
//     let res = sessionStore.role_info?.permissions?.find(x => x.data == menuCode);
//     if (res) {
//         return res.data?.find(x => x.alias === group_code);
//     } else {
//         return undefined;
//     }
// }