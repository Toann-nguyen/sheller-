import { Platform } from 'react-native';
import Permissions, { PERMISSIONS } from 'react-native-permissions';
const { SIRI, ...PERMISSIONS_IOS } = PERMISSIONS.IOS; // remove siri (certificate required)

export const PLATFORM_PERMISSIONS_CAMERA: any = Platform.select<
    typeof PERMISSIONS.ANDROID | typeof PERMISSIONS_IOS | {}
>({
    android: PERMISSIONS.ANDROID.CAMERA,
    ios: PERMISSIONS.IOS.CAMERA,
    default: {}
});

const PLATFORM_PERMISSIONS_MIC: any = Platform.select<
    typeof PERMISSIONS.ANDROID | typeof PERMISSIONS_IOS | {}
>({
    android: PERMISSIONS.ANDROID.RECORD_AUDIO,
    ios: PERMISSIONS.IOS.MICROPHONE,
    default: {}
});

export enum PERMISSION_STATE {
    AUTHORIZED = 'authorized',
    DENIED = 'denied',
    UNDETERMINED = 'undetermined'
}

export class AbstractPermissionManager {
    constructor() {

    }

    static requestMicrophonePermission() {
        return new Promise((resolve, reject) => {

            Permissions.check(PLATFORM_PERMISSIONS_MIC).then(checkResponse => {
                resolve(checkResponse)
            })
        })
    }

    static requestCameraPermission() {

        return new Promise((resolve, reject) => {
            Permissions.check(PLATFORM_PERMISSIONS_CAMERA).then(checkResponse => {
                resolve(checkResponse)
            })
        })
    }
}


