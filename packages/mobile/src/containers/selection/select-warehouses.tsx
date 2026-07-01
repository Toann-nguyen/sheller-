import { Colors } from "app-assets";
import { Default } from "app-component";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { uiService } from "../../services/UIService";
export class SelectWarehousesUC {
    constructor() {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <ListWarehouses
                resolve={resolve}
            />);
        return response;
    }
}
interface IProps {
    resolve: (item: any) => void;
}
export const ListWarehouses = observer(({ resolve }: IProps) => {

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <Default leftButton onPressLeft={() => resolve(undefined)} title="Chọn kho" />
            <ScrollView showsVerticalScrollIndicator={false}>
                {cacheService.warehouses.map((item, index) =>
                    <TouchableOpacity
                        key={index}
                        onPress={() => resolve(item)}
                        style={{ paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderColor: Colors.border.Gray }}>
                        <Text>{item.name}</Text>
                    </TouchableOpacity>
                )}
            </ScrollView>
        </View>
    )


})