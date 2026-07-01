import { Colors, fontStyles } from "app-assets";
import { tronLog } from "app-common";
import { BaseListGroup, IconBase, Search } from "app-component";
import { StatusFilterContact, StatusSortContact, TYPE_DATE, dataDateRangeFilter, hitSlop } from "core-assets";
import { ListContactProvider } from "core-modules";
import { contactRealm } from "core-realm";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ItemContact } from "../../../components";
import { ModalAdvanceContact } from "../../../containers/list-contact/modal-advance-contact";
import { ModalSortContact } from "../../../containers/list-contact/modal-sort-contact";
import styles from "./styles/list-contact";
interface IProps {
  navigation: any;
  route: any;
}
export const ListContactScreen = observer(({ navigation, route }: IProps) => {
  let filterParams = route.params?.filter;
  const refAdvance = React.useRef<any>(null);
  const refSort = React.useRef<any>(null);

  let provider = React.useMemo(() => {
    let p = new ListContactProvider();
    p.filter = {
      date_filter_type: StatusFilterContact.assign_date,
      title_date_filter: TYPE_DATE.MONTH,
      sort: '-' + StatusSortContact.created_at,
      start_date: moment().add(-30, 'day').format('YYYY-MM-DD'),
      end_date: moment().format('YYYY-MM-DD'),
      sortType: '-',
      advanceSort: {
        type: StatusSortContact.created_at,
        name: 'Ngày sản suất'
      }
    }
    return p;
  }, [])

  React.useMemo(() => {
    if (filterParams) {
      let resultDate = dataDateRangeFilter.find(x => x.type == filterParams.dateType);
      provider.setFilter({
        ...provider.filter,
        lead_level_id: [filterParams.levelId].join(','),
        start_date: resultDate?.fromDate.format('YYYY-MM-DD'),
        end_date: resultDate?.toDate.format('YYYY-MM-DD'),
        title_date_filter: filterParams.dateType,
      })
      provider.refreshData();
    }
  }, [filterParams])

  React.useEffect(() => {
    let contactInstance = contactRealm.getInstance();
    provider.data.forEach(element => {
      contactInstance.InsertOrUpdate(element)
    });
  }, [provider.data])

  const onFilter = () => {
    navigation.navigate('ListContactFilterScreen', { provider: provider })
  }

  const onNavigate = (item) => {
    navigation.navigate('DetailContactScreen', { id: item.id })
  }

  const onSearch = debounce((value) => {
    provider.setFilter({ ...provider.filter, query: value })
    provider.refreshData();
  }, 500)

  let title = "Ngày giao/được giao";
  if (provider?.filter?.callback) {
    title = "Hẹn gọi lại"
  }
  if (provider?.filter?.date_filter_type === StatusFilterContact.created_at) {
    title = "Ngày sản xuất"
  }
  if (provider?.filter?.date_filter_type === StatusFilterContact.imported_at) {
    title = "Ngày nhập vào"
  }
  if (provider?.filter?.date_filter_type === StatusFilterContact.assign_date) {
    title = "Ngày giao/được giao"
  }
  if (provider?.filter?.date_filter_type === StatusFilterContact.level_transition_date) {
    title = "Ngày chuyển đổi"
  }

  let showDateType = dataDateRangeFilter.find(x => x.type === provider.filter.title_date_filter);
  tronLog("provider", provider.data)
  return (
    <View style={styles.container}>
      <Stack style={styles.header}>
        <TouchableOpacity
          hitSlop={hitSlop}
          onPress={() => refAdvance.current.open()}
          style={{ width: 40 }}>
          <Icon name="settings-outline" size={20} color={Colors.primary[1]} />
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.txtTitle}>{`${title} (${provider?.total || 0})`}</Text>
          <Text style={fontStyles.sub}>{showDateType ? showDateType.name : `Từ ${moment(provider.filter.start_date, 'DD-MM-YYYY').format('DD/MM/YYYY')} đến ${moment(provider.filter.end_date, 'DD-MM-YYYY').format('DD/MM/YYYY')}`}</Text>
        </View>
        <View style={{ width: 40, justifyContent: 'flex-end', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.navigate('BottomTabHome')}
            hitSlop={hitSlop}>
            <IconBase name="home-outline" size={20} color={Colors.primary[1]} />
          </TouchableOpacity>
        </View>
      </Stack>
      <Search showFilter activeFilter={provider.isFilter} onChange={(value) => onSearch(value)} onFilter={onFilter} />
      <TouchableOpacity onPress={() => { refSort.current.open() }}>
        <Stack flexDirection={'row'} alignItems="center" paddingX={3} paddingBottom={1}>
          <IconBase name={provider.filter.sortType === "+" ? "sort-up-outline" : "sort-down-outline"} size={16} color={Colors.primary[1]} />
          <Text style={[fontStyles.primary, { marginLeft: 4 }]}>{provider.filter?.advanceSort?.name}</Text>
        </Stack>
      </TouchableOpacity>
      <BaseListGroup
        dataProvider={provider}
        titleNotData="Không có contact nào thoả mãn điều kiện hiển thị"
        renderItem={({ item }) =>
          item.data.length > 0 ?
            <View style={{ borderBottomColor: Colors.background2[2], }}>
              <Stack paddingX={3} paddingY={2} backgroundColor={Colors.background2[1]}>
                <Text style={fontStyles.txtNormal}>{item.title}</Text>
              </Stack>
              {item.data.map((obj, index) =>
                <ItemContact
                  item={obj}
                  onNavigate={() => onNavigate(obj)}
                  key={obj.id}
                  type={provider?.filter?.callback_at ? StatusFilterContact.callback_at : provider?.filter?.date_filter_type}
                />
              )}
            </View>
            :
            <></>
        }
      />
      <ModalAdvanceContact ref={refAdvance} provider={provider} />
      <ModalSortContact ref={refSort} provider={provider} />
    </View >
  );
})