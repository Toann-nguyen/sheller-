import { BaseList, Default, Search } from "app-component";
import { ListProductProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import * as React from 'react';
import { Dimensions, StyleSheet, View } from "react-native";
import { ItemProduct } from "../../components";
import { BarcodeScan } from "../common/barcode-scan";
const width = Dimensions.get('window').width;

interface IProps {
    onClose: () => void;
    dataSelect: any[];
    onCallBack: (item: any) => void;
}
export const ProductSelection = observer(({ onClose, onCallBack, dataSelect }: IProps) => {
    const [keyword, setKeyword] = React.useState();
    const [openScan, setOpenScan] = React.useState(false)
    let provider = React.useMemo(() => {
        let p = new ListProductProvider();
        return p;
    }, [])

    const onSelect = (item) => {
        onCallBack(item)
    }

    const onSearch = debounce((value) => {
        setKeyword(value)
        provider.setFilter({ ...provider.filter, query: value })
        provider.refreshData();
    }, 500)

    const onScan = async () => {
        setOpenScan(true)
    }

    return (
        <View style={styles.container}>
            <Default title="Chọn sản phẩm" leftButton onPressLeft={onClose} />
            <Search keywordSearch={keyword} onChange={(value) => onSearch(value)} showScan onScan={onScan} />
            <BaseList dataProvider={provider}
                renderItem={({ item }) =>
                    <ItemProduct item={item}
                        isSelect={dataSelect?.find(x => x.id === item.id)}
                        onSelect={onSelect} />
                }
            />
            {openScan &&
                <View style={{
                    position: 'absolute', height: '100%',
                    width: '100%',
                }}>
                    <BarcodeScan resolve={(res) => {
                        onSearch(res)
                        setOpenScan(false)
                    }} />
                </View>
            }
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
    },
})