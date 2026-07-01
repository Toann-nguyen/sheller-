import { ColorsBase } from 'core-assets';
import { LevelExtendModel, TrackerModel } from 'core-model'; // Assuming these are the models you're using
import { useContactDetailContext } from 'core-modules';
import { isObject } from 'lodash';
import moment from 'moment';
import { Stack } from 'native-base';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface IProps {
    trackerCurrent: TrackerModel;
    onUpdateLevel?: (item, index?: number) => void;
    statusLevel?: "1" | "2" | "3";
    activeLevelId?: number;
    tracker?: TrackerModel
}

export const ListLevelContact = ({ trackerCurrent, statusLevel, onUpdateLevel, activeLevelId, tracker }: IProps) => {
    const { trackersFormatted, trackers, continueTracker, type } = useContactDetailContext();
    const [listHistoryLevels, setListHistoryLevels] = useState<any[]>();
    const [listOrderHistoryLevels, setListOrderHistoryLevels] = useState<any[]>();

    const orderCurrentRef = useRef<any>(null);

    const onChangeUpdateLevel = (item, index) => {
        onUpdateLevel && onUpdateLevel(item, index)
    }

    useEffect(() => {
        getListHistoryLevels()
    }, [trackers, listHistoryLevels, trackerCurrent])

    // trackerCurrent?.tracker?.levels: Trả về mảng gồm đẩy đủ phần tử từ L1,L1.1, ..,L2,..,L3
    const getListHistoryLevels = () => {
        if (isObject(trackerCurrent)) {
            const listOrderHistoryLevels = getListOrderHistoryLevels(trackerCurrent?.tracker?.levels)
            orderCurrentRef.current = Math.max(...listOrderHistoryLevels)
            setListOrderHistoryLevels(listOrderHistoryLevels)
            setListHistoryLevels(trackerCurrent?.level_histories)
        }
    }

    // Lấy ra danh sách các sort_order của các level trong listHistoryLevels
    const getListOrderHistoryLevels = (listLevels) => {
        let output: any[] = [];
        listHistoryLevels?.forEach(e => {
            let itemLevel;
            if (type === "CONTACT") {
                itemLevel = listLevels?.find(item => item?.id === e?.to_lead_level_id)
            }
            if (type === "CUSTOMER") {
                itemLevel = listLevels?.find(item => item?.id === e?.to_level_id)
            }
            output = [...output, itemLevel?.sort_order]
        });
        return output?.sort((a, b) => a - b);
    }


    const getTypeItemLevelContact = (item) => {
        let output = 'default';
        if (orderCurrentRef?.current) {
            if (item?.sort_order === orderCurrentRef.current) {
                output = 'current';
            }
            if (item?.sort_order > orderCurrentRef.current) {
                output = 'default';
            }
            if (item?.sort_order < orderCurrentRef.current) {
                if (listOrderHistoryLevels?.includes(item?.sort_order)) {
                    output = 'passed';
                } else {
                    output = 'disable';
                }
            }
        }
        return output;
    }

    const renderStyleItemLevelContact = (type: string) => {
        switch (type) {
            case 'current':
                return [styles.bgBlue100, styles.textBlue600, styles.borderBlue100, styles.disabledCursor];
            case 'passed':
                return [styles.bgGray100, styles.textBlue600, styles.borderGray100, styles.disabledCursor];
            case 'disable':
                return [styles.bgGray100, styles.textGray500, styles.borderGray100, styles.disabledCursor];
            case 'default':
                return [styles.bgWhite, styles.textGray700, styles.borderGray100];
            default:
                return [styles.bgWhite, styles.textGray700, styles.borderGray100];
        }
    };

    const CheckDateComponent = (date) => {
        const dateToCheck = moment(date);
        const currentYear = moment().year();

        const displayDate = dateToCheck.year() === currentYear
            ? dateToCheck.format('DD/MM')
            : dateToCheck.format('DD/MM/YYYY');

        return displayDate
    };

    const renderTimeHistoyLevel = (item) => {
        const typeCurrent = getTypeItemLevelContact(item);
        let itemHistory;
        if (type === 'CONTACT') {
            itemHistory = listHistoryLevels?.find((i) => i.to_lead_level_id == item.id);
        }
        if (type === 'CUSTOMER') {
            itemHistory = listHistoryLevels?.find((i) => i.to_level_id == item.id);
        }
        switch (typeCurrent) {
            case 'current':
                return <Text>{CheckDateComponent(itemHistory?.created_at)}</Text>
            case 'passed':
                return <Text>{CheckDateComponent(itemHistory?.created_at)}</Text>
            default:
                return <Text>{'--/--'}</Text>
        }
    }


    const itemLevelStatus1 = (item: LevelExtendModel, index) => {
        return (
            <View
                key={index}
                style={[styles.flexRow, styles.rounded, styles.itemContainer]}
            >
                <View style={styles.flexRow}>
                    <TouchableOpacity
                        disabled={item?.children && item?.children?.length > 0}
                        onPress={() => {
                            (getTypeItemLevelContact(item) === 'default'
                                && (!item?.children || item?.children?.length === 0))
                                && onChangeUpdateLevel(item, index)
                        }}
                        style={[{ justifyContent: 'center', alignItems: 'center' },
                        styles.fontMedium,
                        styles.textBlue,
                        (!item?.children || item?.children?.length === 0) && renderStyleItemLevelContact(getTypeItemLevelContact(item)),
                        !item?.children || item?.children?.length === 0
                            ? styles.clickableItem
                            : styles.disabledItem
                        ] as any}
                    >
                        <Text>{item.short_name}</Text>
                        {(!item?.children || item?.children?.length === 0) && renderTimeHistoyLevel(item)}
                    </TouchableOpacity>
                    {item?.children && item?.children?.length > 0 && (
                        <View style={styles.separator}></View>
                    )}
                    <View style={styles.flexRow}>
                        {item?.children?.map((it, idx) => {
                            return (
                                <TouchableOpacity
                                    key={idx}
                                    disabled={getTypeItemLevelContact(it) === 'disable' || getTypeItemLevelContact(it) === 'passed' || getTypeItemLevelContact(it) === 'current'}
                                    onPress={() => {
                                        getTypeItemLevelContact(it) === 'default' && onChangeUpdateLevel(it, idx)
                                    }}
                                    style={[
                                        { justifyContent: 'center', alignItems: 'center' },
                                        styles.childItem,
                                        renderStyleItemLevelContact(getTypeItemLevelContact(it))
                                    ] as any}
                                >
                                    <Text>{it?.short_name}</Text>
                                    {renderTimeHistoyLevel(it)}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>
            </View>
        );
    };

    const itemLevelStatus2 = (item: LevelExtendModel, index: number) => {
        return (
            <TouchableOpacity
                key={index}
                style={[styles.button, styles.flexRow, styles.borderBlue100]}
            >
                <View style={styles.flexRow}>
                    <TouchableOpacity
                        onPress={() => {
                            if (getTypeItemLevelContact(item) === 'default' && (!item?.children || item?.children?.length === 0)) {
                                onChangeUpdateLevel(item, index);
                            }
                        }}
                        style={[
                            styles.fontMedium,
                            styles.textBlue600,
                            styles.roundedSm,
                            (!item?.children || item?.children?.length === 0)
                                ? renderStyleItemLevelContact(getTypeItemLevelContact(item))
                                : {}
                        ] as any}
                    >
                        <Text>{item.short_name}</Text>
                    </TouchableOpacity>

                    {item?.children && item?.children?.length > 0 && (
                        <View style={[styles.ml1, styles.borderRight]}>
                            {/* Divider */}
                        </View>
                    )}

                    <View style={[styles.flexRow, styles.gap1]}>
                        {item?.children?.map((it, idx) => (
                            <TouchableOpacity
                                key={idx}
                                onPress={() => {
                                    if (getTypeItemLevelContact(it) === 'default') {
                                        onChangeUpdateLevel(it, idx);
                                    }
                                }}
                                style={[
                                    styles.textLmd,
                                    styles.px3,
                                    styles.py1,
                                    styles.roundedSm,
                                    renderStyleItemLevelContact(getTypeItemLevelContact(it))
                                ] as any}
                            >
                                <Text>{it?.short_name}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    const itemLevelStatus3 = (item: LevelExtendModel, index: number) => {
        return (
            <View key={index} style={styles.itemContainer}>
                <Text style={[styles.textBlue600, styles.fontMedium, styles.textLmd]}>
                    {`${item?.short_name} - ${item.name}`}
                </Text>
                <View style={[styles.flexRow, styles.flexWrap, styles.mt2]}>
                    {!item?.children || item?.children?.length === 0 ? (
                        <TouchableOpacity
                            onPress={() => {
                                if (getTypeItemLevelContact(item) === 'default') {
                                    onChangeUpdateLevel(item, index);
                                }
                            }}
                            style={[
                                styles.itemButton,
                                renderStyleItemLevelContact(getTypeItemLevelContact(item)),
                            ] as any}
                        >
                            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.itemText}>
                                {`${item?.short_name} - ${item.name}`.slice(0, 40)}
                                {`${item?.short_name} - ${item.name}`.length > 40 && '...'}
                            </Text>
                            {renderTimeHistoyLevel(item)}
                        </TouchableOpacity>
                    ) : null}

                    {item?.children?.map((it, idx) => (

                        <TouchableOpacity
                            onPress={() => onChangeUpdateLevel(it, idx)}
                            style={[
                                styles.itemButton,
                                renderStyleItemLevelContact(getTypeItemLevelContact(it)),
                            ] as any}
                        >
                            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.itemText}>
                                {`${it?.short_name} - ${it.name}`.slice(0, 40)}
                                {`${it?.short_name} - ${it.name}`.length > 40 && '...'}
                            </Text>
                            {renderTimeHistoyLevel(it)}
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Stack space={2} flexWrap={"wrap"} flexDirection={"row"}>
                {tracker?.tracker?.levels?.map((item, index) => (
                    <React.Fragment key={index}>
                        {statusLevel === '1' && itemLevelStatus1(item, index)}
                        {statusLevel === '2' && itemLevelStatus2(item, index)}
                        {statusLevel === '3' && itemLevelStatus3(item, index)}
                    </React.Fragment>
                ))}
            </Stack>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    chipContainer: {
        width: '100%',
        flexWrap: 'wrap',
        flexDirection: 'row',
        paddingVertical: 8,
    },
    flexRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 8
    },
    rounded: {
        borderRadius: 4,
    },
    itemContainer: {
        marginBottom: 8,
        paddingLeft: 8,
        paddingVertical: 4,
        borderWidth: 1,
        borderColor: '#cbd5e1', // color for border-blue-100
    },
    fontMedium: {
        fontWeight: '500',
    },
    textBlue: {
        color: ColorsBase.blue[600],
    },
    clickableItem: {
        paddingHorizontal: 16,
        paddingVertical: 4,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
    },
    disabledItem: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        opacity: 0.5,
    },
    separator: {
        marginLeft: 4,
        width: 2,
        height: 26,
        borderRightWidth: 1,
        borderColor: ColorsBase.blue[200], // border-blue-200
    },
    childItem: {
        display: 'flex',
        flexDirection: 'column',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 4,
        gap: 4,
    },
    bgBlue100: {
        backgroundColor: ColorsBase.blue[100], // equivalent to bg-blue-100
    },
    textBlue600: {
        color: ColorsBase.blue[600], // text-blue-600
    },
    borderBlue100: {
        borderWidth: 1,
        borderColor: ColorsBase.blue[100], // border-blue-100
    },
    bgGray100: {
        backgroundColor: ColorsBase.gray[100], // bg-gray-100
    },
    textGray500: {
        color: ColorsBase.gray[500], // text-gray-500
    },
    textGray700: {
        color: ColorsBase.gray[700], // text-gray-700
    },
    borderGray100: {
        borderWidth: 1,
        borderColor: '#f5f5f5', // border-gray-100
    },
    bgWhite: {
        backgroundColor: '#ffffff', // bg-white
    },
    disabledCursor: {
        opacity: 0.5, // React Native không có thuộc tính cursor, nhưng bạn có thể dùng opacity để cho biết trạng thái "not-allowed"
    },

    button: {
        paddingLeft: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    roundedSm: {
        borderRadius: 4,
    },
    ml1: {
        marginLeft: 4,
    },
    gap1: {
        marginLeft: 4, // React Native không có space-x nên bạn dùng margin
    },
    borderRight: {
        width: 2,
        height: 26,
        borderRightWidth: 1,
        borderColor: '#cfe0fc',
    },
    px3: {
        paddingHorizontal: 12,
    },
    py1: {
        paddingVertical: 4,
    },
    textLmd: {
        fontSize: 16,
    },
    flexWrap: {
        flexWrap: 'wrap',
    },
    mt2: {
        marginTop: 8,
    },
    itemButton: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderRadius: 4,
        maxWidth: 260,
        overflow: 'hidden',
    },
    itemText: {
        fontSize: 16,
    },
});
