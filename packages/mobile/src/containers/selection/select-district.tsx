import { Colors } from "app-assets";
import { SearchList } from "app-common";
import { Default, Search } from "app-component";
import { ListDistrictsProvider } from "core-modules";
import { observer } from "mobx-react";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { uiService } from "../../services/UIService";
export class SelectDistrictUC {
    constructor(private provinceId: string) {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <ListDistrict
                resolve={resolve}
                provinceId={this.provinceId}
            />);
        return response;
    }
}
interface IProps {
    resolve: (item: any) => void;
    provinceId: string;
}
export const ListDistrict = observer(({ resolve, provinceId }: IProps) => {
    let [keyword, setKeyword] = useState("");
    let provider = React.useMemo(() => {
        let p = new ListDistrictsProvider(provinceId);
        p.refreshData();
        return p;
    }, [])

    // useEffect(() => {
    //     provider.refreshData();
    // }, [provider])
    const onSearch = (value) => {
        setKeyword(value)
    }

    let data = keyword.length > 0 ? SearchList(keyword, provider.data, 'name') : provider.data;
    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <Default leftButton onPressLeft={() => resolve(undefined)} title="Chọn quận/huyện" />
            <Search onChange={(value) => onSearch(value)} />
            <ScrollView showsVerticalScrollIndicator={false}>
                {data && data.map((item, index) =>
                    <TouchableOpacity
                        key={index}
                        onPress={() => resolve(item)}
                        style={{ paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderColor: Colors.border.Gray }}>
                        <Text>{item.name}</Text>
                    </TouchableOpacity>
                )
                }
            </ScrollView>
        </View>
    )


})