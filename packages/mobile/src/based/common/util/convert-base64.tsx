import { Alert, Platform } from 'react-native';
import RNFS from 'react-native-fs';
import ImageResizer from 'react-native-image-resizer';
export async function convertBase64(uri) {
    try {
        var base64 = await RNFS.readFile(uri, 'base64')
        return base64
    }
    catch (err: any) {
        Alert.alert("Thông báo", err)
        return null;
    }
}

export async function resizeImage(uri: any, quality: number = 100) {
    // if (params.assets[0].fileSize > 1000000)
    //     cl = 50;
    // if (params.assets[0].fileSize > 4000000)
    //     cl = 40;
    // if (Platform.OS === "android") {
    //     cl = 90;
    // }
    const response = await ImageResizer.createResizedImage(uri, 1200, 800, 'JPEG', quality, 0)
    return response;
} 