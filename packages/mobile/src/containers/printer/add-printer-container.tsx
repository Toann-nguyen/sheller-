import { Colors, fontStyles } from 'app-assets';
import { tronLog } from 'app-common';
import { ButtonBase, ButtonOutline, RadioSelect } from 'app-component';
import { useStores } from 'app-store';
import { hitSlop } from "core-assets";
import { observer, useLocalObservable } from 'mobx-react';
import { Input, Row, Stack } from 'native-base';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, DeviceEventEmitter, NativeEventEmitter, Platform, Text, TouchableOpacity } from 'react-native';
// import { BluetoothManager } from 'react-native-bluetooth-escpos-printer';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/Ionicons';
import { PrinterModel } from '../../mobx-store/stores/PrinterStore';
interface IProps {
    onClose: () => void;
}
const AddPrinterContainer = observer(({ onClose }: IProps) => {
    const { printerStore } = useStores();
    const [pairedDevices, setPairedDevices] = useState<any[]>([]);
    const [foundDs, setFoundDs] = useState<any[]>([]);
    const [bleOpend, setBleOpend] = useState<boolean>(false);
    const [loading, setLoading] = useState(false);
    const [printer, setPrinter] = useState<PrinterModel>(new PrinterModel());
    const [printerConnected, setPrinterConnected] = useState<any>()
    const [ipLan1, setIPLan1] = useState<string>()
    const [ipLan2, setIPLan2] = useState<string>()
    const [ipLan3, setIPLan3] = useState<string>()
    const [ipLan4, setIPLan4] = useState<string>()
    const refLan1 = useRef();
    const refLan2 = useRef<any>(null);
    const refLan3 = useRef<any>(null);
    const refLan4 = useRef<any>(null);

    let devices = useLocalObservable(() => ({
        data: [] as any,
        setData(data) {
            this.data = data
        }
    }))
    let count = 0;
    useMemo(() => {
        BluetoothManager.enableBluetooth().then((r: any) => {
            var paired: any[] = [];
            if (r && r.length > 0) {
                for (let i = 0; i < r.length; i++) {
                    try {
                        if (r[i])
                            paired.push(JSON.parse(r[i])); // NEED TO PARSE THE DEVICE INFORMATION
                    } catch (e) {
                        //ignore
                    }
                }
            }
        }, (err) => {
        });
    }, [])

    const checkBluetooth = async () => {
        tronLog('checkBluetooth')
        if (count > 3 || bleOpend) return;
        let isBluetooth = await BluetoothManager.isBluetoothEnabled()
        tronLog('isBluetooth', isBluetooth)
        if (isBluetooth === "true" || isBluetooth === true)
            setBleOpend(true);
        else {
            checkBluetooth()
            count++
        }
    }

    useMemo(async () => {
        await checkBluetooth()
    }, [])

    useMemo(async () => {
        devices.data = [];
        if (Platform.OS === 'ios') {
            let bluetoothManagerEmitter = new NativeEventEmitter(BluetoothManager);
            // bluetoothManagerEmitter.addListener(BluetoothManager.EVENT_DEVICE_ALREADY_PAIRED, rsp => {
            //     tronLog('deviceAlreadPaired', rsp)
            //     deviceAlreadPaired(rsp);
            // });
            let event = bluetoothManagerEmitter.addListener(BluetoothManager.EVENT_DEVICE_FOUND, rsp => {
                // tronLog('rsp', rsp)
                let r;
                if (typeof rsp.device === 'object') {
                    r = rsp.device;
                } else {
                    r = JSON.parse(rsp.device);
                }
                if (r.name) {
                    if (devices.data.find(x => x.address === r.address)) return;
                    devices.data = [...devices.data, r]
                }
            });
            // bluetoothManagerEmitter.addListener(BluetoothManager.EVENT_CONNECTION_LOST, () => {
            //     tronLog('EVENT_CONNECTION_LOST')
            //  

            return () => {
                event.remove();
                // bluetoothManagerEmitter.removeListener(BluetoothManager.EVENT_DEVICE_ALREADY_PAIRED, rsp => {
                //     deviceAlreadPaired(rsp);
                // });
                // bluetoothManagerEmitter.removeListener(BluetoothManager.EVENT_DEVICE_FOUND, rsp => {
                // });
                // bluetoothManagerEmitter.removeListener(BluetoothManager.EVENT_CONNECTION_LOST, () => {
                //     tronLog('EVENT_CONNECTION_LOST')
                // });
            }

        } else if (Platform.OS === 'android') {
            let alreadyPairedListen = DeviceEventEmitter.addListener(BluetoothManager.EVENT_DEVICE_ALREADY_PAIRED, rsp => {
                // deviceAlreadPaired(rsp);
                tronLog('EVENT_DEVICE_ALREADY_PAIRED', rsp)
                if (rsp.devices) {
                    devices.data = JSON.parse(rsp.devices).map((item) => {
                        tronLog('item', item)
                        return item
                    })
                }

                setLoading(false)
            });
            let deviceFoundListen = DeviceEventEmitter.addListener(BluetoothManager.EVENT_DEVICE_FOUND, rsp => {
                tronLog('EVENT_DEVICE_FOUND', rsp)
                // deviceFoundEvent(rsp);
            });
            let lostConnectionListen = DeviceEventEmitter.addListener(BluetoothManager.EVENT_CONNECTION_LOST, () => {

            });
            let deviceNotSupportListen = DeviceEventEmitter.addListener(BluetoothManager.EVENT_BLUETOOTH_NOT_SUPPORT, () => {
                //   ToastAndroid.show('Device Not Support Bluetooth !', ToastAndroid.LONG);
            });
            return () => {
                alreadyPairedListen.remove();
                deviceFoundListen.remove();
                lostConnectionListen.remove();
                deviceNotSupportListen.remove();
            }
        }
        return () => { }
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

    const connect = row => {
        BluetoothManager.connect(row.address).then(
            s => {
                tronLog("connected")
                setPrinterConnected(row)
            },
            e => {
                tronLog("connected error")
            },
        )
    };

    const unPair = address => {
        BluetoothManager.unpaire(address).then(
            s => {

            },
            e => {
            },
        );
    };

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
        setLoading(true);
        BluetoothManager.scanDevices().then(
            s => {
                // const pairedDevices = s.paired;
                var found = s.found;
                try {
                    found = JSON.parse(found); //@FIX_it: the parse action too weired..
                } catch (e) {
                    //ignore
                }
                var fds = foundDs;
                if (found && found.length) {
                    fds = found;
                }
                setFoundDs(fds);
                setLoading(false);
            },
            er => {
                setLoading(false);
                // ignore
            },
        );
    }, [foundDs]);

    const onScan = async () => {
        try {
            let isBluetooth = await BluetoothManager.isBluetoothEnabled()
            tronLog('isBluetooth', isBluetooth)
            setBleOpend(isBluetooth);
            if (isBluetooth) {
                tronLog('scanDevices')
                setLoading(true)
                let res = await BluetoothManager.scanDevices()
                tronLog('res', res)
                setLoading(false)
            }
        } catch (err) {
            console.warn(err);
        }
    }

    const onAddPrinter = () => {

        if (printer.deviceType === "bluetooth") {
            if (!printerConnected) {
                Alert.alert('Thông báo', "Vui lòng chọn máy in")
                return;
            }
            printer.defaultName = printerConnected.name;
            printer.address = printerConnected.address;
            printer.status = "connected";
            printerStore.printers = [...printerStore.printers || [], printer]
        }
        if (printer.deviceType === "lan") {
            if (!printer.name) {
                Alert.alert('Thông báo', "Vui lòng nhập tên máy in")
                return;
            }
            if (!ipLan1 || !ipLan2 || !ipLan3 || !ipLan4) {
                Alert.alert('Thông báo', "Vui lòng nhập địa chỉ ip")
                return;
            }
            printer.address = `${ipLan1}.${ipLan2}.${ipLan3}.${ipLan4}`;
            printerStore.printers = [...printerStore.printers || [], printer]
        }
        if (printerStore.printers && printerStore.printers.length === 1) {
            printerStore.printers[0].isDefault = true;
        }
        setTimeout(() => {
            onClose()
        }, 500);

    }

    return (
        <Stack borderTopRadius={12} backgroundColor="#fff" height={"90%"} p={3}>
            <Row justifyContent={"space-between"}>
                <Stack w={10} />
                <Text style={[fontStyles.titleLarge, { textAlign: 'center' }]}>Thêm máy in mới</Text>
                <Stack w={10} alignItems="flex-end">
                    <TouchableOpacity hitSlop={hitSlop}
                        onPress={onClose}
                    >
                        <Icon name='close' size={20} />
                    </TouchableOpacity>
                </Stack>
            </Row>
            <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: 12, paddingBottom: 200 }}>
                <Stack space={3}>
                    <Row justifyContent={"space-between"}>
                        <Text style={fontStyles.txtNormal}>Khổ giấy in</Text>
                        <RadioSelect label='57/58 mm' isChecked={printer.paperSize == "58"}
                            onPress={() => printer.paperSize = '58'}
                        />
                        <RadioSelect label='80 mm' isChecked={printer.paperSize == "80"}
                            onPress={() => printer.paperSize = '80'}
                        />
                    </Row>
                    <Stack>
                        <Text style={fontStyles.txtNormal}>Tên máy in</Text>
                        <Input placeholder='Nhập tên máy in' variant={"underlined"}
                            value={printer.name}
                            onChangeText={(value) => { printer.name = value }}
                        />
                    </Stack>
                    <Row justifyContent={"space-between"}>
                        <ButtonOutline label='Máy in Bluetooth' style={{ width: '48%' }}
                            template={printer.deviceType === "bluetooth" ? "PRIMARY" : "BASE"}
                            leftIcon={<Icon name='bluetooth' size={20} style={{ marginRight: 8, color: printer.deviceType === "bluetooth" ? Colors.primary[1] : Colors.neutral[2] }} />}
                            onPress={() => printer.deviceType = "bluetooth"}
                        />
                        <ButtonOutline label='Máy in Lan' style={{ width: '48%' }}
                            template={printer.deviceType === "lan" ? "PRIMARY" : "BASE"}
                            leftIcon={<Icon name='wifi' size={20} style={{ marginRight: 8, color: printer.deviceType === "lan" ? Colors.primary[1] : Colors.neutral[2] }} />}
                            onPress={() => printer.deviceType = "lan"}
                        />
                    </Row>
                    <Stack borderWidth={1} borderStyle="dashed" borderColor={Colors.neutral[3]} />
                    {printer.deviceType === "bluetooth" &&
                        <Stack space={1}>
                            <Text style={fontStyles.txtNormal}>Thiết bị máy in gần bạn</Text>
                            <Text style={fontStyles.sub}>Bạn cần nhất nút kết nối đến thiết bị máy in của bạn</Text>
                            {!bleOpend && <Text style={fontStyles.txtWarning}>Chưa bật kết nối bluetooth</Text>}
                            {devices.data.map((item, index) =>
                                <TouchableOpacity key={item.address} onPress={() => connect(item)}>
                                    <Row style={printerConnected?.address === item.address && { borderWidth: 1, }}
                                        borderColor={Colors.primary[1]}
                                        mb={1}
                                        p={3} borderRadius={4}
                                        backgroundColor={Colors.background2[1]}
                                        justifyContent="space-between">
                                        <Text style={fontStyles.title}>{item.name}</Text>
                                        {printerConnected?.address === item.address &&
                                            <Text style={fontStyles.primarySmall}>Đã kết nối</Text>
                                        }
                                    </Row>
                                </TouchableOpacity>
                            )}
                            {loading &&
                                <ActivityIndicator size={"large"} />
                            }
                            {bleOpend &&
                                <ButtonOutline
                                    onPress={onScan}
                                    style={{ marginTop: 20 }}
                                    label='Tìm máy in'
                                    template="PRIMARY"
                                    leftIcon={<Icon name='search' size={20} style={{ marginRight: 8, color: Colors.primary[1] }} />}
                                />
                            }
                        </Stack>
                    }
                    {printer.deviceType === "lan" &&
                        <Stack space={1}>
                            <Text style={fontStyles.txtNormal}>Địa chỉ IP máy in</Text>
                            <Text style={fontStyles.sub}>Bạn cần cung cấp địa chỉ IP để kết nối máy in</Text>
                            <Row borderRadius={4} p={3} borderWidth={1} borderColor={Colors.neutral[3]} justifyContent="center" alignItems={"center"}>
                                <Input
                                    maxLength={3}
                                    textAlign={"center"}
                                    width={60}
                                    variant={"unstyled"}
                                    placeholder="000"
                                    keyboardType='number-pad'
                                    ref={refLan1}
                                    onChangeText={(value) => {
                                        setIPLan1(value);
                                        if (value.length === 3) {
                                            refLan2?.current?.focus()
                                        }
                                    }}
                                />
                                <Text>.</Text>
                                <Input
                                    maxLength={3}
                                    textAlign={"center"}
                                    variant={"unstyled"}
                                    width={60}
                                    placeholder="000"
                                    keyboardType='number-pad'
                                    ref={refLan2}
                                    onChangeText={(value) => {
                                        setIPLan2(value);
                                        if (value.length === 3) {
                                            refLan3?.current?.focus()
                                        }
                                    }}
                                />
                                <Text>.</Text>
                                <Input
                                    maxLength={3}
                                    textAlign={"center"}
                                    variant={"unstyled"}
                                    width={60}
                                    placeholder="000"
                                    keyboardType='number-pad'
                                    ref={refLan3}
                                    onChangeText={(value) => {
                                        setIPLan3(value);
                                        if (value.length === 3) {
                                            refLan4?.current?.focus()
                                        }
                                    }}
                                />
                                <Text>.</Text>
                                <Input
                                    maxLength={3}
                                    textAlign={"center"}
                                    variant={"unstyled"}
                                    width={60}
                                    placeholder="000"
                                    keyboardType='number-pad'
                                    ref={refLan4}
                                    onChangeText={(value) => {
                                        setIPLan4(value);
                                    }}
                                />
                            </Row>
                        </Stack>
                    }
                </Stack>
            </KeyboardAwareScrollView>
            <Stack position={"absolute"} shadow={3} backgroundColor="#fff" left={0} right={0} bottom={0} p={3} paddingBottom={5}>
                <ButtonBase label='Hoàn thành' template='PRIMARY' onPress={onAddPrinter} />
            </Stack>
        </Stack>
    );
});

export default AddPrinterContainer;
