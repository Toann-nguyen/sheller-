import { Colors } from "app-assets";
import { BaseList, Default, Search } from "app-component";
import { ListContactProvider } from "core-modules";
import { observer } from "mobx-react";
import React from "react";
import {
    Text, TouchableOpacity, View
} from "react-native";
import { uiService } from "../../services/UIService";
export class SelectCustomerlUC {
    constructor() {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <ListCustomer
                resolve={resolve}
            />);
        return response;
    }
}
interface IProps {
    resolve: (item: any) => void;
}
export const ListCustomer = observer(({ resolve }: IProps) => {
    let provider = React.useMemo(() => {
        let p = new ListContactProvider();
        return p;
    }, [])


    const onSearch = (value) => {
        provider.setFilter({ query: value })
        provider.refreshData();
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <Default leftButton onPressLeft={() => resolve(undefined)} title="Chọn khách hàng" />
            <Search onChange={(value) => onSearch(value)} />
            <BaseList dataProvider={provider}
                renderItem={({ item }) =>
                    <TouchableOpacity
                        onPress={() => resolve(item)}
                        style={{ paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderColor: Colors.border.Gray }}>
                        <Text>{item.firstname}</Text>
                        <Text>{item.email}</Text>
                        <Text>{item.phone_number}</Text>
                    </TouchableOpacity>
                }
            />
        </View>
    )


})