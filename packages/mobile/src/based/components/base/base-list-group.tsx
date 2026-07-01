import { fontStyles } from 'app-assets';
import { ListDataProvider2 } from 'core-base';
import { observer } from 'mobx-react';
import React, { useMemo } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleProp, Text, View, ViewStyle } from 'react-native';

interface IProps {
    dataProvider: ListDataProvider2<any, any, any>;
    renderItem: any;
    contentContainerStyle?: StyleProp<ViewStyle> | undefined;
    titleNotData?: string;
}
export const BaseListGroup = observer(({ titleNotData, dataProvider, renderItem, contentContainerStyle }: IProps) => {
    useMemo(async () => {
        await dataProvider.refreshData();
    }, [dataProvider])

    const onRefresh = () => {
        if (dataProvider) dataProvider?.refreshData();
    };
    const refreshControl = () => {
        return (
            <RefreshControl
                onRefresh={onRefresh}
                refreshing={dataProvider?.isRefreshing}
                progressViewOffset={30}
            />
        );
    }

    const keyExtractorBase = (item: any, index: any) => String(item.title);

    const onEndReached = async () => {
        if (dataProvider?.hasMore) dataProvider.fetchMore();
    };

    if (!dataProvider || dataProvider.total === 0) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <Text style={fontStyles.txtNormal}>{titleNotData ? titleNotData : "Không có dữ liệu"}</Text>
    </View>

    if (dataProvider?.isRefreshing || dataProvider?.data.length > 0)
        return (
            <FlatList
                style={{ minHeight: 100 }}
                data={dataProvider?.dataGroup}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                refreshControl={refreshControl()}
                ListFooterComponent={
                    !dataProvider?.hasMore && !dataProvider?.isRefreshing && dataProvider.total !== dataProvider.data.length ? <ActivityIndicator /> : null
                }
                renderItem={renderItem}
                keyExtractor={keyExtractorBase}
                onEndReached={onEndReached}
                contentContainerStyle={[{ paddingBottom: 50, }, contentContainerStyle]}
            />
        )
    else return <View />
})