import { currencyFormat } from 'app-common';
import { CURRENCY_MONEY } from 'core-assets';
import { BillType, InCommingPlanModel } from 'core-model';
import { observer } from 'mobx-react';
import moment from 'moment';
import { Row, Stack } from 'native-base';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface ItemProps {
    item: InCommingPlanModel;
}

export const ItemInComePlan = observer(({ item }: ItemProps) => {

    const renderStatus = () => {
        if (item.status === BillType.NOT_YET_DONE) {
            return (
                <View style={[styles.statusContainer, { backgroundColor: '#FEF3C7' }]}>
                    <Text style={[styles.statusText, { color: '#F59E0B' }]}>Chưa thu</Text>
                </View>
            );
        }
        if (item.status === BillType.OVERDUE) {
            return (
                <View style={[styles.statusContainer, { backgroundColor: '#FECACA' }]}>
                    <Text style={[styles.statusText, { color: '#EF4444' }]}>Sắp đến hạn và quá hạn</Text>
                </View>
            );
        }
        if (item.status === BillType.RECONCILIATION) {
            return (
                <View style={[styles.statusContainer, { backgroundColor: '#DBEAFE' }]}>
                    <Text style={[styles.statusText, { color: '#3B82F6' }]}>Đối soát</Text>
                </View>
            );
        }
        if (item.status === BillType.RECONFIRM) {
            return (
                <View style={[styles.statusContainer, { backgroundColor: '#EDE9FE' }]}>
                    <Text style={[styles.statusText, { color: '#8B5CF6' }]}>Xác minh lại</Text>
                </View>
            );
        }
        if (item.status === BillType.FAIL) {
            return (
                <View style={[styles.statusContainer, { backgroundColor: '#FFEDD5' }]}>
                    <Text style={[styles.statusText, { color: '#FB923C' }]}>Thất bại</Text>
                </View>
            );
        }
        if (item.status === BillType.DONE) {
            return (
                <View style={[styles.statusContainer, { backgroundColor: '#D1FAE5' }]}>
                    <Text style={[styles.statusText, { color: '#10B981' }]}>Hoàn thành</Text>
                </View>
            );
        }

        return null;
    }

    const renderOverdue = () => {
        let numDays = 0;
        if (item.status === BillType.DONE) {
            numDays = moment(item.payment_duedate).diff(moment(item.finish_day), 'days');
        } else {
            numDays = moment(item.payment_duedate).diff(moment(), 'days');
        }

        if (numDays < 0) {
            return <Text style={{ color: 'red' }}>{Math.abs(numDays)} Ngày</Text>;
        }

        return <Text>{0} Ngày</Text>;
    }

    return (
        <Row borderBottomWidth={1} borderBottomColor={"gray.100"} alignItems={"center"} py={2} justifyContent={"space-between"} px={3}>
            <Stack space={1} style={styles.container}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text>Quá hạn: </Text>
                    {renderOverdue()}
                </View>
                <View >
                    <Text>
                        Hạn thu: {item.payment_duedate ? moment(item.payment_duedate).format("DD/MM/YYYY") : undefined}
                    </Text>
                </View>
                <View style={styles.flex1}>
                    <Text>
                        Ngày hoàn thành: {item.finish_day ? moment(item.finish_day).format("DD/MM/YYYY") : undefined}
                    </Text>
                </View>
                <View style={styles.flex1}>
                    <Text>Số tiền thu: {currencyFormat(Number(item.amount))} {CURRENCY_MONEY.VND}</Text>
                </View>
            </Stack>
            <View style={styles.flex1}>{renderStatus()}</View>
        </Row>
    );
});

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        justifyContent: "flex-start",
        alignItems: 'flex-start',
    },
    flex1: {
    },
    statusContainer: {
        paddingHorizontal: 8,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statusText: {
        fontSize: 14,
    },
});
