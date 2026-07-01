import { Colors, fontStyles } from "app-assets";
import { BaseList, Search2 } from "app-component";
import { ListOrderProvider } from "core-modules";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Dimensions, Text, View } from "react-native";
import { ItemOrder } from "../../components";
const width = Dimensions.get('window').width;

interface IProps {
  lead_id?: any;
  navigation: any;
  payType?: string;
  customerId?: string;
}
export const ListOrderOfContact = observer(({ customerId, lead_id, navigation, payType }: IProps) => {
  const [keyword, setKeyword] = React.useState();
  let provider = React.useMemo(() => {
    let p = new ListOrderProvider();
    let filter: any = {};
    if (payType !== 'all')
      filter.pay_type = payType
    if (customerId) {
      p.setFilter({ customer_ids: customerId, ...filter })
    } else {
      p.setFilter({ lead_ids: lead_id, ...filter })
    }
    return p;
  }, [lead_id, customerId])


  const onRemove = (id) => {
    provider.deleteInternal(id);
    // provider.refreshData();
  }

  const onSearch = () => {
    provider.setFilter({ ...provider.filter, query: keyword })
    provider.refreshData();
  }

  return (
    <View>
      <Search2 keywordSearch={keyword} onChange={setKeyword} onSearch={onSearch} />
      <Stack p={3} borderBottomWidth={1} borderBottomColor={Colors.neutral[3]}>
        <Text style={fontStyles.txtNeutral2}>Có {provider.total} đơn hàng</Text>
      </Stack>
      <BaseList
        contentContainerStyle={{ paddingBottom: 200 }}
        dataProvider={provider}
        renderItem={({ item }) =>
          <ItemOrder item={item} navigation={navigation} />
        }
      />
    </View>
  );
})