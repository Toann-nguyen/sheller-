import { linkStore } from 'core-assets';
import { Alert, Linking, Platform } from "react-native";
import VersionCheck from "react-native-version-check";

export async function checkVersionStore() {
    VersionCheck.getLatestVersion().then(latestVersion => {
        const currentVersion = VersionCheck.getCurrentVersion();
        if (
            Number(latestVersion.replace(/\./g, '')) >
            Number(currentVersion.replace(/\./g, ''))
        ) {
            Alert.alert('Thông báo', 'Đã có phiên bản mới, mở store để cập nhật',
                [
                    {
                        text: 'Hủy',
                        onPress: () => console.log('Cancel Pressed'),
                        style: 'cancel',
                    },
                    { text: 'Cập nhật', onPress: () => openInStore() },
                ],
                { cancelable: false })
        }
    })
    // const latestVersion = '10000000'; // version store
}

const openInStore = () => {
    Linking.openURL(
        Platform.OS === 'ios' ? linkStore.appStore : linkStore.googlePlay
    );
};