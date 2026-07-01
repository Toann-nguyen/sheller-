import { Colors, fontStyles } from "app-assets";
import { BaseListGroup, Default, IconBase, Search } from "app-component";
import { dataDateRangeFilter, hitSlop, StatusFilterContact, StatusSortContact } from "core-assets";
import { ContactModel } from "core-model";
import { ListContactProvider } from "core-modules";
import { bagMultiRealm } from "core-realm";
import { ContactAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { Input, Stack } from "native-base";
import * as React from 'react';
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { ItemContact } from "../../components/item-list";
import { ModalAdvanceContact } from "../list-contact/modal-advance-contact";
import { ModalSortContact } from "../list-contact/modal-sort-contact";
interface IProps {
    close: () => void;
}
export const AddNewBagContainer = observer(({ close }: IProps) => {
    const [isVisibleContact, setVisibleContact] = React.useState(false);
    const [contact, setContact] = React.useState<ContactModel | undefined>();

    const [fullname, setFullName] = React.useState<string>();
    const [phone, setPhone] = React.useState<string>();
    const [email, setEmail] = React.useState<string>();

    const onSelectContact = async () => {
        setVisibleContact(true);
    }

    const onCallBackContact = (data) => {
        setContact(data)
        setFullName(data.fullname)
        setPhone(data.phone_number)
        setEmail(data.email)
        setVisibleContact(false)
    }

    const onCreateBag = async () => {
        if (!fullname && (!email || !phone)) {
            Alert.alert('Thông báo', 'Vui lòng chọn contact hoặc nhập thông tin contact để thêm mới')
            return;
        }
        let contactTemp;
        if (contact) {
            contactTemp = contact;
        }
        else {
            let res = await ContactAPI.createContact({
                phone_number: phone,
                email: email,
                fullname: fullname,
            })
            if (res.Status) {
                contactTemp = res.Data.data;
            }
        }
        let multiBagRealm = bagMultiRealm.getInstance();
        await multiBagRealm.insert(contactTemp);
        await multiBagRealm.updateStatus(contactTemp.id, true);
        close();
    }

    return (

        <View style={{ width: "100%", height: 500, backgroundColor: '#fff', borderTopRightRadius: 16, borderTopLeftRadius: 16 }}>
            <Stack alignItems={"center"} justifyContent="space-between" flexDirection={"row"} p={3} py={4}>
                <View style={{ width: 50, }}>
                    <TouchableOpacity onPress={close}>
                        <Icon name="close" size={24} />
                    </TouchableOpacity>
                </View>
                <Stack flexDirection={"row"} alignItems="center">
                    <IconBase name="multicart-outline" size={24} color={Colors.neutral[1]} />
                    <Text style={[fontStyles.titleLarge, { marginLeft: 4 }]}>Các giỏ hàng/Thêm giỏ</Text>
                </Stack>
                <View style={{ width: 50, alignItems: 'flex-end' }}>
                </View>
            </Stack>
            <KeyboardAwareScrollView contentContainerStyle={{ paddingHorizontal: 12, }}>
                <Stack space={3}>
                    <Stack>
                        <Stack flexDirection={"row"} justifyContent="space-between">
                            <TouchableOpacity onPress={onSelectContact}>
                                <Stack flexDirection={'row'} alignItems="center">
                                    <Text style={fontStyles.txtNeutral2}>Tên khách hàng</Text>
                                    <Icon name="search" style={{ marginLeft: 4 }} color={Colors.neutral[2]} />
                                </Stack>
                            </TouchableOpacity>
                            {contact &&
                                <TouchableOpacity onPress={() => setContact(undefined)}>
                                    <Text style={fontStyles.txtError}>Xoá</Text>
                                </TouchableOpacity>
                            }

                        </Stack>
                        <Input variant={'underlined'}
                            placeholder="Nhập tên khách hàng"
                            autoCorrect={false}
                            editable={!contact}
                            onChangeText={(value) => setFullName(value)}
                            value={contact?.fullname || fullname}
                        />
                    </Stack>
                    <Stack>
                        <Stack flexDirection={'row'}>
                            <Text style={fontStyles.txtNeutral2}>Số điện thoại</Text>
                        </Stack>
                        <Input
                            variant={'underlined'}
                            placeholder="Nhập số điện thoại"
                            autoCorrect={false}
                            editable={!contact}
                            onChangeText={(value) => setPhone(value)}
                            value={contact?.phone_number || phone}
                        />
                    </Stack>
                    <Stack>
                        <Stack flexDirection={'row'}>
                            <Text style={fontStyles.txtNeutral2}>Email</Text>
                        </Stack>
                        <Input
                            variant={'underlined'}
                            placeholder="Nhập email"
                            autoCorrect={false}
                            editable={!contact}
                            onChangeText={(value) => setEmail(value)}
                            value={contact?.email || email}
                        />
                    </Stack>
                </Stack>
                <Stack flexDirection={'row'} flex={1} justifyContent="space-between" marginTop={6}>
                    <TouchableOpacity
                        onPress={close}
                        style={{
                            height: 32, width: '48%', borderWidth: 1, borderRadius: 4,
                            borderColor: Colors.neutral[2],
                            justifyContent: 'center', alignItems: 'center'
                        }}>
                        <Text style={fontStyles.sub}>Hủy bỏ</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={onCreateBag}
                        style={{
                            height: 32, width: '48%',
                            borderRadius: 4,
                            justifyContent: 'center', alignItems: 'center',
                            backgroundColor: Colors.primary[1]
                        }}
                    >
                        <Text style={fontStyles.txtWhiteSub}>Thêm giỏ</Text>
                    </TouchableOpacity>
                </Stack>
            </KeyboardAwareScrollView>
            {isVisibleContact &&
                <ReactNativeModal isVisible={isVisibleContact}
                    style={{ padding: 0, margin: 0, }}
                    onBackdropPress={() => setVisibleContact(false)}
                    onBackButtonPress={() => setVisibleContact(false)}
                >
                    <Default leftButton onPressLeft={() => setVisibleContact(false)} title="Mua hàng cho" />
                    <ListContactSelect onSelect={onCallBackContact} />
                </ReactNativeModal>
            }
        </View>
    );
})

interface IContactProps {
    onSelect: (contact) => void;
}

export const ListContactSelect = observer(({ onSelect }: IContactProps) => {
    const refSort = React.useRef<any>(null);
    const refAdvance = React.useRef<any>(null);

    let provider = React.useMemo(() => {
        let p = new ListContactProvider();
        p.filter = {
            date_filter_type: StatusFilterContact.assign_date,
            title_date_filter: "all",
            sort: '-' + StatusSortContact.created_at,
            sortType: '-',
            advanceSort: {
                type: StatusSortContact.created_at,
                name: 'Ngày sản suất'
            }
        }
        return p;
    }, [])

    const onSearch = debounce((value) => {
        provider.setFilter({ ...provider.filter, query: value })
        provider.refreshData();
    }, 500)

    let title = "Ngày giao/được giao";
    if (provider?.filter?.callback) {
        title = "Hẹn gọi lại"
    }
    if (provider?.filter?.date_filter_type === StatusFilterContact.created_at) {
        title = "Ngày sản xuất"
    }
    if (provider?.filter?.date_filter_type === StatusFilterContact.imported_at) {
        title = "Ngày nhập vào"
    }
    if (provider?.filter?.date_filter_type === StatusFilterContact.assign_date) {
        title = "Ngày giao/được giao"
    }
    if (provider?.filter?.date_filter_type === StatusFilterContact.level_transition_date) {
        title = "Ngày chuyển đổi"
    }

    let showDateType = dataDateRangeFilter.find(x => x.type === provider.filter.title_date_filter);

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>

            <Stack style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, }}>
                <TouchableOpacity
                    hitSlop={hitSlop}
                    onPress={() => refAdvance.current.open()}
                    style={{ width: 40 }}>
                    <Icon name="settings-outline" size={20} color={Colors.primary[1]} />
                </TouchableOpacity>
                <View style={{ alignItems: 'center' }}>
                    <Text style={fontStyles.titleLarge}>{`${title} (${provider?.total || 0})`}</Text>
                    <Text style={fontStyles.sub}>{showDateType ? showDateType.name : `Từ ${moment(provider.filter.start_date, 'DD-MM-YYYY').format('DD/MM/YYYY')} đến ${moment(provider.filter.end_date, 'DD-MM-YYYY').format('DD/MM/YYYY')}`}</Text>
                </View>
                <View style={{ width: 40 }} />
            </Stack >
            <Search onChange={(value) => onSearch(value)} />
            <TouchableOpacity onPress={() => { refSort.current.open() }}>
                <Stack flexDirection={'row'} alignItems="center" paddingX={3} paddingBottom={1}>
                    <IconBase name={provider.filter.sortType === "+" ? "sort-up-outline" : "sort-down-outline"} size={16} color={Colors.primary[1]} />
                    <Text style={[fontStyles.primary, { marginLeft: 4 }]}>{provider.filter?.advanceSort?.name}</Text>
                </Stack>
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
                <BaseListGroup dataProvider={provider}
                    titleNotData="Không có contact nào thoả mãn điều kiện hiển thị"
                    renderItem={({ item }) =>
                        item.data.length > 0 ?
                            <View style={{ borderBottomColor: Colors.background2[2], }}>
                                <Stack paddingX={3} paddingY={2} backgroundColor={Colors.background2[1]}>
                                    <Text style={fontStyles.txtNormal}>{item.title}</Text>
                                </Stack>
                                {item.data.map((obj, index) =>
                                    <ItemContact
                                        item={obj}
                                        onNavigate={() => onSelect(obj)}
                                        key={index}
                                        type={provider?.filter?.callback ? StatusFilterContact.callback_at : provider?.filter?.date_filter_type}
                                    />
                                )}
                            </View>
                            :
                            <></>
                    }
                />
            </View>
            <ModalAdvanceContact ref={refAdvance} provider={provider} />
            <ModalSortContact ref={refSort} provider={provider} />
        </View>
    )


})