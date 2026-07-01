import { Colors, fontStyles } from "app-assets";
import { BaseList, IconBase, Search } from "app-component";
import { BillPaymentStatus, dataDateRangeFilter, StatusSortBill, TYPE_DATE } from "core-assets";
import { ListBillProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ItemBillPaymentOfAccountant } from "../../components/item-list/item-bill-payment-of-accountant";
import { ModalAdvanceBills } from "./modal-advance-bills";
import { ModalSortBill } from "./modal-sort-bill";
import styles from "./styles/list-bill";
interface IProps {
    navigation: any;
    type: BillPaymentStatus;
}
export const ListBillAccountantContainer = observer(({ navigation, type }: IProps) => {
    const refAdvance = React.useRef<any>(null);
    const refSort = React.useRef<any>(null);


    let provider = React.useMemo(() => {

        let start_date: any = undefined;
        let end_date: any = undefined;
        let overdue: any = undefined;
        let confirmation_status: any = undefined;
        let typeParam: any = type;
        if (type === BillPaymentStatus.ALL) {
            start_date = moment().startOf('month').format('DD-MM-YYYY')
            end_date = moment().endOf('month').format('DD-MM-YYYY')
        }
        if (type === BillPaymentStatus.ABOUT_TO_EXPIRE) {
            confirmation_status = 1;
            start_date = moment().startOf('month').format('DD-MM-YYYY')
            end_date = moment().endOf('month').format('DD-MM-YYYY')
        }
        if (type === BillPaymentStatus.DONE) {
            confirmation_status = 2;
            start_date = moment().startOf('month').format('DD-MM-YYYY')
            end_date = moment().endOf('month').format('DD-MM-YYYY')
        }
        let p = new ListBillProvider();
        p.filter = {
            title_date_filter: TYPE_DATE.IN_MONTH,
            sort: '-' + StatusSortBill.payment_date,
            sortType: '-',
            advanceSort: {
                type: StatusSortBill.payment_date,
                name: 'Đến hạn'
            },
            overdue,
            start_date,
            end_date,
            confirmation_status,
        }
        return p;
    }, [type])

    const onSearch = debounce((value) => {
        provider.setFilter({ ...provider.filter, query: value })
        provider.refreshData();
    }, 500)

    React.useEffect(() => {
        let eventRefresh = DeviceEventEmitter.addListener("refreshDetailBill", () => {
            provider.refreshData()
        })
        return () => {
            eventRefresh.remove()
        }
    }, [])

    let showDateType = dataDateRangeFilter.find(x => x.type === provider.filter.title_date_filter);

    return (
        <View style={styles.container}>
            <Search onChange={(value) => onSearch(value)} />
            <Stack flexDirection={'row'} justifyContent="space-between" paddingX={3}>
                <TouchableOpacity onPress={() => { refSort.current.open() }}>
                    <Stack flexDirection={'row'} alignItems="center" paddingBottom={1}>
                        <IconBase name={provider.filter.sortType === "+" ? "sort-up-outline" : "sort-down-outline"} size={16} color={Colors.primary[1]} />
                        <Text style={[fontStyles.primary, { marginLeft: 4 }]}>{provider.filter?.advanceSort?.name}</Text>
                    </Stack>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { refAdvance.current.open() }}
                    style={{ flexDirection: 'row', alignItems: 'center' }}
                >
                    <IconBase name="detail-3" size={16} color={Colors.neutral[2]} />
                    <Text style={[fontStyles.sub, { marginHorizontal: 4 }]}>{showDateType ? showDateType.name : `Từ ${moment(provider.filter.start_date, 'DD-MM-YYYY').format('DD/MM')} đến ${moment(provider.filter.end_date, 'DD-MM-YYYY').format('DD/MM')}`}</Text>
                    <Icon name="ios-chevron-down-outline" size={12} color={Colors.neutral[2]} />
                </TouchableOpacity>
            </Stack>

            <BaseList
                dataProvider={provider}
                titleNotData="Không có phiếu thu nào thoả mãn điều kiện hiển thị"
                renderItem={({ item }) =>
                    <ItemBillPaymentOfAccountant item={item} navigation={navigation} />
                }
            />
            <ModalAdvanceBills ref={refAdvance} provider={provider} />
            <ModalSortBill ref={refSort} provider={provider} />
        </View>
    );
})