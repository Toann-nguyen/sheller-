import messaging from "@react-native-firebase/messaging";
import moment from "moment";
import TouchID from "react-native-touch-id";
import VoipPushNotification from 'react-native-voip-push-notification';
import { useCoreStores } from "../../../../../core/src/stores/useCoreStores";
import { navigate } from "../../../navigation/root-navigation";
import { isIos } from "./devices";
import { tronLog } from "./log";

export async function requestUserPermission() {
    const { sessionStore } = useCoreStores()
    const authStatus = await messaging().requestPermission();
    const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
    if (enabled) {
        if (isIos) {
            sessionStore.tokenNotif = await messaging().getAPNSToken();
        } else {
            sessionStore.tokenNotif = await messaging().getToken();
        }
        await messaging().registerDeviceForRemoteMessages();
        await messaging().setAutoInitEnabled(true)
        if (isIos) {
            VoipPushNotification.registerVoipToken();
            VoipPushNotification.addEventListener('register', (token) => {
                console.log('voiptoken', token)
                sessionStore.voipToken = token;
            });
        }
    }

    const optionalConfigObject = {
        unifiedErrors: false, // use unified error messages (default false)
        passcodeFallback: false // if true is passed, itwill allow isSupported to return an error if the device is not enrolled in touch id/face id etc. Otherwise, it will just tell you what method is supported, even if the user is not enrolled.  (default false)
    }
    TouchID.isSupported(optionalConfigObject)
        .then(biometryType => {
            // Success code
            if (biometryType === 'FaceID') {
                sessionStore.isSupportedFaceId = true;
            } else {
                console.log('TouchID is supported.');
            }
        })
        .catch(error => {
            // Failure code
            console.log("TouchID", error);
        });
}

export const checkTimeout = async () => {
    const { sessionStore } = useCoreStores()
    try {
        let timeNow = moment();
        if (timeNow.add("hour", -2).valueOf() > sessionStore.time_session!) {
            sessionStore.onLogout();
            // callStore.phone_default = undefined;
            navigate('LoginScreen')
        }
    } catch (e) {
        tronLog("eeeeeee1111")
    }
}