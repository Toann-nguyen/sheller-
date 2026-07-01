import { Toast, Box } from 'native-base';
import { Alert } from 'react-native';

function alertInfo(
  title: string,
  content: string,
  canCancel: boolean,
  ok: () => void
) {
  const options: any = !canCancel
    ? [{ text: "Đóng", onPress: () => ok() }]
    : [
      {
        text: "Hủy bỏ",
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: "Đồng ý",
        onPress: () => ok(),
      },
    ];
  Alert.alert(title, content, options, { cancelable: false });
}

function ShowError(message) {
  Toast.show({
    placement: 'top',
    render: () => {
      return <Box bg="red.500" px="2" py="1" rounded="sm" mb={5}>
        {message}
      </Box>;
    }
  });
}

function ShowSuccess(message) {
  Toast.show({
    placement: 'top',
    render: () => {
      return <Box bg="emerald.500" px="2" py="1" rounded="sm" mb={5}>
        {message}
      </Box>;
    }
  });
}


export { alertInfo, ShowError, ShowSuccess };
