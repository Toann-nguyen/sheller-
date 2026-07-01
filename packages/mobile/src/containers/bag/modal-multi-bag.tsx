import { Colors, fontStyles } from "app-assets";
import { ButtonBase, IconBase } from "app-component";
import { bagMultiRealm, bagRealm } from "core-realm";
import { CartAPI } from "core-server";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { ItemBag } from "../../components/item-list";
import { ItemBagPOS } from "../../components/item-list/item-bag-pos";
import { ItemBagSelect } from "../../components/item-list/item-bag-select";
import { AddNewBagContainer } from "./add-new-bag";
class SelectModel {
    type!: 'all' | 'customer' | 'lead';
    id?: number;
}
interface IProps {
    isAddBag?: boolean;
    onAddToSelectBag?: (param: { id?: number, type?: 'customer' | 'lead' } | null) => void;
    hideBagAll?: boolean;
    isPOS?: boolean;
}
export const MultiBag = React.forwardRef(({ isPOS, hideBagAll, onAddToSelectBag, isAddBag }: IProps, ref) => {
    const [openType, setOpenType] = React.useState<boolean>(false);
    const [isVisibleNewBag, setVisibleNewBag] = React.useState<boolean>(false);
    const [lstSelect, setDataSelect] = React.useState<SelectModel[]>([])
    let bagMulti = bagMultiRealm.getInstance();
    let bagRealmInstance = bagRealm.getInstance();
    const [data, setData] = React.useState<any[]>([])
    const [dataPOS, setDataPOS] = React.useState<any[]>([])

    React.useMemo(async () => {
        if (!openType) return;
        let res = await CartAPI.carts();
        if (res && res.Status) {
            setData(res.Data.data)
        }
    }, [openType])

    const onRemoveBag = async (item) => {
        await bagRealmInstance.deleteWithBagId(item.id);
        setTimeout(() => {
            bagMulti.delete(item);
        }, 300)
    }

    const onAddNewBag = () => {
        setVisibleNewBag(true)
    }

    const open = () => {
        setOpenType(true)
    }

    const close = () => {
        setOpenType(false)
        setTimeout(() => {
            setDataSelect([])
        }, 500)
    }

    const onSelect = (item, value) => {
        if (value) {
            setDataSelect([...lstSelect, item])
        } else {
            let indexRemove = lstSelect.findIndex(x => x.type === item.type && x.id === item.id);
            let newlst: any = [];
            lstSelect.map((item, index) => {
                if (indexRemove !== index) {
                    newlst.push(item);
                }
            })
            setDataSelect(newlst)
        }
    }

    const onSubmit = async () => {
        if (onAddToSelectBag) {
            for (let index = 0; index < lstSelect.length; index++) {
                const element = lstSelect[index];
                if (element.type === 'all') {
                    await onAddToSelectBag(null)
                } else
                    await onAddToSelectBag({ id: element.id, type: element.type })
            }
        }
        setTimeout(() => {
            close();
        }, 200)
    }

    React.useImperativeHandle(ref, () => ({
        close,
        open,
    }))

    return (
        <ReactNativeModal
            animationIn="slideInUp"
            animationOut="slideOutDown"
            style={{ padding: 0, margin: 0, justifyContent: 'flex-end', alignItems: 'flex-end' }}
            isVisible={openType}
            onBackdropPress={() => close()}
            onBackButtonPress={() => close()}>
            <View style={{ width: "100%", height: 500, backgroundColor: '#fff', borderTopRightRadius: 16, borderTopLeftRadius: 16 }}>
                <Stack alignItems={"center"} justifyContent="space-between" flexDirection={"row"} p={3} py={4}>
                    <View style={{ width: 50, }}>
                        <TouchableOpacity onPress={close}>
                            <Icon name="close" size={24} />
                        </TouchableOpacity>
                    </View>
                    <Stack flexDirection={"row"} alignItems="center">
                        <IconBase name="multicart-outline" size={24} color={Colors.neutral[1]} />
                        <Text style={[fontStyles.titleLarge, { marginLeft: 4 }]}>Các giỏ hàng</Text>
                    </Stack>
                    <View style={{ width: 50, alignItems: 'flex-end' }}>
                        <TouchableOpacity onPress={onAddNewBag}>
                            <IconBase name="cart-outline" size={24} />
                            <Text style={fontStyles.verySmallSub}>Thêm giỏ</Text>
                        </TouchableOpacity>
                    </View>
                </Stack>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100, paddingTop: 12, }}>
                    {isAddBag ?
                        <>
                            {/* {!hideBagAll &&
                                <ItemBagSelect
                                    isSelected={!!lstSelect.find(x => x.type === "all")}
                                    onSelect={() => onSelect({ type: "all", id: null }, !lstSelect.find(x => x.type === "all"))}
                                    isAll
                                    item={undefined}
                                    close={close}
                                />
                            } */}
                            {data.map((item, index) =>
                                <ItemBagSelect
                                    onSelect={() => {
                                        if (item.lead_id)
                                            onSelect({ id: item.lead_id, type: 'lead' }, !lstSelect.find(x => x.type === "lead" && x.id === item.lead_id))
                                        if (item.customer_id)
                                            onSelect({ id: item.customer_id, type: 'customer' }, !lstSelect.find(x => x.type === "customer" && x.id === item.customer_id))
                                    }}
                                    isSelected={item?.lead_id ? !!lstSelect.find(x => x.id === item.lead_id) : !!lstSelect.find(x => x.id === item.customer_id)}
                                    item={item}
                                    key={item.id}
                                    index={index}
                                    close={close}
                                    onRemoveBag={() => onRemoveBag(item)}
                                />
                            )}
                        </>
                        :
                        <>
                            {/* {!hideBagAll &&
                                <ItemBag isAll item={undefined} close={close}
                                />
                            } */}
                            {data.map((item, index) =>
                                <ItemBag
                                    item={item}
                                    key={item.id}
                                    index={index}
                                    close={close}
                                    onRemoveBag={() => onRemoveBag(item)}
                                />
                            )}
                            {dataPOS.map((item, index) =>
                                <ItemBagPOS
                                    item={item}
                                    key={item.id}
                                    index={index}
                                    close={close}
                                    onRemoveBag={() => onRemoveBag(item)}
                                />
                            )}
                        </>
                    }
                </ScrollView>
                {isAddBag &&
                    <Stack backgroundColor={"#fff"} shadow={3} left={0} right={0} bottom={0} position="absolute" p={3} paddingBottom={5}>
                        <ButtonBase template="PRIMARY" label="Thêm vào"
                            onPress={onSubmit}
                            disabled={lstSelect.length === 0}
                        />
                    </Stack>
                }

            </View>
            <ReactNativeModal isVisible={isVisibleNewBag}
                animationIn="slideInUp"
                animationOut="slideOutDown"
                style={{ padding: 0, margin: 0, justifyContent: 'flex-end', alignItems: 'flex-end' }}
                onBackdropPress={() => setVisibleNewBag(false)}
                onBackButtonPress={() => setVisibleNewBag(false)}>
                <AddNewBagContainer close={() => setVisibleNewBag(false)} />
            </ReactNativeModal>
        </ReactNativeModal >
    );
})

export const ModalMultiBag = observer(MultiBag);
