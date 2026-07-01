import { Colors } from "app-assets";
import { BaseList, Default, Search } from "app-component";
import { ListOrderProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import React from "react";
import {
  Text, TouchableOpacity, View
} from "react-native";
import { uiService } from "../../services/UIService";
export class SelectOrderUC {
    constructor(private id: string) {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <ListOrders
                resolve={resolve}
                id={this.id}
            />);
        return response;
    }
}
interface IProps {
    resolve: (item: any) => void;
    id: string;
}
export const ListOrders = observer(({ resolve, id }: IProps) => {
    let provider = React.useMemo(() => {
        let p = new ListOrderProvider();
        p.setFilter({ lead_ids: id, include: 'sales_order_items.product', status: 'NEW', is_payment_done: 0 })
        return p;
    }, [id])

    const onSearch = debounce((value) => {
        provider.setFilter({ ...provider.filter, query: value })
        provider.refreshData();
    }, 500)


    return (
        <View style={{ flex: 1, backgroundColor: 'white', zIndex: 9999, position: 'absolute', width: '100%', height: '100%' }}>
            <Default leftButton onPressLeft={() => resolve(undefined)} title="Chọn đơn hàng" />
            <Search onChange={(value) => onSearch(value)} />
            <BaseList dataProvider={provider}
                renderItem={({ item }) =>
                    <TouchableOpacity
                        onPress={() => resolve(item)}
                        style={{ paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderColor: Colors.border.Gray }}>
                        <Text>{item.code} ({item.created_at})</Text>
                        <Text>{item.buyer_name} - ({item.buyer_phone_number})</Text>
                        <Text>Tổng tiền: ({item.value_total})</Text>
                    </TouchableOpacity>
                }
            />
        </View>
    )


})