import { BaseList, Default, Search } from "app-component";
import { ListProductProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import * as React from 'react';
import { Dimensions, StyleSheet, View } from "react-native";
import { ItemProduct } from "../../../components";
import { ShowBarcodeScan } from "../../../containers/common/barcode-scan";
const width = Dimensions.get('window').width;
interface IProps {
    // onClose: () => void;
    // dataSelect: any[];
    // onCallBack: (item: any) => void;
    navigation: any;
    route: any;
}
export const ProductSelectionScreen = observer(({ route, navigation }: IProps) => {
    let dataSelect = route.params.dataSelect;
    let provider = React.useMemo(() => {
        let p = new ListProductProvider();
        return p;
    }, [])

    const onSelect = (item) => {
        // onCallBack(item)
        route.params.callBack(item);
        // navigation.goBack()
    }

    const onSearch = debounce((value) => {
        provider.setFilter({ ...provider.filter, query: value })
        provider.refreshData();
    }, 500)

    const onScan = async () => {
        const scanUC = new ShowBarcodeScan();
        const res = await scanUC.process();
        if (res) {
            onSearch(res)
        }
    }

    const onClose = () => {
        navigation.goBack()
    }

    return (
        <View style={styles.container}>
            <Default title="Chọn sản phẩm" leftButton onPressLeft={onClose} />
            <Search onChange={(value) => onSearch(value)} showScan onScan={onScan} />
            <BaseList dataProvider={provider}
                renderItem={({ item }) =>
                    <ItemProduct item={item}
                        isSelect={dataSelect?.find(x => x.id === item.id)}
                        onSelect={onSelect} />
                }
            />
        </View>
    );
})

const styles = StyleSheet.create({
    container: {
        height: '100%',
        width: '100%',
        padding: 0,
        flex: 1,
        backgroundColor: '#fff',
        zIndex:99999
    },
})