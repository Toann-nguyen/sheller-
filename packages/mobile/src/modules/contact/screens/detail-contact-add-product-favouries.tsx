import { BaseList, Default, Search2 } from "app-component";
import { useStores } from "app-store";
import { ListProductProvider } from "core-modules";
import { ContactAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import * as React from 'react';
import { Alert, DeviceEventEmitter, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { ItemProductAddFavouries } from "../../../components/item-list/item-product-add-favouries";
import styles from "./styles/detail-contact-add-product-favouries";
interface IProps {
  navigation: any;
  route: any;
}
export const DetailContactAddProductsFavouriesScreen = observer(({ navigation, route }: IProps) => {
  const { uiStore } = useStores();
  let contact = route.params.contact;
  const [keyword, setKeyword] = React.useState();
  let provider = React.useMemo(() => {
    let p = new ListProductProvider();
    p.setFilter({ ...p.filter })
    return p;
  }, [])

  const onSearch = debounce((value) => {
    setKeyword(value)
    provider.setFilter({ ...provider.filter, query: value })
    provider.refreshData();
  }, 500)

  const onNavigate = async (item) => {
    await onUpdateFavouries(item)
    navigation.goBack();
  }

  const onUpdateFavouries = async (item) => {
    uiStore.showLoading();
    const res = await ContactAPI.updateContact(contact.id, {
      ...contact,
      interested_products: [item.sku],
    })
    uiStore.hideLoading();
    if (!res.Status) {
      Alert.alert('Thông báo', res.Message)
    } else {
      DeviceEventEmitter.emit('refreshDetail')
    }
  }

  return (
    <View style={styles.container}>
      <Default title="Quan tâm sản phẩm" leftButton />
      <KeyboardAwareScrollView bounces={false} contentContainerStyle={{
        flex: 1,
        width: '100%',
        height: '100%',
      }}>
        <Search2 onChange={(value) => onSearch(value)} keywordSearch={keyword} showScan />
        {/* <SortProductContainer /> */}
        <BaseList dataProvider={provider}
          renderItem={({ item }) =>
            <ItemProductAddFavouries item={item}
              onNavigate={() => onNavigate(item)}
              navigation={navigation}
            />
          }
        />
      </KeyboardAwareScrollView>
    </View>
  );
})