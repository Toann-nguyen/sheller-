import { tronLog } from 'app-common';
import { Default } from 'app-component';
import { useStores } from 'app-store';
import { observer } from 'mobx-react';
import { Stack } from 'native-base';
import React, { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { BluetoothManager } from 'react-native-bluetooth-escpos-printer';
interface IProps {
    navigation: any;
}
const PrintingScreen = observer(({ navigation }: IProps) => {
    const { uiStore } = useStores()
    const [pairedDevices, setPairedDevices] = useState<any[]>([]);
    const [foundDs, setFoundDs] = useState<any[]>([]);
    const [bleOpend, setBleOpend] = useState<boolean>(false);
    const [loading, setLoading] = useState(false);
    const [boundAddress, setBoundAddress] = useState<any>();
    let count = 0;
    useMemo(() => {
        // BluetoothManager.enableBluetooth().then((r) => {
        //     var paired: any[] = [];
        //     tronLog("enableBluetooth", r)
        //     if (r && r.length > 0) {
        //         for (var i = 0; i < r.length; i++) {
        //             try {
        //                 paired.push(JSON.parse(r[i])); // NEED TO PARSE THE DEVICE INFORMATION
        //             } catch (e) {
        //                 //ignore
        //             }
        //         }
        //     }
        // }, (err) => {
        // });
    }, [])

    const checkBluetooth = async () => {
        // tronLog('checkBluetooth')
        // if (count > 3 || bleOpend) return;
        // let isBluetooth = await BluetoothManager.isBluetoothEnabled()
        // tronLog('isBluetooth', isBluetooth)
        // if (isBluetooth === "true")
        //     setBleOpend(true);
        // else {
        //     checkBluetooth()
        //     count++
        // }
    }

    useMemo(async () => {
        await checkBluetooth()
    }, [])

    const deviceFoundEvent = useCallback(
        rsp => {
            var r: any = null;
            try {
                if (typeof rsp.device === 'object') {
                    r = rsp.device;
                } else {
                    r = JSON.parse(rsp.device);
                }
            } catch (e) {
                // ignore error
            }

            if (r) {
                let found = foundDs || [];
                if (found.findIndex) {
                    let duplicated = found.findIndex(function (x) {
                        return x.address == r.address;
                    });
                    if (duplicated == -1) {
                        found.push(r);
                        setFoundDs(found);
                    }
                }
            }
        },
        [foundDs],
    );

    const deviceAlreadPaired = useCallback(
        rsp => {
            tronLog('deviceAlreadPaired', rsp)
            var ds: any = null;
            if (typeof rsp.devices === 'object') {
                ds = rsp.devices;
            } else {
                try {
                    ds = JSON.parse(rsp.devices);
                } catch (e) { }
            }
            if (ds && ds.length) {
                let pared = pairedDevices;
                if (pared.length < 1) {
                    pared = pared.concat(ds || []);
                }
                setPairedDevices(pared);
            }
        },
        [pairedDevices],
    );

    const scanDevices = useCallback(() => {
        // setLoading(true);
        // BluetoothManager.scanDevices().then(
        //     s => {
        //         // const pairedDevices = s.paired;
        //         var found = s.found;
        //         try {
        //             found = JSON.parse(found); //@FIX_it: the parse action too weired..
        //         } catch (e) {
        //             //ignore
        //         }
        //         var fds = foundDs;
        //         if (found && found.length) {
        //             fds = found;
        //         }
        //         setFoundDs(fds);
        //         setLoading(false);
        //     },
        //     er => {
        //         setLoading(false);
        //         // ignore
        //     },
        // );
    }, [foundDs]);


    useMemo(async () => {
        // let isBluetooth = await BluetoothManager.isBluetoothEnabled()
        // tronLog('isBluetooth', isBluetooth)
        // setBleOpend(isBluetooth);
        // if (isBluetooth) {
        //     tronLog('scanDevices')
        //     setLoading(true)
        //     let res = await BluetoothManager.scanDevices()
        //     tronLog('res', res)
        //     var found = res.found;
        //     try {
        //         found = JSON.parse(found); //@FIX_it: the parse action too weired..
        //     } catch (e) {
        //         //ignore
        //     }
        //     setFoundDs(found)
        //     setLoading(false)
        // }
        // if (Platform.OS === 'ios') {
        //     let bluetoothManagerEmitter = new NativeEventEmitter(BluetoothManager);
        //     bluetoothManagerEmitter.addListener(BluetoothManager.EVENT_DEVICE_ALREADY_PAIRED, rsp => {
        //         tronLog('deviceAlreadPaired', rsp)
        //         deviceAlreadPaired(rsp);
        //     });
        //     bluetoothManagerEmitter.addListener(BluetoothManager.EVENT_DEVICE_FOUND, rsp => {
        //         // deviceFoundEvent(rsp);
        //     });
        //     bluetoothManagerEmitter.addListener(BluetoothManager.EVENT_CONNECTION_LOST, () => {
        //         tronLog('EVENT_CONNECTION_LOST')
        //     });
        // } else if (Platform.OS === 'android') {
        //     DeviceEventEmitter.addListener(BluetoothManager.EVENT_DEVICE_ALREADY_PAIRED, rsp => {
        //         deviceAlreadPaired(rsp);
        //     });
        //     DeviceEventEmitter.addListener(BluetoothManager.EVENT_DEVICE_FOUND, rsp => {
        //         deviceFoundEvent(rsp);
        //     });
        //     DeviceEventEmitter.addListener(BluetoothManager.EVENT_CONNECTION_LOST, () => {
        //         setBoundAddress(undefined);
        //     });
        //     DeviceEventEmitter.addListener(BluetoothManager.EVENT_BLUETOOTH_NOT_SUPPORT, () => {
        //         //   ToastAndroid.show('Device Not Support Bluetooth !', ToastAndroid.LONG);
        //     });
        // }
    }, [deviceFoundEvent, deviceAlreadPaired])



    const connect = row => {
        // uiStore.showLoading()
        // BluetoothManager.connect(row.address).then(
        //     s => {
        //         uiStore.hideLoading()
        //         setBoundAddress(row);
        //     },
        //     e => {
        //         uiStore.hideLoading()
        //     },
        // );
    };

    const unPair = address => {
        // uiStore.showLoading()
        // BluetoothManager.unpaire(address).then(
        //     s => {
        //         uiStore.hideLoading()
        //         setBoundAddress(undefined);
        //     },
        //     e => {
        //         uiStore.hideLoading()
        //     },
        // );
    };


    const onScan = useCallback(async () => {
        // try {
        //     let isBluetooth = await BluetoothManager.isBluetoothEnabled()
        //     tronLog('isBluetooth', isBluetooth)
        //     setBleOpend(isBluetooth);
        //     if (isBluetooth) {
        //         tronLog('scanDevices')
        //         setLoading(true)
        //         let res = await BluetoothManager.scanDevices()
        //         tronLog('res', res)
        //         var found = res.found;
        //         try {
        //             found = JSON.parse(found); //@FIX_it: the parse action too weired..
        //         } catch (e) {
        //             //ignore
        //         }
        //         setFoundDs(found)
        //         setLoading(false)
        //     }
        // } catch (err) {
        //     console.warn(err);
        // }
    }, [scanDevices]);


    const ItemList = ({ label, value, onPress, connected, actionText }) => {
        return (
            <View>
                <View>
                    <Text>{label || 'UNKNOWN'}</Text>
                    <Text>{value}</Text>
                </View>
                {connected && <Text>Đã kết nối</Text>}
                <TouchableOpacity onPress={onPress} >
                    <Text>{actionText}</Text>
                </TouchableOpacity>

            </View>
        );
    };


    return (
        <Stack width={"100%"} height={"100%"}>
            <Default title='Cấu hình máy in' leftButton />
            <ScrollView style={styles.container}>
                <View style={styles.bluetoothStatusContainer}>
                    <Text>
                        Bluetooth {bleOpend ? 'OK' : 'Not OK'}
                    </Text>
                </View>
                {!bleOpend && <Text style={styles.bluetoothInfo}>Chưa bật kết nối bluetooth</Text>}
                <Text style={styles.sectionTitle}>Danh sách thiết bị:</Text>
                <TouchableOpacity onPress={onScan}>
                    <Text>Tìm máy in</Text>
                </TouchableOpacity>
                {loading && <ActivityIndicator size={"large"} />}
                <Stack>
                    {foundDs.map((item, index) =>
                        <TouchableOpacity key={item.address} onPress={() => connect(item)}>
                            <Text>{item.name}</Text>
                        </TouchableOpacity>
                    )}
                </Stack>
                {!loading && !boundAddress && (
                    <Text style={styles.printerInfo}>Không có thiết bị nào được kết nối</Text>
                )}
                <Text style={styles.sectionTitle}>Thiết bị đang kết nối là:</Text>
                {boundAddress && (
                    <ItemList
                        label={boundAddress.name}
                        value={boundAddress.address}
                        onPress={() => { }}
                        actionText="Hủy kết nối"
                        connected={true}
                    />
                )}
                <View style={styles.containerList}>
                    {pairedDevices.map((item, index) => {
                        return (
                            <ItemList
                                key={index}
                                onPress={() => { }}
                                label={item.name}
                                value={item.address}
                                connected={item.address === boundAddress?.address}
                                actionText="Hủy kết nối"
                            />
                        );
                    })}
                </View>
            </ScrollView>
        </Stack>
    );
})

export { PrintingScreen };


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
        paddingHorizontal: 20,
    },
    containerList: { flex: 1, flexDirection: 'column' },
    bluetoothStatusContainer: { justifyContent: 'flex-end', alignSelf: 'flex-end' },
    // bluetoothStatus: color => ({
    //     backgroundColor: color,
    //     padding: 8,
    //     borderRadius: 2,
    //     color: 'white',
    //     paddingHorizontal: 14,
    //     marginBottom: 20,
    // }),
    bluetoothInfo: { textAlign: 'center', fontSize: 16, color: '#FFC806', marginBottom: 20 },
    sectionTitle: { fontWeight: 'bold', fontSize: 18, marginBottom: 12 },
    printerInfo: { textAlign: 'center', fontSize: 16, color: '#E9493F', marginBottom: 20 },
});

