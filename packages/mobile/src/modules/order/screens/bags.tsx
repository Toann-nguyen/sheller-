import { Colors, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { Default } from "app-component";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { bagMultiRealm, bagRealm, BagSchemaModel } from "core-realm";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ItemProductInBag } from "../../../components/item-list/item-product-in-bag";
import { ModalMultiBag } from "../../../containers/bag/modal-multi-bag";
import { SelectContactlUC } from "../../../containers/selection/select-contact";
import styles from "./styles/bag";
interface IProps {
    navigation: any;
    route: any;
}
export const BagsScreen = observer(({ navigation, route }: IProps) => {
    const refBag = React.useRef<any>(null);
    let bagRealmInstance = bagRealm.getInstance();
    let bagMultiInstance = bagMultiRealm.getInstance();
    const [data, setData] = React.useState<BagSchemaModel[]>([])
    const [dataSelect, setDataSelect] = React.useState<BagSchemaModel[]>([])

    const getDataFromLocal = async () => {
        let res = await bagRealmInstance.getDataWithContactId(null)
        if (!res || res.length === 0) return;
        let ids: string[] = res.map(x => x.id);
        if (ids.length > 0 && dataSelect.length > 0) {
            setDataSelect(dataSelect.filter(x => ids.includes(x.id!)))
        } else {
            setDataSelect([])
        }
        setData(res);
    }

    React.useMemo(async () => {
        const realm = await bagRealmInstance.OpenRealm();
        await getDataFromLocal();
        realm.addListener('change', async () => {
            await getDataFromLocal();
        });
        return () => {
            realm.removeListener('change', async () => {
                await getDataFromLocal();
            });
        }
    }, [])

    const onChecked = (item: BagSchemaModel) => {
        let res = dataSelect.find(x => x.id === item.id);
        if (res) {
            setDataSelect(dataSelect.filter(x => x.id !== item.id));
        } else {
            setDataSelect([...dataSelect, item]);
        }
    }

    const onSelectAll = () => {
        if (data.length === dataSelect.length) {
            setDataSelect([]);
        } else {
            setDataSelect(data);
        }
    }

    const onAddItemToBag = () => {
        refBag.current.open();
    }

    let newDataSelect = JSON.parse(JSON.stringify(dataSelect))

    const onAddBagWithLead = async (param: { id?: number, type?: "lead" | "customer" } | null) => {
        let resBag = await bagMultiInstance.getBag(param?.id, param?.type);
        if (resBag) {
            for (let index = 0; index < newDataSelect.length; index++) {
                const element = newDataSelect[index];
                element.bagId = resBag.id;
                if (param?.type === 'lead')
                    element.contactId = param.id;
                if (param?.type === 'customer')
                    element.cusomerId = param.id;
                bagRealmInstance.insertOrUpdateFromBag(element)
            }
        }
    }

    const onPayment = async () => {
        let uc = new SelectContactlUC()
        let resContact = await uc.process();
        if (resContact) {
            navigation.navigate("ConfirmOrderNewScreen", { data: dataSelect, contact: resContact })
        }
    }

    let total_price = 0;
    let total = 0;
    if (dataSelect && dataSelect.length > 0) {
        total_price = dataSelect.map(x => (Number(x.config?.qty) * Number(x.config?.price))).reduce((partialSum, a) => partialSum + a, 0);
        total = dataSelect.map(x => (Number(x.config?.qty))).reduce((partialSum, a) => partialSum + a, 0);
    }

    return (
        <View style={styles.container}>
            <Default leftButton title={`Giỏ chung`} />
            <ScrollView contentContainerStyle={{ paddingBottom: 150 }} showsVerticalScrollIndicator={false}>
                {data.length === 0 &&
                    <View>
                        <Text style={{ textAlign: 'center', marginTop: 30, color: Colors.text.Gray }}>Không có sản phẩm nào trong giỏ hàng</Text>
                    </View>
                }
                {data && data.map((item, index) =>
                    <ItemProductInBag key={index} item={item}
                        product={JSON.parse(item.product)}
                        onSelect={() => onChecked(JSON.parse(JSON.stringify(item)))}
                        isChecked={!!dataSelect.find(x => x.id === item.id)}

                    />
                )}
            </ScrollView>

            <Stack position="absolute" left={0} right={0} bottom={0} paddingBottom={5} p={3} shadow={3} backgroundColor="#fff" >
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 }}>
                    <TouchableOpacity hitSlop={hitSlop}
                        style={styles.btnSelectAll}
                        onPress={onSelectAll}
                    >
                        <Icon name={!(dataSelect.length > 0 && dataSelect.length === data.length) ? 'square-outline' : "checkbox"} size={20} color={(dataSelect.length > 0 && dataSelect.length === data.length) ? Colors.primary[1] : Colors.neutral[1]} style={{ marginRight: 8 }} />
                        <Text style={fontStyles.subBlack}>Tất cả</Text>
                    </TouchableOpacity>
                    <Stack style={{ flexDirection: 'row' }}>
                        <View style={{ alignItems: 'flex-end', }}>
                            <Text style={fontStyles.subBlack}>Tổng tiền</Text>
                            <Text style={styles.txtPrice}>{currencyFormat(total_price)} {CURRENCY_MONEY.VND}</Text>
                        </View>
                    </Stack>
                </View>
                <Stack flexDirection={"row"} justifyContent={"space-between"}>
                    <TouchableOpacity disabled={dataSelect.length === 0}
                        onPress={onAddItemToBag}
                        style={{
                            borderColor: dataSelect.length === 0 ? Colors.background.Disable : Colors.primary[1],
                            height: 40,
                            borderWidth: 1,
                            alignItems: 'center',
                            justifyContent: 'center',
                            paddingHorizontal: 12,
                            borderRadius: 4,
                            width: '48%',
                        }}>
                        <Text style={fontStyles.primary}>Thêm vào các giỏ </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        disabled={dataSelect.length === 0}
                        onPress={onPayment}
                        style={{
                            backgroundColor: dataSelect.length === 0 ? Colors.background.Disable : Colors.primary[1],
                            height: 40,
                            alignItems: 'center',
                            justifyContent: 'center',
                            paddingHorizontal: 12,
                            borderRadius: 4,
                            width: '48%',
                        }}>
                        <Text style={styles.txtBtnBuy}>Thanh toán ({total})</Text>
                    </TouchableOpacity>
                </Stack>
            </Stack>
            <ModalMultiBag ref={refBag} hideBagAll isAddBag onAddToSelectBag={onAddBagWithLead} />
        </View>
    );
})