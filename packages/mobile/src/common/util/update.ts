import { useCoreStores } from 'core-store';
import CodePush from 'react-native-code-push';
import { alertInfo } from './alert';
import { consoleLog } from './log';

let upToDate = true;

let codepushError = false;

const checkForUpdate = async (numberTry: number = 3) => {
  const { sessionStore } = useCoreStores()
  consoleLog('checking update');
  const { deploymentKey } = sessionStore;
  consoleLog('deloyment key ', deploymentKey);
  const syncOption = {
    // updateDialog: true,
    installMode: CodePush.InstallMode.IMMEDIATE,
    deploymentKey,
  };
  // Check update new version
  await CodePush.sync(
    syncOption,
    codePushStatusDidChange,
    codePushDownloadDidProgress
  );
  if (upToDate === true) {
    onUpToDate();
  }
  if (codepushError) {
    if (numberTry === 0) {
      codepushError = false;
      setTimeout(() => {
        alertInfo('', "Thông báo", true, () =>
          checkForUpdate(3)
        );
      }, 500);
    } else {
      await checkForUpdate(numberTry - 1);
    }
  }
};

const codePushStatusDidChange = (status: any) => {
  ;
  consoleLog('codePushStatusDidChange status', status);
  switch (status) {
    case CodePush.SyncStatus.CHECKING_FOR_UPDATE:
      break;
    case CodePush.SyncStatus.UP_TO_DATE:
      codepushError = false;
      break;
    case CodePush.SyncStatus.UPDATE_INSTALLED:
      codepushError = false;
      upToDate = true;
      break;
    case CodePush.SyncStatus.UNKNOWN_ERROR:
      codepushError = true;
      consoleLog('UNKNOWN_ERROR');
      break;
    default:
      break;
  }
};

const codePushDownloadDidProgress = (progress: any) => {
  consoleLog(
    `codePush download: ${progress.receivedBytes} of ${progress.totalBytes} received.`
  );
};

const onUpToDate = () => {
  CodePush.allowRestart();
  CodePush.restartApp(true);
};
// eslint-disable-next-line import/prefer-default-export
export { checkForUpdate };
