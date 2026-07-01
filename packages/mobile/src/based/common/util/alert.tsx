import { Box, Text, Toast } from 'native-base';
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
      return <Box bg="red.500" px="2" mx={3} py="1" rounded="sm" mb={5} color={"white"}>
        <Text color={"white"}>{message}</Text>
      </Box>;
    }
  });
}

function ShowSuccess(message) {
  Toast.show({
    placement: 'top',
    render: () => {
      return <Box bg="emerald.500" mx={3} px="2" py="1" rounded="sm" mb={5} color={"white"}>
        <Text color={"white"}>{message}</Text>
      </Box>;
    }
  });
}


export { alertInfo, ShowError, ShowSuccess };

