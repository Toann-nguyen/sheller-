import { CommonActions } from '@react-navigation/native';
import { Colors, fontStyles, Images } from 'app-assets';
import { BaseInput2 } from 'app-component';
import { useStores } from 'app-store';
import { hitSlop } from "core-assets";
import { dataURLs } from 'core-config';
import { ResponseUseCase } from 'core-model';
import { LoginUseCase } from 'core-modules';
import { VietqrAPI } from 'core-server';
import { DeployEnviroment, useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { Row, Stack } from 'native-base';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Image, LayoutAnimation, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import CodePush from 'react-native-code-push';
import deviceInfo from 'react-native-device-info';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import * as Keychain from 'react-native-keychain';
import TouchID from 'react-native-touch-id';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from './styles/login';
interface IProps {
    navigation: any;
}
export const LoginScreen = observer(({ navigation }: IProps) => {
    const { uiStore } = useStores();
    const { sessionStore } = useCoreStores();

    const [companyCode, setCompanyCode] = useState<string | undefined>();
    const [username, setUsername] = useState<string | undefined>();
    const [password, setPassword] = useState<string | undefined>();
    const [companyInfo, setCompanyInfo] = useState<any>();
    const [errorUsername, setErrorUsername] = useState<string>();
    const [errorPassword, setErrorPassword] = useState<string>();
    const [errorCompany, setErrorCompany] = useState<string>();
    const [errorMessage, setError] = useState<string>();
    const [version, setVersion] = useState<string>("v" + deviceInfo.getVersion());
    const [isEnterCompany, setEnterCompany] = useState<boolean>(true);
    let numberClick = useRef(0)

    const getVersion = async () => {
        CodePush.getUpdateMetadata().then((data) => {
            if (data && data.label) {
                setVersion("v" + deviceInfo.getVersion() + "." + data.label)
            }
        })
    }

    useEffect(() => {
        getVersion();
    }, [])

    useMemo(() => {
        if (sessionStore.infoCompany) {
            setEnterCompany(false)
            setCompanyCode(sessionStore.infoCompany.id)
            setCompanyInfo(sessionStore.infoCompany);
        }
        if (sessionStore.username) {
            setUsername(sessionStore.username)
        }
    }, [sessionStore.infoCompany, sessionStore.username])

    const onLogin = async () => {
        LayoutAnimation.easeInEaseOut();
        setError(undefined)
        setErrorUsername(undefined)
        setErrorPassword(undefined)
        if (!username?.trim()) {
            setErrorUsername("Vui lòng nhập tên tài khoản")
            return;
        }
        if (!password?.trim()) {
            setErrorPassword("Vui lòng nhập mật khẩu")
            return;
        }
        await onServer(sessionStore.infoCompany.id, username, password)
    }

    const onServer = async (companyCode, username, password) => {
        try {

            uiStore.showLoading();
            let uc = new LoginUseCase(companyCode, username, password);
            let res: ResponseUseCase<any> = await uc.process();
            if (res.status) {
                await Keychain.setGenericPassword(username, password);
                navigation.dispatch(
                    CommonActions.reset({
                        index: 1,
                        routes: [
                            {
                                name: 'BottomTabHome',
                            }]
                    }))
            } else {
                setError(res?.message)
            }
            uiStore.hideLoading();
        } catch (error) {
            uiStore.hideLoading();
        }
    }

    // const onChangeDev = () => {
    //     if (numberClick.current < 5) {
    //         numberClick.current++;
    //         return;
    //     }
    //     if (sessionStore.deployEnviroment === DeployEnviroment.Staging)
    //         sessionStore.changeDeployEnvirmonent(DeployEnviroment.Production)
    //     else
    //         sessionStore.changeDeployEnvirmonent(DeployEnviroment.Staging)
    //     // getVersion()
    //     numberClick.current = 0;
    // }

    const onLoginFaceId = () => {
        if (!uiStore.isLoginFaceId) {
            Alert.alert('Thông báo', `Vui lòng bật tính năng đăng nhập với FaceId trong cài đặt để sử dụng`)
            return;
        }
        const optionalConfigObject = {
            title: 'Authentication Required', // Android
            imageColor: '#e00606', // Android
            imageErrorColor: '#ff0000', // Android
            sensorDescription: 'Touch sensor', // Android
            sensorErrorDescription: 'Failed', // Android
            cancelText: 'Cancel', // Android
            fallbackLabel: 'Show Passcode', // iOS (if empty, then label is hidden)
            unifiedErrors: false, // use unified error messages (default false)
            passcodeFallback: false, // iOS - allows the device to fall back to using the passcode, if faceid/touch is not available. this does not mean that if touchid/faceid fails the first few times it will revert to passcode, rather that if the former are not enrolled, then it will use the passcode.
        };
        TouchID.authenticate('Đăng nhập', optionalConfigObject)
            .then(async success => {
                if (success) {
                    try {
                        // Retrieve the credentials
                        const credentials = await Keychain.getGenericPassword();
                        if (credentials) {
                            onServer(sessionStore.infoCompany.id, credentials.username, credentials.password)
                        } else {
                            console.log('No credentials stored');
                        }
                    } catch (error) {
                        console.log("Keychain couldn't be accessed!", error);
                    }
                }
            })
            .catch(error => {
                Alert.alert('Authentication Failed');
            });
    }

    const onLoginFinger = () => {
        if (!uiStore.isLoginFaceId) {
            Alert.alert('Thông báo', `Vui lòng bật tính năng đăng nhập với vân tay trong cài đặt để sử dụng`)
            return;
        }
        const optionalConfigObject = {
            title: 'Authentication Required', // Android
            imageColor: '#e00606', // Android
            imageErrorColor: '#ff0000', // Android
            sensorDescription: 'Touch sensor', // Android
            sensorErrorDescription: 'Failed', // Android
            cancelText: 'Cancel', // Android
            fallbackLabel: 'Show Passcode', // iOS (if empty, then label is hidden)
            unifiedErrors: false, // use unified error messages (default false)
            passcodeFallback: false, // iOS - allows the device to fall back to using the passcode, if faceid/touch is not available. this does not mean that if touchid/faceid fails the first few times it will revert to passcode, rather that if the former are not enrolled, then it will use the passcode.
        };
        TouchID.authenticate('Đăng nhập', optionalConfigObject)
            .then(async success => {
                if (success) {
                    try {
                        // Retrieve the credentials
                        const credentials = await Keychain.getGenericPassword();
                        if (credentials) {
                            onServer(companyCode, credentials.username, credentials.password)
                        } else {
                            console.log('No credentials stored');
                        }
                    } catch (error) {
                        console.log("Keychain couldn't be accessed!", error);
                    }
                }
            })
            .catch(error => {
                Alert.alert('Authentication Failed');
            });
    }

    const onGetCompany = async () => {
        if (!companyCode || companyCode.length === 0) return;
        let checkComany = dataURLs.find(x => x.companyCode === companyCode.trim())
        if (!checkComany) {
            setErrorCompany("Mã công ty này không tồn tại trong hệ thống của chúng tôi")
            setCompanyInfo(undefined)
            return;
        }
        setErrorCompany(undefined)
        setCompanyInfo(undefined)
        uiStore.showLoading()
        let res = await VietqrAPI.getCompany(companyCode);
        uiStore.hideLoading()
        if (res.Code == 99) {
            setErrorCompany("Có lỗi xảy ra vui lòng thử lại sau")
            return;
        }
        if (res.Data) {
            setCompanyInfo(res.Data);
        } else {
            setErrorCompany("Mã công ty không tồn tại")
        }
    }

    const onNextStep = () => {
        LayoutAnimation.easeInEaseOut();
        sessionStore.infoCompany = companyInfo;
        setEnterCompany(false);
    }

    const onChangeCompany = () => {
        LayoutAnimation.easeInEaseOut();
        setEnterCompany(true);
        setUsername(undefined)
        setCompanyCode(sessionStore.companyCode)
        sessionStore.username = undefined;
        sessionStore.profile = undefined;
        Keychain.resetGenericPassword();
        uiStore.isLoginFaceId = false;
    }

    return (
        <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            contentContainerStyle={styles.containerScroll}
        >
            <StatusBar translucent barStyle="light-content" backgroundColor="transparent" />
            <Image source={Images.backgroundLogin} style={{ width: '100%', height: '100%', resizeMode: 'cover', position: 'absolute', }} />
            <Image source={Images.loginGrandient} style={{ width: '100%', height: 300, position: 'absolute' }} />
            <ScrollView bounces={false} style={styles.centerArea}>
                <TouchableOpacity activeOpacity={1}>
                    <Image source={Images.logoSloganLeft} style={{ resizeMode: 'contain', width: '50%', height: 58, marginLeft: 12, }} />
                </TouchableOpacity>


                <Stack style={{ height: 200, justifyContent: 'center', alignItems: 'center' }}>
                    {!isEnterCompany &&
                        <>
                            {sessionStore.infoCompany && !sessionStore.profile &&
                                <Stack justifyContent={"center"} alignItems="center" space={2}>
                                    <Stack backgroundColor={"#fff"} style={{ width: 72, height: 72, borderRadius: 72 / 2, justifyContent: 'center', alignItems: 'center' }}>
                                        <Image source={Images.iconCompany} style={{ width: 50, height: 50, }} />
                                    </Stack>
                                    <Row alignItems={"center"} space={2}>
                                        <Text style={fontStyles.txtWhite}>{sessionStore.infoCompany.name}</Text>
                                        <TouchableOpacity onPress={onChangeCompany} hitSlop={hitSlop}
                                            style={{ backgroundColor: "rgba(0, 0, 0, 0.4)", padding: 4, borderRadius: 4, }}
                                        >
                                            <Icon name='reload-outline' size={18} color="#fff" />
                                        </TouchableOpacity>
                                    </Row>
                                </Stack>
                            }
                            {sessionStore.infoCompany && sessionStore.profile &&
                                <Stack justifyContent={"center"} alignItems="center" space={2}>
                                    <Stack backgroundColor={"#fff"} style={{ width: 72, height: 72, borderRadius: 72 / 2, justifyContent: 'center', alignItems: 'center' }}>
                                        <Image source={sessionStore.profile.avatar ? { uri: sessionStore.profile.avatar } : Images.defaultAvatar} style={{ width: 72, height: 72, borderRadius: 72 / 2 }} />
                                        <Stack style={{ position: 'absolute', bottom: -5, right: -5, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.primary[1], width: 29, height: 29, borderRadius: 29 / 2, justifyContent: 'center', alignItems: 'center' }}>
                                            <Image source={Images.iconCompany} style={{ width: 20, height: 20 }} />
                                        </Stack>
                                    </Stack>
                                    <Row alignItems={"center"} space={2}>
                                        <Text style={fontStyles.txtWhite}>{sessionStore.profile.text}</Text>
                                        <TouchableOpacity onPress={onChangeCompany} hitSlop={hitSlop}
                                            style={{ backgroundColor: "rgba(0, 0, 0, 0.4)", padding: 4, borderRadius: 4, }}
                                        >
                                            <Icon name='reload-outline' size={18} color="#fff" />
                                        </TouchableOpacity>
                                    </Row>
                                </Stack>
                            }
                        </>
                    }
                </Stack>
                {isEnterCompany ?
                    <Stack>
                        <View style={styles.inputArea}>
                            <BaseInput2
                                inputStyle={{ color: '#fff' }}
                                placeholderTextColor="#fff"
                                clearButtonMode
                                viewInputStyle={styles.viewInput}
                                icon={Images.iconCompany}
                                containerStyle={styles.input}
                                value={companyCode}
                                onChangeText={(value) => setCompanyCode(value)}
                                returnKeyboardType="done"
                                onEndEditing={onGetCompany}
                                placeholder='Nhập mã công ty'
                                tintColor="#fff"
                            />

                            {companyInfo &&
                                <Stack mt={3}>
                                    <Text style={fontStyles.txtWhiteLarge}>{companyInfo.name}</Text>
                                    <Text style={fontStyles.txtWhite}>Địa chỉ: {companyInfo.address}</Text>
                                    <Text style={fontStyles.txtWhite}>MST: {companyInfo.id}</Text>
                                </Stack>
                            }
                        </View>
                        {errorCompany &&
                            <Row alignItems={"center"} space={2} style={{ margin: 12, backgroundColor: 'rgba(0, 0, 0, 0.4)', paddingHorizontal: 12, paddingVertical: 8 }}>
                                <Icon name='warning-outline' size={16} color={Colors.semantic[1]} />
                                <Text style={fontStyles.txtSubError}>
                                    {errorCompany}
                                </Text>
                            </Row>
                        }
                        {companyInfo &&
                            <TouchableOpacity
                                onPress={onNextStep}
                                style={{
                                    margin: 12,
                                    flex: 1,
                                    justifyContent: 'center', alignItems: 'center',
                                    backgroundColor: Colors.primary[1], height: 48,
                                    borderRadius: 4,
                                }}>
                                <Text style={fontStyles.txtWhiteLarge}>Tiếp tục</Text>
                            </TouchableOpacity>
                        }

                    </Stack>
                    :
                    <Stack>
                        <Stack space={3} style={styles.inputArea}>
                            {!sessionStore.profile &&
                                <BaseInput2
                                    viewInputStyle={styles.viewInput}
                                    icon={Images.iconUserLogin}
                                    containerStyle={styles.input}
                                    value={username}
                                    tintColor="#fff"
                                    onChangeText={(value) => setUsername(value)}
                                    type="email"
                                    placeholder='Nhập tài khoản'
                                    inputStyle={{ color: '#fff' }}
                                    placeholderTextColor="#fff"
                                    clearButtonMode
                                />
                            }
                            <BaseInput2
                                tintColor="#fff"
                                containerStyle={styles.input}
                                viewInputStyle={styles.viewInput}
                                inputStyle={{ color: '#fff' }}
                                icon={Images.iconLoginPassword}
                                secureText
                                placeholder='Nhập mật khẩu'
                                value={password}
                                onChangeText={(value) => setPassword(value)}
                                placeholderTextColor="#fff"
                            />


                        </Stack>
                        {errorUsername &&
                            <Row alignItems={"center"} space={2} style={{ margin: 12, backgroundColor: 'rgba(0, 0, 0, 0.4)', paddingHorizontal: 12, paddingVertical: 8 }}>
                                <Icon name='warning-outline' size={16} color={Colors.semantic[1]} />
                                <Text style={fontStyles.txtSubError}>
                                    {errorUsername}
                                </Text>
                            </Row>
                        }
                        {errorPassword &&
                            <Row alignItems={"center"} space={2} style={{ margin: 12, backgroundColor: 'rgba(0, 0, 0, 0.4)', paddingHorizontal: 12, paddingVertical: 8 }}>
                                <Icon name='warning-outline' size={16} color={Colors.semantic[1]} />
                                <Text style={fontStyles.txtSubError}>
                                    {errorPassword}
                                </Text>
                            </Row>
                        }
                        {errorMessage &&
                            <Row alignItems={"center"} space={2} style={{ margin: 12, backgroundColor: 'rgba(0, 0, 0, 0.4)', paddingHorizontal: 12, paddingVertical: 8 }}>
                                <Icon name='warning-outline' size={16} color={Colors.semantic[1]} />
                                <Text style={fontStyles.txtSubError}>
                                    {errorMessage}
                                </Text>
                            </Row>
                        }
                        <Row alignItems={"center"} space={3} marginTop={4} mx={3}>
                            <TouchableOpacity
                                onPress={onLogin}
                                style={{
                                    flex: 1,
                                    justifyContent: 'center', alignItems: 'center',
                                    backgroundColor: Colors.primary[1], height: 48,
                                    borderRadius: 4,
                                }}>
                                <Text style={fontStyles.txtWhiteLarge}>Đăng nhập</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={sessionStore.isSupportedFaceId ? onLoginFaceId : onLoginFinger}
                                style={{ width: 48, height: 48, borderWidth: 1, borderColor: Colors.primary[1], backgroundColor: Colors.background2[2], borderRadius: 4, justifyContent: 'center', alignItems: 'center' }}>
                                <Image source={sessionStore.isSupportedFaceId ? Images.iconFaceId : Images.iconFinger} style={{ width: 38, height: 38, tintColor: Colors.primary[1] }} />
                            </TouchableOpacity>
                        </Row>
                    </Stack>
                }
            </ScrollView>
            <View style={{ position: 'absolute', zIndex: 9999, bottom: 16, alignSelf: 'center' }}

            >
                <Text style={fontStyles.txtWhite}>{sessionStore.deployment === DeployEnviroment.Staging ?
                    DeployEnviroment.Staging + ' ' + version : version}
                </Text>
            </View>
        </KeyboardAwareScrollView >
    );
})
