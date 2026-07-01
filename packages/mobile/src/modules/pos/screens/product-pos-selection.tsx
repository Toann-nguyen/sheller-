import { Colors, fontStyles } from "app-assets";
import { BaseList, Default, IconBase, Search } from "app-component";
import { useStores } from "app-store";
import { ListProductProvider } from "core-modules";
import { BagSchemaModel } from "core-realm";
import { debounce } from "debounce";
import { observer, useLocalObservable } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ItemProductSelection } from "../../../components/item-list/item-product-selection";
import { ShowBarcodeScan } from "../../../containers/common/barcode-scan";
import { ModalSortProductInPos } from "../../../containers/pos/modal-sort-product-in-pos";

interface IProps {
    navigation: any;
    route: any;
}
export const ProductPOSSelectionScreen = observer(({ route, navigation }: IProps) => {
    const { uiStore } = useStores();
    let callback = route.params.callback;
    let idBag = route.params.idBag;
    let code = route.params?.code;


    const refSort = React.useRef<any>(null);
    let select = useLocalObservable(() => ({
        data: [] as BagSchemaModel[],
        setData(data: BagSchemaModel[]) {
            this.data = data
        }
    }))
    let data = select.data;
    let provider = React.useMemo(() => {
        let p = new ListProductProvider();
        p.filter = {
            query: code,
            is_not_variant: false,
            advanceSort: {
                type: 1,
                name: 'Hiện thị theo dạng thuộc tính'
            }
        }
        return p;
    }, [])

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

    const onAdd = (value) => {
        value.bagId = idBag;
        let product = JSON.parse(value.product);
        let result = data.find(x => JSON.parse(x.product).id === product.id);
        if (result) {
            result.config!.qty += 1;
            callback(select.data);
            navigation.goBack();
        }
        else {
            select.setData([...data, value])
            callback(select.data);
            navigation.goBack();
        }
        uiStore.showMessage('Thêm thành công', false, 1500)



    }

    let total = 0;
    if (data && data.length > 0) {
        total = data.map(x => (Number(x.config?.qty))).reduce((partialSum, a) => partialSum + a, 0);
    }

    return (
        <View style={styles.container}>
            <Default title="Chọn sản phẩm" leftButton onPressLeft={onClose} />
            <Search placeholder="Nhập tên, SKU, Barcode" onChange={(value) => onSearch(value)} showScan onScan={onScan} />
            <TouchableOpacity onPress={() => { refSort.current.open() }}>
                <Stack flexDirection={'row'} alignItems="center" paddingX={3} paddingBottom={1}>
                    <IconBase name={provider.filter.sortType === "+" ? "sort-up-outline" : "sort-down-outline"} size={16} color={Colors.primary[1]} />
                    <Text style={[fontStyles.primary, { marginLeft: 4 }]}>{provider.filter?.advanceSort?.name}</Text>
                </Stack>
            </TouchableOpacity>
            <BaseList dataProvider={provider}
                contentContainerStyle={{ paddingBottom: 100 }}
                renderItem={({ item }) =>
                    <ItemProductSelection
                        callBack={(data) => onAdd(data)}
                        item={item}
                    />
                }
            />
            {/* <Stack position={"absolute"} bottom={0} left={0} right={0} padding={3} paddingBottom={5} backgroundColor="#fff" shadow={3}>
                <Row flex={1} justifyContent="space-between">
                    <ButtonOutline style={{ width: '48%' }} label="Chọn lại" onPress={() => { }} template="PRIMARY" />
                    <ButtonBase style={{ width: '48%' }} label={`Xong (${total})`} onPress={() => { onSubmit() }} template="PRIMARY" />
                </Row>
            </Stack> */}
            <ModalSortProductInPos ref={refSort} provider={provider} />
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
        zIndex: 99999
    },
})