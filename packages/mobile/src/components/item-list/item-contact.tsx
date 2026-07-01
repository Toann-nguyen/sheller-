import { Colors, fontStyles } from "app-assets";
import { TextIconBase } from "app-component";
import { StatusFilterContact } from "core-assets";
import { ContactModel } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { HStack, Row, Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { TextIcon } from "../common";
interface IProps {
    item: ContactModel;
    onNavigate: () => void;
    type?: string
}
export const ItemContact = observer(({ type, item, onNavigate }: IProps) => {
    const { cacheStore } = useCoreStores();
    const returnSouceString = (item, sources) => {
        let sourceStr;
        if (item.source) {
            let lst = sources.filter(x => item.source.includes(String(x.code)));
            sourceStr = lst.map(x => x.name).join(', ');
        }
        return sourceStr;
    }

    const sourceStr = React.useMemo(() => {
        return returnSouceString(item, cacheStore.sources);
    }, [cacheStore, item])

    let callback_at = item.callback_at && item.callback_at ? moment(item.callback_at).format('DD/MM/YYYY') : "Chưa có";
    let assign_at = item.assign_at && item.assign_at ? moment(item.assign_at).format('DD/MM/YYYY') : "Chưa có";
    let latest_care_at = item.latest_care_at && item.latest_care_at ? moment(item.latest_care_at).format('DD/MM/YYYY') : null;
    let created_at = item.created_at && item.created_at ? moment(item.created_at).format('DD/MM/YYYY') : "Chưa có";
    let latest_level_update_at = item.latest_level_update_at && item.latest_level_update_at ? moment(item.latest_level_update_at).format('DD/MM/YYYY') : "Chưa có";

    let imported_at = moment(item.imported_at).format('DD/MM/YYYY');
    let expire = moment(item.callback_at).endOf('day') < moment().endOf('day')
    return (
        <TouchableOpacity onPress={onNavigate} style={styles.container}>
            <Stack space={1.5} style={styles.viewContent}>
                <HStack alignItems={"center"} space={2}>
                    <Text style={fontStyles.titleLarge}>{item.fullname}</Text>
                    <Text style={fontStyles.txtBlue}>{item.trackers?.map(x => x.current_level.short_name).join(', ')}</Text>
                </HStack>
                <Stack space={1} flex={1}>
                    <Stack flexDirection={"row"} alignItems="flex-start" justifyContent={'space-between'}>
                        {(type === StatusFilterContact.created_at || type === StatusFilterContact.callback_at || type === StatusFilterContact.created_at) &&
                            <Stack space={0.5} flex={1}>
                                {(type === StatusFilterContact.created_at) &&
                                    <TextIcon
                                        textStyle={fontStyles.subBase}
                                        text={"Sản xuất: " + created_at}
                                        icon="time-outline"
                                        iconStyle={{ fontSize: 14, color: Colors.neutral[1] }} />
                                }
                                {(type === StatusFilterContact.callback_at || type === StatusFilterContact.created_at) &&
                                    <TextIcon
                                        textStyle={[fontStyles.subBase, { color: expire ? Colors.semantic[1] : Colors.neutral[1] }]}
                                        text={"Hẹn gọi lại: " + callback_at}
                                        icon="time-outline"
                                        iconStyle={[fontStyles.subBase, { fontSize: 14, color: expire ? Colors.semantic[1] : Colors.neutral[1] }]}
                                    />
                                }
                            </Stack>
                        }

                        {type === StatusFilterContact.imported_at &&
                            <TextIcon
                                textStyle={fontStyles.subBase}
                                text={"Nhập vào: " + imported_at}
                                icon="time-outline"
                                iconStyle={{ fontSize: 14, color: Colors.neutral[1] }} />
                        }

                        {type === StatusFilterContact.assign_date &&
                            <TextIcon
                                textStyle={fontStyles.subBase}
                                text={"Ngày giao: " + assign_at}
                                icon="time-outline"
                                iconStyle={{ fontSize: 14, color: Colors.neutral[1] }} />
                        }

                        {type === StatusFilterContact.level_transition_date &&
                            <TextIcon
                                textStyle={fontStyles.subBase}
                                text={"Chuyển đổi: " + latest_level_update_at}
                                icon="time-outline"
                                iconStyle={{ fontSize: 14, color: Colors.neutral[1] }} />
                        }


                        {latest_care_at &&
                            <TextIcon
                                textStyle={[fontStyles.subBase]}
                                text={`CS lần cuối: ${latest_care_at} `}
                                icon="time-outline"
                                iconStyle={{ fontSize: 14, color: Colors.neutral[1] }} />
                        }

                    </Stack>
                    <Row justifyContent={"space-between"}>
                        <Stack>
                            {(item.phone_default || item.phone_number) &&
                                <TextIconBase
                                    textStyle={fontStyles.subBase}
                                    text={(item.phone_default || item.phone_number) || ""}
                                    icon="call-outline"
                                    iconColor={Colors.neutral[1]}
                                    numberOfLines={2}
                                    iconSize={14}
                                />
                            }
                            {(item.email_default || item.email) &&
                                <TextIconBase
                                    textStyle={fontStyles.subBase}
                                    text={(item.email_default || item.email) || ""}
                                    icon="mail-outline"
                                    iconColor={Colors.neutral[1]}
                                    numberOfLines={2}
                                    iconSize={14}
                                />
                            }
                        </Stack>
                        {item.callback_at &&
                            <TextIcon
                                textStyle={moment(item.callback_at).isBefore() ? fontStyles.txtOrange : fontStyles.txtBlue}
                                text={`Gọi lại: ${callback_at} `}
                                icon="time-outline"
                                iconStyle={{ fontSize: 14, color: Colors.neutral[1] }} />
                        }
                    </Row>

                    {(item.default_address) &&
                        <TextIconBase
                            textStyle={fontStyles.subBase}
                            text={item.default_address.address + ", " + item.default_address.ward + ", " + item.default_address.district + ", " + item.default_address.province}
                            icon="location-outline"
                            iconColor={Colors.neutral[1]}
                            numberOfLines={2}
                            iconSize={14}
                        />
                    }
                    {item.source && item.source.length > 0 && sourceStr &&
                        <TextIconBase
                            textStyle={fontStyles.subBase}
                            text={sourceStr}
                            icon="source-outline"
                            iconColor={Colors.neutral[1]}
                            numberOfLines={2}
                            iconSize={14}
                        />
                    }
                    {item.created_by_name &&
                        <TextIconBase
                            textStyle={fontStyles.subBase}
                            text={"Người tạo: " + item.created_by_name}
                            icon="profile-outline"
                            iconColor={Colors.neutral[1]}
                            numberOfLines={2}
                            iconSize={14}
                        />
                    }

                </Stack>

            </Stack>
        </TouchableOpacity>
    );
})


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        borderBottomWidth: 1,
        borderColor: Colors.background2[2],
        paddingHorizontal: 12,

    },
    viewContent: {
        flex: 1,
        paddingRight: 12,
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.background.Base,
        justifyContent: 'center',
        alignItems: 'center',
    },
    viewAction: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    }
})