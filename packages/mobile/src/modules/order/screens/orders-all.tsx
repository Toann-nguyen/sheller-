import { Colors, fontStyles } from "app-assets";
import { BaseListGroup, IconBase, Search } from "app-component";
import { dataDateRangeFilter, hitSlop, StatusSortOrder, TYPE_DATE } from "core-assets";
import { ListOrdersAllProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import { ItemOrder } from "../../../components/item-list";
import { ModalAdvanceOrders } from "../../../containers/orders/modal-advance-orders";
import { ModalSortOrders } from "../../../containers/orders/modal-sort-orders";
import styles from "./styles/orders-all";
interface IProps {
    navigation: any;
    route: any;
}
export const OrdersAllScreen = observer(({ navigation, route }: IProps) => {
    const refAdvance = React.useRef<any>(null);
    const refSort = React.useRef<any>(null);

    let provider = React.useMemo(() => {
        let p = new ListOrdersAllProvider();
        p.filter = {
            title_date_filter: TYPE_DATE.IN_MONTH,
            sort: '-' + StatusSortOrder.created_at,
            start_date: moment().startOf('month').format('YYYY-MM-DD'),
            end_date: moment().endOf('month').format('YYYY-MM-DD'),
            sortType: '-',
            advanceSort: {
                type: StatusSortOrder.created_at,
                name: 'Ngày tạo'
            }
        }
        return p;
    }, [])

    const onSearch = debounce((value) => {
        provider.setFilter({ ...provider.filter, query: value })
        provider.refreshData();
    }, 500)

    let showDateType = dataDateRangeFilter.find(x => x.type === provider.filter.title_date_filter);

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
                    <Text style={styles.txtTitle}>Đơn hàng</Text>
                    <Text style={fontStyles.sub}>{showDateType ? showDateType.name : `Từ ${moment(provider.filter.start_date, 'DD-MM-YYYY').format('DD/MM/YYYY')} đến ${moment(provider.filter.end_date, 'DD-MM-YYYY').format('DD/MM/YYYY')}`}</Text>
                </View>
                <View style={{ width: 40, justifyContent: 'flex-end', alignItems: 'center' }}>
                    <TouchableOpacity onPress={() => navigation.navigate('BottomTabHome')}
                        hitSlop={hitSlop}>
                        <IconBase name="home-outline" size={20} color={Colors.primary[1]} />
                    </TouchableOpacity>
                </View>
            </Stack >
            <Search onChange={(value) => onSearch(value)} />
            <TouchableOpacity onPress={() => { refSort.current.open() }}>
                <Stack flexDirection={'row'} alignItems="center" paddingX={3} paddingBottom={1}>
                    <IconBase name={provider.filter.sortType === "+" ? "sort-up-outline" : "sort-down-outline"} size={16} color={Colors.primary[1]} />
                    <Text style={[fontStyles.primary, { marginLeft: 4 }]}>{provider.filter?.advanceSort?.name}</Text>
                </Stack>
            </TouchableOpacity>
            <BaseListGroup dataProvider={provider}
                titleNotData="Không có đơn hàng nào thoả mãn điều kiện hiển thị"
                renderItem={({ item }) =>
                    item.data.length > 0 ?
                        <View style={{ borderBottomColor: Colors.background2[2], }}>
                            <Stack paddingX={3} paddingY={2} backgroundColor={Colors.background2[1]}>
                                <Text style={fontStyles.txtNormal}>{item.title}</Text>
                            </Stack>
                            {item.data.map((obj, index) =>
                                <ItemOrder item={obj} navigation={navigation} key={index} />
                            )}
                        </View>
                        :
                        <></>
                }
            />

            <ModalAdvanceOrders ref={refAdvance} provider={provider} />
            <ModalSortOrders ref={refSort} provider={provider} />
        </View>
    );
})