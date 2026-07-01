
import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { BaseListSwiper, IconBase, Search } from "app-component";
import { dataDateRangeFilter, dataSortType, StatusFilterContact } from "core-assets";
import { AdvanceCustomersContext, AdvanceCustomersContextType } from "core-context";
import { ListCustomerProvider } from "core-modules";
import { customerRealm } from "core-realm";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { HStack, Menu, Pressable, Stack } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ItemCustomer } from "../../components/item-list/item-customer";
import { ModalSortCustomers } from "./modal-sort-customer";
const dataMore = [
    {
        id: 0,
        title: 'Gọi điện',
        icon: 'call-outline',
        screen: '',
    },
    {
        id: 1,
        title: 'Email',
        icon: 'mail-outline',
        screen: '',
    },
    {
        id: 2,
        title: 'Cập nhật',
        icon: 'describe-outline',
        screen: 'CustomersUpdateScreen',
    },
    {
        id: 3,
        title: 'Yêu cầu',
        icon: 'describe-outline',
        screen: '',
    },
    {
        id: 4,
        title: 'Thu hồi',
        icon: 'describe-outline',
        screen: '',
    }
]

interface IProps {
    type?: 'revoked_at' | "assign_date" | "all";
}
export const ListCustomerContainer = observer(({ type }: IProps) => {
    const { dateType, typeFilter, has_assigned } = React.useContext(AdvanceCustomersContext) as AdvanceCustomersContextType;
    const navigation = React.useContext(NavigationContext);
    const refSort = React.useRef<any>(null);
    let provider = React.useMemo(() => {
        let p = new ListCustomerProvider();
        p.filter = {
            date_filter_type: type,
            has_assigned: has_assigned,
            sort: '-' + type,
            start_date: moment().startOf('month').format('YYYY-MM-DD'),
            end_date: moment().endOf('month').format('YYYY-MM-DD'),
        }
        return p;
    }, [])

    React.useEffect(() => {
        let customerInstance = customerRealm.getInstance();
        provider.data.forEach(element => {
            customerInstance.InsertOrUpdate(element)
        });
    }, [provider.data])

    React.useMemo(() => {
        let eventRefresh = DeviceEventEmitter.addListener("refreshCustomers", () => {
            provider.refreshData();
        })
        return () => {
            eventRefresh.remove()
        }
    }, [])

    const onFilter = () => {
        navigation?.navigate('CustomersFilterScreen', { provider: provider })
    }

    const onNavigate = (item) => {
        navigation?.navigate('DetailCustomerScreen', { id: item.id })
    }

    const onSearch = debounce((value) => {
        provider.setFilter({ ...provider.filter, query: value })
        provider.refreshData();
    }, 500)

    React.useMemo(() => {
        if (dateType) {
            let dataTemp = dataDateRangeFilter.find(x => x.type === dateType);
            if (dataTemp) {
                provider.filter.start_date = moment(dataTemp.fromDate).format('YYYY-MM-DD');
                provider.filter.end_date = moment(dataTemp.toDate).format('YYYY-MM-DD');
            }
        }
        if (typeFilter) {
            provider.filter.date_filter_type = typeFilter;
        }
        if (has_assigned)
            provider.filter.has_assigned = has_assigned;
        provider.refreshData();
    }, [dateType, typeFilter, has_assigned])

    const renderItem = ({ item }) => {
        return <ItemCustomer
            item={item}
            onNavigate={() => onNavigate(item)}
            key={item.id}
            type={provider?.filter?.callback ? StatusFilterContact.callback : provider?.filter?.date_filter_type}
        />
    }

    const onMore = (rowMap, key) => {

    }

    const onDelete = (rowMap, key) => {

    }

    const renderHiddenItem = (data: { item }, rowMap) => <HStack flex={1} pl={2}>
        <Menu
            backgroundColor={'#393C41'}
            p={1}
            placement="bottom right"
            trigger={triggerProps => {
                return <Pressable width={68} px={0} ml="auto" backgroundColor={Colors.background2[2]} justifyContent="center" alignItems={"center"} {...triggerProps}
                    // onPress={() => onMore(data.item.item, rowMap)}
                    _pressed={{
                        opacity: 0.5
                    }}>
                    <Icon name="ellipsis-horizontal" color={Colors.semantic[1]} size={20} />
                </Pressable>
            }}>
            {dataMore.map((item, index) =>
                <Menu.Item px={0} py={3} minWidth={120} key={index} flexDirection={'row'}
                    borderBottomWidth={index === dataMore.length - 1 ? "0" : "1"}
                    borderColor="white"
                    justifyContent={"flex-start"}
                    onPress={() => navigation?.navigate(item.screen, { data: data.item })}
                >
                    <IconBase name={item.icon} size={16} color="#fff" />
                    <Text style={{ fontSize: 12, marginLeft: 4, color: '#fff' }}>{item.title}</Text>
                </Menu.Item>
            )}

        </Menu>
        <Pressable
            width={68}
            backgroundColor={Colors.semantic[1]}
            justifyContent="center"
            alignItems={"center"}
            onPress={() => onDelete(rowMap, data.item.key)}
            _pressed={{
                opacity: 0.5
            }}>
            <Icon name="trash" color={"#fff"} size={20} />
        </Pressable>
    </HStack>;
    return (
        <Stack flex={1} pt={1}>
            <Search showFilter activeFilter={provider.isFilter} onChange={(value) => onSearch(value)} onFilter={onFilter} />
            <TouchableOpacity onPress={() => { refSort.current.open() }}>
                <Stack py={2} flexDirection={'row'} alignItems="center" paddingX={3}>
                    <IconBase name={provider.filter.sort.substring(0, 1) === "+" ? "sort-up-outline" : "sort-down-outline"} size={16} color={Colors.primary[1]} />
                    <Text style={[fontStyles.primary, { marginLeft: 4 }]}>{dataSortType.find(x => x.type === provider.filter.sort.substring(0, 1))?.short_name}</Text>
                </Stack>
            </TouchableOpacity>
            <Stack flex={1}>
                <BaseListSwiper
                    rightOpenValue={-136}
                    renderHiddenItem={renderHiddenItem}
                    dataProvider={provider}
                    renderItem={renderItem}
                />
            </Stack>
            <ModalSortCustomers ref={refSort} provider={provider} />
        </Stack>
    );
})