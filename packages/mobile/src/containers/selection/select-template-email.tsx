import { Colors } from "app-assets";
import { BaseList, Default } from "app-component";
import { ListTemplateEmailProvider } from "core-modules";
import { USE_FOR_ENTITY } from "core-server";
import { observer } from "mobx-react";
import React from "react";
import {
  Text, TouchableOpacity, View
} from "react-native";
import { uiService } from "../../services/UIService";
export class SelectTemplateEmailUC {
    constructor() {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <ListTemplateEmail
                resolve={resolve}
            />);
        return response;
    }
}
interface IProps {
    resolve: (item: any) => void;
}
export const ListTemplateEmail = observer(({ resolve }: IProps) => {
    let provider = React.useMemo(() => {
        let p = new ListTemplateEmailProvider();
        p.setFilter({ used_for_entity: USE_FOR_ENTITY.CONTACT })
        return p;
    }, [])

    return (
        <View style={{ flex: 1, backgroundColor: 'white', position: 'absolute', zIndex: 99999, top: 0, bottom: 0, right: 0, left: 0 }}>
            <Default leftButton onPressLeft={() => resolve(undefined)} title="Chọn mẫu email" />
            <BaseList dataProvider={provider}
                renderItem={({ item }) =>
                    <TouchableOpacity
                        onPress={() => resolve(item)}
                        style={{ paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderColor: Colors.border.Gray }}>
                        <Text>{item.name}</Text>
                    </TouchableOpacity>
                }
            />
        </View>
    )


})