import { Colors, fontStyles } from "app-assets";
import { BaseList, IconBase, Search } from "app-component";
import { StatusSortBill } from "core-assets";
import { ListBillProvider } from "core-modules";
import { observer } from "mobx-react";
import { Stack, View } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity } from "react-native";
import { ItemBillPaymentOfContact } from "../../components";
import { ModalSortBill } from "../payment/modal-sort-bill";

interface IProps {
  lead_id: any;
  navigation: any;
  customer_id?: string;
}
export const ListBillsOfContact = observer(({ lead_id, customer_id, navigation }: IProps) => {
  const refSort = React.useRef<any>(null)
  let provider = React.useMemo(() => {
    let p = new ListBillProvider();
    p.setFilter({
      sort: '-' + StatusSortBill.payment_date,
      sortType: '-',
      advanceSort: {
        type: StatusSortBill.payment_date,
        name: 'Đến hạn'
      }
    })
    if (customer_id) {
      p.filter.customer_ids = customer_id;
    }
    if (lead_id) {
      p.filter.lead_ids = lead_id;
    }
    return p;
  }, [lead_id, customer_id])

  const onSearch = (value) => {
    provider.setFilter({
      ...provider.filter,
      query: value
    })
    provider.refreshData();
  }

  return (
    <View>
      <Search onChange={(value: any) => { onSearch(value) }} />
      <Stack flexDirection={'row'} justifyContent="space-between" alignItems={"center"} paddingX={3} paddingBottom={1}>
        <TouchableOpacity onPress={() => { refSort.current.open() }}>
          <Stack flexDirection={'row'} alignItems="center">
            <IconBase name={provider.filter.sortType === "+" ? "sort-up-outline" : "sort-down-outline"} size={16} color={Colors.primary[1]} />
            <Text style={[fontStyles.primary, { marginLeft: 4 }]}>{provider.filter?.advanceSort?.name}</Text>
          </Stack>
        </TouchableOpacity>
        <Text style={fontStyles.sub}>Có {provider.total} phiếu thu</Text>
      </Stack>
      <BaseList dataProvider={provider}
        contentContainerStyle={{ paddingBottom: 200 }}
        renderItem={({ item }) =>
          <ItemBillPaymentOfContact item={item} navigation={navigation} />
        }
      />
      <ModalSortBill provider={provider} ref={refSort} />
    </View>
  );
})