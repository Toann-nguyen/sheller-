import { Colors, fontStyles } from 'app-assets';
import { currencyFormat, DV_WIDTH } from 'app-common';
import { Default } from 'app-component';
import { useStores } from 'app-store';
import { dataDateRangeFilter, hitSlop, TYPE_DATE } from 'core-assets';
import { StatisticsAPI } from 'core-server';
import {
  BarChart,
  PieChart
} from 'echarts/charts';
import {
  GridComponent, LegendComponent, TitleComponent,
  TooltipComponent
} from 'echarts/components';
import * as echarts from 'echarts/core';
import { EChartsOption } from 'echarts/types/dist/shared';
import { observer } from "mobx-react";
import moment from 'moment';
import { Row, ScrollView, Stack, Text, View } from "native-base";
import * as React from 'react';
import { TouchableOpacity } from 'react-native';
import Icon from "react-native-vector-icons/Ionicons";
import SvgChart, { SVGRenderer } from 'wrn-echarts/lib/module/svgChart';
import { ModalDateFilter } from '../../../containers/home/modal-date-filter';
import styles from "./styles/menu-report";
echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  SVGRenderer,
  // ...
  BarChart,
  PieChart
])

let optionDoanhThu: EChartsOption = {
  legend: {
    // Try 'horizontal'
    orient: 'horizontal',
    top: 'bottom',
    align: 'auto',
  },
  tooltip: {
    textStyle: { fontSize: 10, },
    trigger: 'axis',
    axisPointer: {
      // Use axis to trigger tooltip
      type: 'shadow' // 'shadow' as default; can also be 'line' or 'shadow'
    },
  },
  xAxis: {
    type: 'category',
    axisLabel: {
      rotate: 0,
      fontSize: 8,
    },
    data: [],
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      rotate: 30,
      fontSize: 8,
    },
  },
  grid: { left: 65, top: 40, bottom: 60, right: 10, },
  series: []
};

interface IProps {
  navigation: any
}
export const ReportRevenueScreen = observer(({ }: IProps) => {
  const svgRef = React.useRef<any>(null);
  const modalRef = React.useRef<any>(null)
  const { uiStore } = useStores();
  let [fromDate, setFromDate] = React.useState<number>(moment().startOf('month').valueOf());
  let [toDate, setToDate] = React.useState<number>(moment().endOf('month').valueOf());
  let [type, setType] = React.useState<TYPE_DATE>(TYPE_DATE.IN_MONTH);
  let [data, setData] = React.useState<any>([]);
  let [dataTop, setDataTop] = React.useState<any>([]);

  React.useMemo(async () => {
    let startDate = moment(fromDate).format('YYYY-MM-DD')
    let endDate = moment(toDate).format('YYYY-MM-DD')
    uiStore.showLoading();
    const res = await StatisticsAPI.reportRevenue(startDate, endDate);
    uiStore.hideLoading();
    let dataTemp: any = [];
    if (res.Status) {
      dataTemp = res.Data.data;
    }

    dataTemp.sort((a, b) => { return parseInt(b.value_total) - parseInt(a.value_total) })
    let newList: any = [];
    let newList1: any = [];
    Object.assign(newList, dataTemp)
    Object.assign(newList1, dataTemp)
    let lstTOP = newList.splice(0, 4);
    let lstTemp = newList1.splice(4, newList1.length);
    let doanhThuTB: number = lstTemp.map(x => parseInt(x.value_total)).reduce((partialSum, a) => partialSum + a) / lstTemp.length;
    let daThuTB: number = lstTemp.map(x => parseInt(x.bill_amount)).reduce((partialSum, a) => partialSum + a) / lstTemp.length;
    let discountTB: number = lstTemp.map(x => parseInt(x.discount_amount || 0)).reduce((partialSum, a) => partialSum + a) / lstTemp.length;

    let dataMenu = lstTOP.map(x => { return { value: x.created_by_name } });
    optionDoanhThu.xAxis = {
      type: 'category',
      axisLabel: {
        rotate: 30,
        fontSize: 8,
      },
      data: [...dataMenu, "Trung bình"],
    }
    let serieValueTotal = {
      type: 'bar',
      stack: 'total',
      name: "Doanh thu",
      data: [...lstTOP.map(x => parseInt(x.value_total)), Math.round(doanhThuTB)],
      color: [Colors.primary[1]]
    }
    let serieBillAmount = {
      type: 'bar',
      stack: 'total',
      name: "Đã thu",
      data: [...lstTOP.map(x => parseInt(x.bill_amount)), Math.round(daThuTB)],
      color: [Colors.semantic[5]]

    }
    let serieDebt = {
      type: 'bar',
      stack: 'total',
      name: "Còn nợ",
      data: [...lstTOP.map(x => parseInt(x.value_total) - parseInt(x.bill_amount)), Math.round(doanhThuTB - daThuTB)],
      color: [Colors.semantic[1]]
    }
    let serieDiscount = {
      type: 'bar',
      stack: 'total',
      name: "Chiết khấu",
      data: [...lstTOP.map(x => (x.discount_amount ? parseInt(x.discount_amount) : 0)), parseInt(discountTB.toString())],
      color: [Colors.semantic[3]]
    }
    optionDoanhThu.series = [serieBillAmount, serieDebt, serieDiscount] as any;

    let chart2: any;
    if (svgRef.current) {
      chart2 = echarts.init(svgRef.current, 'light', {
        renderer: 'svg',
        width: DV_WIDTH,
        height: DV_WIDTH,
      });
      chart2.setOption(optionDoanhThu);
    }
    setData(dataTemp);
    setDataTop(lstTOP)
    return () => chart2?.dispose()

  }, [fromDate, toDate])

  const onCallBack = (from, to, type) => {
    setFromDate(from)
    setToDate(to)
    setType(type)
  }

  return (
    <View style={styles.container}>
      <Default
        leftButton
        renderTitle={() => <Stack alignItems={"center"}>
          <Text style={fontStyles.titleLarge}>Báo cáo doanh thu</Text>
          <Text style={fontStyles.sub}>{type ? dataDateRangeFilter.find(x => x.type === type)?.name : `${moment(fromDate).format('DD/MM/YYYY')} - ${moment(toDate).format('DD/MM/YYYY')}`}</Text>
        </Stack>}
        rightButton={() => <TouchableOpacity hitSlop={hitSlop}
          onPress={() => modalRef.current.open()}
        >
          <Icon name='ios-settings-outline' size={20} color={Colors.primary[1]} />
        </TouchableOpacity>
        }
      />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 200 }}>
        <SvgChart ref={svgRef} />
        <Stack alignItems={"center"} px={3} mt={2}>
          <Text style={[fontStyles.sub, { textAlign: 'center' }]}>Top {dataTop?.length} nhân viên đạt doanh thu cao nhất và doanh thu trung bình còn lại (đơn vị: VNĐ)</Text>
        </Stack>
        <Row mt={8}>
          <Stack space={2}>
            <Row>
              <Text style={fontStyles.subBlack} width={10} textAlign="center">STT</Text>
              <Text style={fontStyles.subBlack} width={150} textAlign="left">Nhân viên</Text>
            </Row>
            {data.map((item, index) =>
              <Row key={index} h={8}>
                <Text style={fontStyles.sub} width={10} textAlign="center">{index + 1}</Text>
                <Text style={fontStyles.sub} width={150} textAlign="left">{item.created_by_name}</Text>
              </Row>
            )}
          </Stack>
          <ScrollView horizontal contentContainerStyle={{ paddingBottom: 20, paddingRight: 500 }}>
            <Stack space={2}>
              <Row width={DV_WIDTH}>
                <Text style={fontStyles.subBlack} textAlign="center" width={120}>ARPU - Doanh thu/L8</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={60}>SL đơn</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={150}>Tổng thu theo giá bán (VNĐ)</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={120}>Chiết khấu (VNĐ)</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={120}>Đã thu (VNĐ)</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={120}>Còn nợ (VNĐ)</Text>
                <Text style={fontStyles.subBlack} textAlign="center" width={150}>Doanh thu (VNĐ)</Text>
              </Row>
              {data.map((item, index) =>
                <Row key={index} width={DV_WIDTH} h={8}>
                  <Text style={fontStyles.sub} width={120} textAlign="center">{currencyFormat(parseInt(String(parseInt(item.value_total) / item.total_order)))}</Text>
                  <Text style={fontStyles.sub} width={60} textAlign="center">{currencyFormat(item.total_order)}</Text>
                  <Text style={fontStyles.sub} width={150} textAlign="center">{currencyFormat(parseInt(item.value_total))}</Text>
                  <Text style={fontStyles.sub} width={120} textAlign="center">{currencyFormat(parseInt(item.discount_amount || 0))}</Text>
                  <Text style={fontStyles.sub} width={120} textAlign="center">{currencyFormat(item.bill_amount)}</Text>
                  <Text style={fontStyles.sub} width={120} textAlign="center">{currencyFormat(parseInt(item.value_total) - item.bill_amount)}</Text>
                  <Text style={fontStyles.sub} width={150} textAlign="center">{currencyFormat(parseInt(item.average_revenue))}</Text>
                </Row>
              )}
            </Stack>
          </ScrollView>
        </Row>
      </ScrollView>
      <ModalDateFilter ref={modalRef} callBack={onCallBack} dateType={type} />
    </View>
  );
})