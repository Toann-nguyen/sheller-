// In App.js in a new project
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { alertInfo, checkTimeout, requestUserPermission, tronLog } from 'app-common';
import { RealmDatabase } from 'core-realm';
import { initCoreStores, initLocalStorage, useCoreStores } from 'core-store';
import { Provider } from 'mobx-react';
import { NativeBaseProvider } from 'native-base';
import React, { useEffect, useRef, useState } from 'react';
import { AppState, LogBox, PermissionsAndroid, Platform, StatusBar } from 'react-native';
import RNCallKeep from 'react-native-callkeep';
import CodePush from 'react-native-code-push';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SplashScreen from 'react-native-splash-screen';
import {
  registerGlobals
} from 'react-native-webrtc';
import { ModalLoading } from './components/base/modal-loading';
import { ModalOverlayContainer } from './components/base/modal-overlay';
import { CallContainer } from './containers/call/call-container';
import { ModalCustomerCallDetail } from './containers/customer/modal-customer-call-container';
import { ModalCareOfflineContainer } from './containers/detail-contact/modal-care-offline-container';
import { ModalPeopleCallDetail } from './containers/detail-contact/modal-people-call-container';
import { LoadingProvider } from './context';
import { initStores } from './mobx-store/stores/useStores';
import { AppNavigation } from './navigation';
import { navigationRef } from './navigation/root-navigation';
import { callService } from './services/CallService';

LogBox.ignoreAllLogs()
const options = {
  ios: {
    appName: 'My app name',
  },
  android: {
    alertTitle: 'Permissions required',
    alertDescription: 'This application needs to access your phone accounts',
    cancelButton: 'Cancel',
    okButton: 'ok',
    imageName: 'phone_account_icon',
    additionalPermissions: [PermissionsAndroid.PERMISSIONS.NOTIFICATIONS],
    // // Required to get audio in background when using Android 11
    foregroundService: {
      channelId: 'ows.com.vn',
      channelName: 'Foreground service for my app',
      notificationTitle: 'My app is running on background',
      notificationIcon: 'Path to the resource icon of the notification',
    },
  }
};
registerGlobals();
const codePushOptions = { checkFrequency: CodePush.CheckFrequency.MANUAL };
initLocalStorage(AsyncStorage, Platform.OS)
const App = () => {
  const callRef = useRef<any>(null);
  const [ready, setReady] = useState(false);
  const upToDate = useRef<any>()
  const isMandatory = useRef(false)
  const [codepushError, setcodepushError] = React.useState<boolean>();
  const appState = useRef(AppState.currentState);
  const [appStateVisible, setAppStateVisible] = useState(appState.current);
  React.useMemo(async () => {
    let databaseInstance = RealmDatabase.getInstance();
    databaseInstance.config();
    if (Platform.OS === 'ios')
      RNCallKeep.setup(options)
    await initStores();
    await initCoreStores();
    const { sessionStore } = useCoreStores();
    await checkTimeout()
    setReady(true)
    SplashScreen.hide();
    await checkForUpdate()
    sessionStore.setListener(checkForUpdate)
    await requestUserPermission();
  }, [])


  const checkForUpdate = async () => {
    const { sessionStore } = useCoreStores();
    const deploymentKey = sessionStore.deploymentKey;
    tronLog('deploymentKey', sessionStore.deployEnviroment)
    const updateData = await CodePush.checkForUpdate(deploymentKey);
    tronLog('updateData', updateData)
    if (!updateData) {
      return
    } else {
      isMandatory.current = updateData.isMandatory;
      upToDate.current = false;
      await handleCodepushUpdate();
    }
  }

  const handleCodepushUpdate = async (numberTry: number = 3) => {
    const { sessionStore } = useCoreStores();
    const deploymentKey = sessionStore.deploymentKey;
    let needRestart = 0;
    const syncOption = {
      // updateDialog: true,
      installMode: CodePush.InstallMode.ON_NEXT_RESTART,
      mandatoryInstallMode: CodePush.InstallMode.ON_NEXT_RESTART,
      deploymentKey,
    }
    // Check update new version
    await CodePush.sync(syncOption, codePushStatusDidChange, codePushDownloadDidProgress)
    if (upToDate.current === true) {
      onUpToDate();
    }

    if (codepushError) {
      if (numberTry === 0) {
        setcodepushError(false)
      } else {
        await handleCodepushUpdate(numberTry - 1);
      }
    }
  }


  const codePushStatusDidChange = (status) => {
    tronLog('status', status)
    switch (status) {
      case CodePush.SyncStatus.CHECKING_FOR_UPDATE:
        tronLog('CHECKING_FOR_UPDATE')
        break;
      case CodePush.SyncStatus.UP_TO_DATE:
        tronLog('UP_TO_DATE')
        setcodepushError(false)
        break;
      case CodePush.SyncStatus.UPDATE_INSTALLED:
        tronLog('UPDATE_INSTALLED')
        setcodepushError(false)
        upToDate.current = true;
        break;
      case CodePush.SyncStatus.UNKNOWN_ERROR:
        tronLog('UNKNOWN_ERROR')
        setcodepushError(true)
        break;
      default:
        break;
    }
  }

  function codePushDownloadDidProgress(progress) {

  }

  const onUpToDate = () => {
    if (!isMandatory.current) {
      alertInfo("", "Có bản cập nhật mới. Cập nhật ngay!", true, restartApp);
    } else {
      alertInfo("", "Có bản cập nhật mới, cập nhật ngay?", false, restartApp);
    }
  }

  const restartApp = () => {
    CodePush.allowRestart();
    CodePush.restartApp(true);
  }


  useEffect(() => {
    if (callRef.current) {
      callService.setRef(callRef.current)
    }
  }, [callRef.current])

  useEffect(() => {

    const subscription = AppState.addEventListener("change", async nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === "active"
      ) {

        await checkTimeout()
      } else {
      }
      appState.current = nextAppState;
      setAppStateVisible(appState.current);
    });

    return () => {
      subscription.remove();
    };
  }, [])

  return (
    <Provider>
      <GestureHandlerRootView style={{ flex: 1 }}>

        <StatusBar translucent barStyle="dark-content" backgroundColor="transparent" />
        <LoadingProvider>
          <NativeBaseProvider>
            <NavigationContainer ref={navigationRef}>
              {ready &&
                <AppNavigation />
              }
              <ModalOverlayContainer />
              <ModalLoading />
              {ready &&
                <CallContainer ref={callRef} />
              }
              {ready &&
                <ModalCustomerCallDetail />
              }
              {ready &&
                <ModalPeopleCallDetail />
              }
              {ready &&
                <ModalCareOfflineContainer />
              }
            </NavigationContainer>
          </NativeBaseProvider>
        </LoadingProvider>
      </GestureHandlerRootView>
    </Provider >

  );
}

export default CodePush(codePushOptions)(App);
