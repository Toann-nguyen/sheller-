import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT } from "app-common";
import { BaseList, DatePickerCustom, IconBase, PickerCustom } from "app-component";
import { static_filter_date_month } from "core-assets";
import { ListHistorySupportProvider } from "core-modules";
import { CARE_FOR_TYPE, CARE_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ItemCallHistory, ItemEmailHistory } from "../../components";
import { ItemBillProductHistory } from "../../components/item-list/item-bill-product-history";
import { ItemCareOfflineHistory } from "../../components/item-list/item-care-offline-history";
import { ItemSellProductHistory } from "../../components/item-list/item-sell-product-history";
import { ItemTestHistory } from "../../components/item-list/item-test-history";
const dataFilter = [
  {
    id: 0,
    type: 'all',
    name: 'Tất cả',
    icon: 'listcontact-outline'
  },
  {
    id: 1,
    type: `${CARE_TYPE.CALL}`,
    name: 'Gọi điện',
    icon: 'call-outline'
  },
  {
    id: 2,
    type: `${CARE_TYPE.SEND_EMAIL}`,
    name: 'Email',
    icon: 'mail-outline'
  },
  {
    id: 3,
    type: `${CARE_TYPE.CALL_ZALO},${CARE_TYPE.CALL_LINE},${CARE_TYPE.CALL_MESSENGER},${CARE_TYPE.CALL_OTHER_METHOD}`,
    name: 'Mạng XH',
    icon: 'icon-global'
  },
  {
    id: 4,
    type: `${CARE_TYPE.SELL_PRODUCT}`,
    name: 'Đơn hàng',
    icon: 'product-outline'
  },
  {
    id: 5,
    type: `${CARE_TYPE.BILL_CREATE},${CARE_TYPE.BILL_CONFIRMATION},${CARE_TYPE.BILL_PAID}`,
    name: 'Thanh toán',
    icon: 'card-outline'
  }
]
interface IProps {
  id?: any;
  care_for_type?: CARE_FOR_TYPE;
}
export const ListHistorySupportOfContact = observer(({ care_for_type, id }: IProps) => {
  const [date, setDate] = React.useState<moment.Moment>(moment())
  const [dateType, setDateType] = React.useState<any>();
  const pickerRef = React.useRef<any>();
  let provider = React.useMemo(() => {
    if (!id) return null;
    let p = new ListHistorySupportProvider();
    p.setFilter({ object_id: id, month: moment().month() + 1, year: moment().year(), care_for_type: care_for_type, created_at: 'DESC', idTypeFilter: 0 })
    return p;
  }, [id])

  const onSelectDate = (date) => {
    setDate(date);
    provider?.setFilter({ ...provider!.filter, object_id: id, month: date.month() + 1, year: date.year(), care_for_type: care_for_type, created_at: 'DESC' })
    provider?.refreshData();
  }

  const onFilterType = (item) => {
    provider!.filter = {
      ...provider!.filter,
      idTypeFilter: item.id,
      care_type_id: item.type === 'all' ? undefined : item.type
    }
    provider?.refreshData();
  }

  const renderItem = (item) => {
    switch (item.care_type_id) {
      case CARE_TYPE.CALL:
        return <ItemCallHistory item={item} />
      case CARE_TYPE.CALL_ZALO:
      case CARE_TYPE.CALL_LINE:
      case CARE_TYPE.CALL_MESSENGER:
      case CARE_TYPE.CALL_OTHER_METHOD:
        return <ItemCallHistory item={item} />
      case CARE_TYPE.SEND_EMAIL:
        return <ItemEmailHistory item={item} />
      case CARE_TYPE.SEND_SMS:
        return <ItemCallHistory item={item} />
      case CARE_TYPE.CHAT_ZALO_PAGE:
      case CARE_TYPE.CHAT_ZALO_PERSONAL:
        return <ItemCallHistory item={item} />
      case CARE_TYPE.CHAT_MESSENGER_PAGE:
      case CARE_TYPE.CHAT_MESSENGER_PERSONAL:
        return <ItemCallHistory item={item} />
      case CARE_TYPE.SELL_PRODUCT:
        return <ItemSellProductHistory item={item} />
      case CARE_TYPE.BILL_CREATE:
      case CARE_TYPE.BILL_CONFIRMATION:
      case CARE_TYPE.BILL_PAID:
        return <ItemBillProductHistory item={item} />
      case CARE_TYPE.TEST_CANCELED:
      case CARE_TYPE.TEST_BOOKED:
      case CARE_TYPE.TEST_HAS_RESULT:
        return <ItemTestHistory item={item} />
      case CARE_TYPE.CARE_OFFLINE:
        return <ItemCareOfflineHistory item={item} />
      default:
        return <View />
    }
  }

  return (
    <View style={{ maxHeight: DV_HEIGHT - 300 }}>
      <Row p={3}>
        <DatePickerCustom date={date} style={{ width: 100, backgroundColor: Colors.background2[2], borderWidth: 0, alignItems: 'center' }} mode="date" format="MM-YYYY" onChangeDate={onSelectDate} />
        <View style={{ backgroundColor: Colors.neutral[1], width: 1, marginHorizontal: 8, height: 30 }} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Row space={2}>
            {dataFilter.map((item, index) =>
              <TouchableOpacity key={index}
                onPress={() => onFilterType(item)}
                style={{
                  flexDirection: 'row', height: 30, backgroundColor: provider?.filter.idTypeFilter === item.id ? Colors.primary[2] : Colors.background2[2],
                  justifyContent: 'center', alignItems: 'center', paddingHorizontal: 12, borderRadius: 4
                }}>
                <IconBase name={item.icon} size={12} color={provider?.filter.idTypeFilter === item.id ? Colors.primary[1] : Colors.neutral[2]} />
                <Text style={[fontStyles.sub, { marginLeft: 4, color: provider?.filter.idTypeFilter === item.id ? Colors.primary[1] : Colors.neutral[2] }]}>{item.name}</Text>
              </TouchableOpacity>
            )}
          </Row>
        </ScrollView>
      </Row>
      {provider &&
        <BaseList
          dataProvider={provider}
          contentContainerStyle={{ paddingBottom: 200 }}
          renderItem={({ item }) =>
            renderItem(item)
          }
        />
      }
      {provider?.total === 0 &&
        <Stack justifyContent={"center"} alignItems="center">
          <Text style={fontStyles.sub}>Không có lịch sử nào phù hợp với điều kiện lọc</Text>
        </Stack>
      }
      <PickerCustom ref={pickerRef} data={static_filter_date_month}
        onSelect={(value) => {
          setDateType(static_filter_date_month.find(x => x.type === value)!)
        }}
        value={dateType?.type}
      />
    </View >
  );
})