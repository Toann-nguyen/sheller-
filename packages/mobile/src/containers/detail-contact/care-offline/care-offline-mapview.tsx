
import { Colors, fontStyles } from "app-assets";
import { getStatusBarHeight, tronLog } from "app-common";
import { GOOGLE_API_KEY } from "core-config";
import { CareOfflineProvider, ListDistrictsProvider, ListProvincesProvider, ListWardsProvider } from "core-modules";
import { MapAPI } from "core-server";
import { observer } from "mobx-react";
import { Input, Row, ScrollView, Stack } from "native-base";
import * as React from 'react';
import { Alert, LayoutAnimation, Linking, PermissionsAndroid, Platform, StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from "react-native";
import Geolocation from 'react-native-geolocation-service';
import MapView, { Marker, UrlTile } from "react-native-maps";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";


interface IProps {
    data: CareOfflineProvider;
}
export const CareOfflineMapView = observer(({ data }: IProps) => {
    let [initPosition, setInitPosition] = React.useState<any>();
    let [isVisible, setVisible] = React.useState<boolean>(false);
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);
    const [dataPlace, setDataPlace] = React.useState<any>([]);
    const addressRef = React.useRef<any>();
    const dataRef = React.useRef<any>();
    const hasPermissionIOS = async () => {
        const openSetting = () => {
            Linking.openSettings().catch(() => {
                Alert.alert('Unable to open settings');
            });
        };
        const status = await Geolocation.requestAuthorization('whenInUse');

        if (status === 'granted') {
            return true;
        }

        if (status === 'denied') {
            Alert.alert('Location permission denied');
        }

        if (status === 'disabled') {
            Alert.alert(
                `Turn on Location Services to allow to determine your location.`,
                '',
                [
                    { text: 'Go to Settings', onPress: openSetting },
                    { text: "Don't Use Location", onPress: () => { } },
                ],
            );
        }

        return false;
    };
    const hasLocationPermission = async () => {
        if (Platform.OS === 'ios') {
            const hasPermission = await hasPermissionIOS();
            return hasPermission;
        }

        if (Platform.OS === 'android' && Platform.Version < 23) {
            return true;
        }

        const hasPermission = await PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );

        if (hasPermission) {
            return true;
        }

        const status = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );

        if (status === PermissionsAndroid.RESULTS.GRANTED) {
            return true;
        }

        if (status === PermissionsAndroid.RESULTS.DENIED) {
            ToastAndroid.show(
                'Location permission denied by user.',
                ToastAndroid.LONG,
            );
        } else if (status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
            ToastAndroid.show(
                'Location permission revoked by user.',
                ToastAndroid.LONG,
            );
        }

        return false;
    };


    React.useMemo(async () => {
        const hasPermission = await hasLocationPermission();

        if (!hasPermission) {
            return;
        }
        Geolocation.getCurrentPosition(
            (position) => {
                setInitPosition(position)
                data.coordinates = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                };
                getAddressFromLatLng(GOOGLE_API_KEY, position.coords.latitude, position.coords.longitude)
                console.log(position);
            },
            (error) => {
                // See error code charts below.
                console.log(error.code, error.message);
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
        // }
    }, [])

    const callBackAddress = async (province, district, ward) => {
        data.province = province;
        data.district = district;
        data.ward = ward;
    }

    React.useEffect(() => {
        if (data.address && data.province) {
            MapAPI.geocoding(`${data.address},${data.ward.name},${data.district.name},${data.province.name}`).then(res => {
                tronLog('res', res)
            })
        }
    }, [data.province, data.district, data.ward, data.address])

    const getAddressFromLatLng = (apiKey, lat, lng) => {
        const apiUrl = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`;

        fetch(apiUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(res => {
                if (res.status === 'OK') {
                    let resultsTemp = res.results[0].address_components;

                    if (resultsTemp && resultsTemp.length > 1) {
                        data.address = resultsTemp[0].long_name + " " + resultsTemp[1].long_name;
                        addressRef.current.value = data.address;
                    }
                } else {
                    tronLog('Không có kết quả.');
                }
            })
            .catch(error => {
                tronLog('Có lỗi xảy ra:', error);
            });
    }

    const onChangeAddress = (value) => {
        data.address = value;

    }

    React.useEffect(() => {
        dataRef.current = [];
        try {
            if (data.address) {
                const searchQuery = data.address;
                const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
                    searchQuery
                )}&format=json&countrycodes=vn&limit=5`;
                fetch(url).then(async (res) => {
                    let response = await res.json();
                    tronLog('response', response)
                    if (res.status === 200) {
                        dataRef.current = response;
                    }
                })
            }
        } catch (error) {
        }
    }, [data.address])

    return (<>
        <TouchableOpacity
            onPress={() => {
                setVisible(true);
            }}
            style={{ borderBottomWidth: 1, flex: 1, borderColor: Colors.neutral[3] }}>
            {data.province ?
                <Row>
                    <Text numberOfLines={1} style={{ color: Colors.neutral[1], fontSize: 12 }}>{data.ward.name}, {data.district.name}, {data.province.name}</Text>
                </Row>
                :
                <Text style={{ color: Colors.neutral[5] }}>Tỉnh/Thành phố, Quận/Huyện, Phường/Xã</Text>
            }

        </TouchableOpacity>
        <TouchableOpacity style={{ flex: 1, borderColor: Colors.neutral[3] }}>
            <Input placeholder="Địa chỉ cụ thể"
                variant={"underlined"}
                value={data.address}
                ref={addressRef}
                onChangeText={onChangeAddress}
            />
        </TouchableOpacity>
        {dataRef.current && dataRef.current.length > 0 &&
            <Stack space={1} py={2}>
                {dataRef.current.map((item, index) =>
                    <Stack key={index} py={1}>
                        <TouchableOpacity
                            onPress={() => {
                                dataRef.current = [];
                                data.address = item.display_name;
                                data.coordinates = {
                                    lat: item.lat,
                                    lng: item.lon
                                }
                                addressRef.current.value = item.display_name;
                            }}
                        >
                            <Text numberOfLines={1} style={{ color: Colors.neutral[2] }}>
                                {item.display_name}
                            </Text>
                        </TouchableOpacity>
                    </Stack>
                )}
            </Stack>
        }
        <View style={{ width: '100%', height: 100, marginTop: 12 }}>
            <MapView
                // provider={PROVIDER_GOOGLE} // remove if not using Google Maps
                style={{ ...StyleSheet.absoluteFillObject }}
                region={{
                    latitude: initPosition?.coords?.latitude,
                    longitude: initPosition?.coords?.longitude,
                    latitudeDelta: 0.015,
                    longitudeDelta: 0.0121,
                }}
                showsUserLocation
                showsMyLocationButton
            >
                <UrlTile
                    /**
                     * The url template of the tile server. The patterns {x} {y} {z} will be replaced at runtime
                     * For example, http://c.tile.openstreetmap.org/{z}/{x}/{y}.png
                     */
                    urlTemplate={"http://c.tile.openstreetmap.org/{z}/{x}/{y}.png"}
                    /**
                     * The maximum zoom level for this tile overlay. Corresponds to the maximumZ setting in
                     * MKTileOverlay. iOS only.
                     */
                    maximumZ={19}
                    /**
                     * flipY allows tiles with inverted y coordinates (origin at bottom left of map)
                     * to be used. Its default value is false.
                     */
                    flipY={false}
                />
                {data.coordinates &&
                    <Marker coordinate={{
                        latitude: data.coordinates?.lat || 0,
                        longitude: data.coordinates?.lng || 0,
                    }}
                        title={data.address}
                    >
                        <Icon name="location" size={40} color={Colors.semantic[1]} />
                    </Marker>
                }
            </MapView>
        </View>
        <ReactNativeModal isVisible={isVisible} style={{ margin: 0 }}>
            <SelectAddress onClose={() => setVisible(false)}
                callBack={callBackAddress}
                provinceProps={data.province}
                districtProps={data.district}
                wardProps={data.ward}
            />
        </ReactNativeModal>
    </>
    )
})

interface ISelectAddress {
    onClose: () => void;
    provinceProps?: any;
    districtProps?: any;
    wardProps?: any;
    callBack: (province, district, ward) => void
}

const SelectAddress = observer(({ onClose, provinceProps, districtProps, wardProps, callBack }: ISelectAddress) => {
    const [province, setProvince] = React.useState<any>();
    const [district, setDistrict] = React.useState<any>();
    const [ward, setWard] = React.useState<any>();
    const [active, setActive] = React.useState<"province" | "district" | "ward">("province");

    React.useEffect(() => {
        if (provinceProps) {
            setProvince(provinceProps);

        }
        if (districtProps) {
            setDistrict(districtProps);
        }
        if (wardProps) {
            setWard(wardProps);
            setActive('ward')
        }
    }, [provinceProps, districtProps, wardProps])

    let providerProvince = React.useMemo(() => {
        let p = new ListProvincesProvider();
        p.refreshData();
        return p;
    }, [])
    let providerDistrict = React.useMemo(() => {
        let p = new ListDistrictsProvider(province?.gso_id);
        p.refreshData();
        return p;
    }, [province])
    let providerWard = React.useMemo(() => {
        let p = new ListWardsProvider(district?.gso_id);
        p.refreshData();
        return p;
    }, [district])

    const onSelectProvince = (item) => {
        LayoutAnimation.easeInEaseOut();
        setProvince(item)
        setDistrict(undefined)
        setWard(undefined)
        setActive('district');
    }
    const onSelectDistrict = (item) => {
        LayoutAnimation.easeInEaseOut();
        setDistrict(item)
        setWard(undefined)
        setActive('ward');
    }
    const onSelectWard = (item) => {
        LayoutAnimation.easeInEaseOut();
        setWard(item);
        callBack(province, district, item);
        onClose();
    }

    return <View
        style={{
            flex: 1, backgroundColor: 'white',
            paddingTop: getStatusBarHeight() + 10
        }}
    >
        <View style={{ height: 40, borderBottomWidth: 1, borderColor: Colors.border.Gray, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', }}>
            <TouchableOpacity onPress={() => onClose()}
                style={{ width: 40, height: 40, justifyContent: "center", alignItems: 'center' }}>
                <Icon name="chevron-back-outline" size={22} />
            </TouchableOpacity>
            <Text style={fontStyles.titleLarge}>Chọn địa chỉ</Text>
            <View style={{ width: 40, height: 40, justifyContent: "center", alignItems: 'center' }} />
        </View>
        <Stack>
            <Stack p={3} borderBottomWidth={1} borderColor={Colors.border.Gray}>
                {province ?
                    <TouchableOpacity
                        onPress={() => setActive('province')}
                        style={[{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 4 },
                        active === "province" && { borderWidth: 1, borderColor: Colors.text.Orange, }
                        ]}>
                        <Icon name="radio-button-on" size={16} style={{ marginRight: 8 }}
                            color={active === "province" ? Colors.text.Orange : Colors.neutral[5]} />
                        <Text style={active === "province" && { color: Colors.text.Orange }}>{province.name}</Text>
                    </TouchableOpacity>
                    :
                    <TouchableOpacity
                        onPress={() => setActive('province')}
                        style={[{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 4 },
                        active === "province" && { borderWidth: 1, borderColor: Colors.text.Orange, }
                        ]}>
                        <Icon name="radio-button-on" size={16} style={{ marginRight: 8 }}
                            color={active === "province" ? Colors.text.Orange : Colors.neutral[5]} />
                        <Text style={active === "province" && { color: Colors.text.Orange }}>Chọn tỉnh/thành phố</Text>
                    </TouchableOpacity>
                }
                {province &&
                    <>
                        {district ?
                            <TouchableOpacity
                                onPress={() => {
                                    LayoutAnimation.easeInEaseOut()
                                    setActive('district')
                                }}
                                style={[{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 4 },
                                active === "district" && { borderWidth: 1, borderColor: Colors.text.Orange, }
                                ]}>
                                <Icon name="radio-button-on" size={16} style={{ marginRight: 8 }}
                                    color={active === "district" ? Colors.text.Orange : Colors.neutral[5]} />
                                <Text style={active === "district" && { color: Colors.text.Orange }}>{district.name}</Text>
                            </TouchableOpacity>
                            :
                            <TouchableOpacity
                                onPress={() => {
                                    LayoutAnimation.easeInEaseOut()
                                    setActive('district')
                                }}
                                style={[{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 4 },
                                active === "district" && { borderWidth: 1, borderColor: Colors.text.Orange, }
                                ]}>
                                <Icon name="radio-button-on" size={16} style={{ marginRight: 8 }}
                                    color={active === "district" ? Colors.text.Orange : Colors.neutral[5]} />
                                <Text style={active === "district" && { color: Colors.text.Orange }}>Chọn quận/huyện</Text>
                            </TouchableOpacity>
                        }
                    </>
                }
                {district &&
                    <>
                        {ward ?
                            <TouchableOpacity
                                onPress={() => {
                                    LayoutAnimation.easeInEaseOut()
                                    setActive('ward')
                                }}
                                style={[{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 4 },
                                active === "ward" && { borderWidth: 1, borderColor: Colors.text.Orange, }
                                ]}>
                                <Icon name="radio-button-on" size={16} style={{ marginRight: 8 }}
                                    color={active === "ward" ? Colors.text.Orange : Colors.neutral[5]} />
                                <Text style={active === "ward" && { color: Colors.text.Orange }}>{ward.name}</Text>
                            </TouchableOpacity>
                            :
                            <TouchableOpacity
                                onPress={() => {
                                    LayoutAnimation.easeInEaseOut()
                                    setActive('ward')
                                }}
                                style={[{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 4 },
                                active === "ward" && { borderWidth: 1, borderColor: Colors.text.Orange, }
                                ]}>
                                <Icon name="radio-button-on" size={16} style={{ marginRight: 8 }}
                                    color={active === "ward" ? Colors.text.Orange : Colors.neutral[5]} />
                                <Text style={active === "ward" && { color: Colors.text.Orange }}>Chọn xã/phường</Text>
                            </TouchableOpacity>
                        }
                    </>
                }
            </Stack>
            <ScrollView showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 200 }}
            >
                {active === "province" && <>
                    {providerProvince.data.map((item, index) =>
                        <TouchableOpacity
                            key={index}
                            onPress={() => {
                                onSelectProvince(item)
                            }}
                            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderColor: Colors.border.Gray }}>
                            <Text style={{ color: item.id !== province?.id ? Colors.neutral[1] : Colors.text.Orange }}>{item.name}</Text>
                            {item.id === province?.id &&
                                <Icon name="checkmark-outline" size={20} color={Colors.text.Orange} />
                            }
                        </TouchableOpacity>
                    )}
                </>}
                {active === "district" && <>
                    {providerDistrict.data.map((item, index) =>
                        <TouchableOpacity
                            key={index}
                            onPress={() => {
                                onSelectDistrict(item)
                            }}
                            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderColor: Colors.border.Gray }}>
                            <Text style={{ color: item.id !== district?.id ? Colors.neutral[1] : Colors.text.Orange }}>{item.name}</Text>
                            {item.id === district?.id &&
                                <Icon name="checkmark-outline" size={20} color={Colors.text.Orange} />
                            }
                        </TouchableOpacity>
                    )}
                </>
                }
                {active === "ward" && <>
                    {providerWard.data.map((item, index) =>
                        <TouchableOpacity
                            key={index}
                            onPress={() => {
                                onSelectWard(item)
                            }}
                            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderColor: Colors.border.Gray }}>
                            <Text style={{ color: item.id !== ward?.id ? Colors.neutral[1] : Colors.text.Orange }}>{item.name}</Text>
                            {item.id === ward?.id &&
                                <Icon name="checkmark-outline" size={20} color={Colors.text.Orange} />
                            }
                        </TouchableOpacity>
                    )}
                </>
                }
            </ScrollView>
        </Stack>
    </View>
})