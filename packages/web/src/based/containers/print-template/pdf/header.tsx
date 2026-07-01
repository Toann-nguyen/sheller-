import { Image, StyleSheet, Text, View } from '@react-pdf/renderer';
import { currencyFormat } from 'core-common'; // Sử dụng currencyFormat từ core-common nếu có
import { AccountingPrintheaderType } from 'core-model';
import JsBarcode from 'jsbarcode';
import moment from 'moment';
import { useTranslation } from 'react-i18next';

// Style cho tài liệu PDF
const stylesHeader = StyleSheet.create({

    header: {
        width: '100%',
        height: 84,
        paddingLeft: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    profBackground: {
        backgroundColor: '#03703c',
    },
    whiteBackground: {
        backgroundColor: '#ffffff',
    },
    barcodeSection: {
        flexDirection: 'column',
        justifyContent: 'flex-start',
        textAlign: 'left',
    },
    codeText: {
        fontSize: 10,
        color: '#FFF'
    },
    dateText: {
        fontSize: 10,
        color: '#FFF'
    },
    totalSection: {
        width: 148,
        height: '100%',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#fff',
        backgroundColor: '#03582f'
    },
    totalText: {
        fontSize: 10,
    },
    amountText: {
        fontSize: 14,
        fontWeight: 'bold',
    },
});

export const PdfHeader = ({ data }: { data: AccountingPrintheaderType }) => {
    const [t] = useTranslation("warehouse-print-modal");

    const returnBarcode = (code) => {
        let codeFormat = code
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        JsBarcode(canvas, codeFormat, {
            format: "CODE128",
            width: 1,
            displayValue: false,
            background: "transparent",
            lineColor: "#fff",
            height: 100,
            fontOptions: '',
            font: 'monospace',
            textAlign: 'center',
            textPosition: 'bottom',
            textMargin: 2,
            fontSize: 20,
            margin: 10,
            ean128: false,
        });
        const barcode = canvas.toDataURL({
            format: 'png',
            quality: 1
        } as any);
        context!.clearRect(0, 0, canvas.width, canvas.height);
        return barcode;
    }

    return (
        <View
            style={[
                stylesHeader.header,
                stylesHeader.profBackground
            ]}
        >
            <View style={stylesHeader.barcodeSection}>
                {data?.code && <Image
                    style={{
                        height: 30
                    }}
                    src={returnBarcode(data?.code)}
                />}
                <Text style={stylesHeader.codeText}>
                    {t('code')}: {data.code}
                </Text>
                <Text style={stylesHeader.dateText}>
                    {t('create_bill')}: {moment(data.created_at).format('DD/MM/YYYY')}
                </Text>
            </View>

            {/* Section Tổng tiền */}
            <View style={stylesHeader.totalSection}>
                <Text style={stylesHeader.totalText}>
                    {t('total')} (VND)
                </Text>
                <Text style={stylesHeader.amountText}>
                    {currencyFormat(Number(data?.amount))}
                </Text>
            </View>
        </View>
    );
};
