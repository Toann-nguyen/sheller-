import { BackHandler, Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";
import { GoogleVisionBarcodesDetectedEvent, RNCamera } from "react-native-camera";
import React, { useEffect, useRef } from "react";
import Icon from "react-native-vector-icons/Ionicons";
import { uiService } from "../../services/UIService";
import BarcodeFinder from "./barcode-finder";
import ReactNativeModal from "react-native-modal";
export class ShowBarcodeScan {
    constructor() {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <BarcodeScan
                resolve={resolve}
            />);
        return response;
    }
}

interface IBarcodeScan {
    resolve: (code: any) => void;
}
export const BarcodeScan = ({ resolve }: IBarcodeScan) => {
    const cameraRef = useRef(null);

    useEffect(() => {
        BackHandler.addEventListener('hardwareBackPress', () => {
            resolve(null)
            return true;
        })
        return () => {
            BackHandler.removeEventListener('hardwareBackPress', () => {
                resolve(null)
                return true;
            })
        }
    }, [])

    const barcodeRecognized = (e: GoogleVisionBarcodesDetectedEvent) => {
        if (e.barcodes.length > 0)
            resolve(e.barcodes[0].data)
    };

    return <View style={styles.container}>
        <TouchableOpacity
            onPress={() => resolve(null)}
            style={{ zIndex: 999999, position: 'absolute', left: 16, top: 50 }}
            hitSlop={{ top: 10, bottom: 10, right: 10, left: 10 }}>
            <Icon name="close" size={25} />
        </TouchableOpacity>
        <RNCamera
            style={styles.preview}
            type={RNCamera.Constants.Type.back}
            flashMode="auto"
            autoFocus="on"
            onGoogleVisionBarcodesDetected={(e) => barcodeRecognized(e)}
        // googleVisionBarcodeType={RNCamera.Constants.GoogleVisionBarcodeDetection.BarcodeType.ALL}
        >
            <BarcodeFinder width={280} height={220} redlinewidth={280} redlinebottom={110} borderColor="#7CFC00" borderWidth={2} />
        </RNCamera>
    </View>
}



const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
        height: Dimensions.get('window').height,
        width: Dimensions.get('window').width,
        backgroundColor: '#fff',
        padding: 0,
        margin: 0,
    },
    preview: {
        flex: 0,
        justifyContent: "center",
        alignItems: "center",
        height: Dimensions.get('window').width,
        width: Dimensions.get('window').width,
    },
    modal: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    modal1: {
        opacity: 0.9,
        backgroundColor: 'transparent'
    },
    modal2: {
        backgroundColor: 'black'
    },
    textBlock: {
        color: '#F00',
        position: 'absolute',
        textAlign: 'center',
        backgroundColor: 'transparent',
    },
    facesContainer: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        left: 0,
        top: 0,
    },
});
