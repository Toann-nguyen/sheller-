/**
 * @format
 */
import messaging from '@react-native-firebase/messaging';
import { Colors } from 'app-assets';
import { Input } from 'native-base';
import { AppRegistry, LogBox, Text, TextInput } from 'react-native';
import 'react-native-get-random-values';
import { name as appName } from './app.json';
import App from './src/App';
import { handleRemoteMessage } from './src/containers/call/call-container';
if (__DEV__) {
  const ignoreWarns = [
    "EventEmitter.removeListener",
    "[fuego-swr-keys-from-collection-path]",
    "Setting a timer for a long period of time",
    "ViewPropTypes will be removed from React Native",
    "AsyncStorage has been extracted from react-native",
    "exported from 'deprecated-react-native-prop-types'.",
    "Non-serializable values were found in the navigation state.",
    "VirtualizedLists should never be nested inside plain ScrollViews",
  ];

  const warn = console.warn;
  console.warn = (...arg) => {
    for (const warning of ignoreWarns) {
      if (arg[0].startsWith(warning)) {
        return;
      }
    }
    warn(...arg);
  };

  LogBox.ignoreLogs(ignoreWarns);
}

if (__DEV__) {
    import('./ReactotronConfig').then(() => console.log('Reactotron Configured'));
}

if (Text.defaultProps == null) Text.defaultProps = {};
Text.defaultProps.style = {
    fontFamily: 'SF Pro Display',
    color:Colors.neutral[1]
};
Text.defaultProps.allowFontScaling = false;
if (TextInput.defaultProps == null) TextInput.defaultProps = {};
TextInput.defaultProps.allowFontScaling = false;
TextInput.defaultProps.style = {
    fontFamily: 'SF Pro Display',
    color:Colors.neutral[1]
};

if (Input.defaultProps == null) Input.defaultProps = {};
Input.defaultProps.style = {
    fontFamily: 'SF Pro Display',
    color:Colors.neutral[1]
}

AppRegistry.registerComponent(appName, () => App);
messaging().onMessage(async remoteMessage => {
    handleRemoteMessage(remoteMessage)
});
messaging().setBackgroundMessageHandler(async remoteMessage => {
    handleRemoteMessage(remoteMessage)
});
