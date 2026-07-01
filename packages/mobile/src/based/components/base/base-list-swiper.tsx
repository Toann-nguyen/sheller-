import { fontStyles } from 'app-assets';
import { ListDataProvider2 } from 'core-base';
import { observer } from 'mobx-react';
import { Stack, Text, View } from 'native-base';
import React, { useMemo } from 'react';
import { ActivityIndicator, RefreshControl, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { SwipeListView } from 'react-native-swipe-list-view';

interface IProps {
    dataProvider: ListDataProvider2<any, any, any>;
    renderItem: any;
    contentContainerStyle?: StyleProp<ViewStyle> | undefined;
    titleNotData?: string;
    renderHiddenItem?: any;
    rightOpenValue: number
}
export const BaseListSwiper = observer(({rightOpenValue, renderHiddenItem, titleNotData, dataProvider, renderItem, contentContainerStyle }: IProps) => {
    useMemo(async () => {
        await dataProvider.refreshData();
    }, [dataProvider])

    const onRefresh = () => {
        if (dataProvider) dataProvider?.refreshData();
    };

    const keyExtractorBase = (item: any, index: any) => String(item.title);

    const onEndReached = async () => {
        if (dataProvider?.hasMore) dataProvider.fetchMore();
    };

    if (!dataProvider || dataProvider.total === 0) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <Text style={fontStyles.txtNormal}>{titleNotData ? titleNotData : "Không có dữ liệu"}</Text>
    </View>

    const onRowDidOpen = rowKey => {
        console.log('This row opened', rowKey);
    };

    const openRow = (rowMap, key) => {
        try {
            const row = rowMap[key];
            if (row && !row.isOpen) {
                row.manuallySwipeRow(-130);
            }
        } catch (e) {
        }
    };

    const renderItemBase = (data: { item }, rowMap) => {
        return <View style={styles.standaloneRowFront}>
            {renderItem({
                item: data.item,
            })}
        </View>
    }
    // if (dataProvider?.isRefreshing || dataProvider?.data.length > 0)
    return (
        <Stack style={{ flex: 1 }}>
            <SwipeListView
                refreshControl={<RefreshControl
                    onRefresh={onRefresh}
                    refreshing={dataProvider?.isRefreshing}
                    progressViewOffset={30}
                />}
                data={dataProvider?.data}
                // bounces={false}
                showsVerticalScrollIndicator={false}
                renderItem={renderItemBase}
                onEndReached={onEndReached}
                keyExtractor={(item, index) => {
                    return item.title;
                }}
                extraData={JSON.stringify(dataProvider?.dataGroup)}
                renderHiddenItem={renderHiddenItem}
                rightOpenValue={rightOpenValue}
                previewRowKey={'0'}
                useNativeDriver
                previewOpenValue={-40}
                previewOpenDelay={3000}
                onRowDidOpen={onRowDidOpen}
                contentContainerStyle={[{ paddingBottom: 50, }, contentContainerStyle]}
                ListFooterComponent={
                    !dataProvider?.hasMore && !dataProvider?.isRefreshing && dataProvider.total !== dataProvider.data.length ? <ActivityIndicator /> : null
                }
            />
        </Stack>
        // <FlatList
        //     style={{ minHeight: 100 }}
        //     data={dataProvider?.dataGroup}
        //     showsHorizontalScrollIndicator={false}
        //     showsVerticalScrollIndicator={false}
        //     refreshControl={refreshControl()}
        //     ListFooterComponent={
        //         !dataProvider?.hasMore && !dataProvider?.isRefreshing && dataProvider.total !== dataProvider.data.length ? <ActivityIndicator /> : null
        //     }
        //     renderItem={renderItem}
        //     keyExtractor={keyExtractorBase}
        //     onEndReached={onEndReached}
        //     contentContainerStyle={[{ paddingBottom: 50, }, contentContainerStyle]}
        // />

    )
    // else return <View />
})


const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        flex: 1,
    },
    standalone: {
        marginTop: 30,
        marginBottom: 30,
    },
    standaloneRowFront: {
        // alignItems: 'center',
        // backgroundColor: '#CCC',
        // justifyContent: 'center',
        // height: 50,
    },
    standaloneRowBack: {
        alignItems: 'center',
        backgroundColor: '#8BC645',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15,
    },
    backTextWhite: {
        color: '#FFF',
    },
    spacer: {
        height: 50,
    },
});