import { Document, Font, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { convertNumberToCurrency, currencyFormat } from 'core-common'; // Sử dụng currencyFormat từ core-common nếu có
import { ReceiptPrintTemplateModal } from 'core-model';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { PdfSignature } from './signature';

import { PdfFooter } from './footer';
import { PdfHeader } from './header';
import RobotoBold from "/fonts/Roboto-Bold.ttf";
import RobotoMedium from "/fonts/Roboto-Medium.ttf";
import Roboto from "/fonts/Roboto-Regular.ttf";


Font.register({
    family: 'Roboto',
    fonts: [
        {
            src: Roboto
        },
        {
            src: RobotoBold
        },
        {
            src: RobotoMedium
        },
    ],
});

// // Đăng ký font nếu cần thiết
// Font.register({
//     family: 'Roboto',
//     src: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap'
// });

interface IPropBody {
    data: ReceiptPrintTemplateModal;
}

const stylesBody = StyleSheet.create({
    header: {
        marginBottom: 20,
        fontSize: 10,
        gap: 4,
        textAlign: 'center',
    },
    title: {
        fontSize: 10,
        fontWeight: 'medium',
    },
    subtitle: {
        fontSize: 12,
    },
    infoRow: {
        flexDirection: 'row',
        fontSize: 10,
        justifyContent: 'space-between',
    },
    amountRow: {
        flexDirection: 'row',
        fontSize: 10,
        justifyContent: 'space-between',
    },
    date: {
        textAlign: 'right',
        marginTop: 20,
        fontSize: 10,
    },
    reference: {
        fontSize: 10,
    },
    footer: {
        marginTop: 30,
        fontSize: 10,
        gap: 2
    },
    spaceBetween: {
        fontSize: 10,
        gap: 2
    },
});

const PdfBodyContent = ({ data }: IPropBody) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });

    return (
        <View
            style={{
                padding: 20,
            }}
        >
            {/* Header */}
            <View style={[stylesBody.infoRow, { justifyContent: 'flex-end', marginBottom: 56 }]}>
                <Text>{t('template_number')}: 01 - TT</Text>
            </View>

            {/* Title */}
            <View style={[stylesBody.header]}>
                <Text style={stylesBody.title}>{t("receipt_bill").toUpperCase()}</Text>
                <Text>{t("date")} {moment(data?.created_at).date()} {t("month")} {moment(data?.created_at).month() + 1} {t("year")} {moment(data?.created_at).year()}</Text>
            </View>

            {/* Payer Information */}
            <View style={stylesBody.spaceBetween}>
                <Text>{t("name_of_the_payer")}: {data?.payer_name}</Text>
                <Text>{t("address")}: {`${data?.payer_address || ""}, ${data?.ward || ""}, ${data?.district || ""}, ${data?.province || ""}`}</Text>
                <Text>{t("reason_for_payment")}: <Text style={{ fontWeight: 'medium' }}>{data?.reason}</Text></Text>
                <View style={stylesBody.amountRow}>
                    <Text>{t("monney_count")}: {currencyFormat(Number(data?.amount))}</Text>
                    <Text>({t("written_in_letters")}): <Text>{convertNumberToCurrency(Math.round(Number(data?.amount)))}</Text></Text>
                </View>
                <View style={stylesBody.reference}>
                    {/* Reference Information */}
                    {data?.order?.code && (
                        <Text>{t("reference")}: <Text style={{ fontWeight: 'medium' }}>{t("order")} {data?.order?.code}</Text></Text>
                    )}
                    {data?.contract?.contract_number && (
                        <Text>{t("reference")}: <Text style={{ fontWeight: 'medium' }}>{t("contract")} {data?.contract?.contract_number}</Text></Text>
                    )}
                </View>
            </View>

            {/* Date and date */}
            <View style={stylesBody.date}>
                <Text>{t("date")} {moment(data?.created_at).date()} {t("month")} {moment(data?.created_at).month() + 1} {t("year")} {moment(data?.created_at).year()}</Text>
            </View>
            <PdfSignature />

            {/* Footer Information */}
            <View style={stylesBody.footer}>
                <Text>{t("create_by")}: {data?.created_by?.fullname}</Text>
                {data?.payment_method && <Text>{t("payment_method")}: {data?.payment_method?.name}</Text>}
                {data?.money_account?.number && <Text>{t("money_account")}: {data?.money_account?.number}</Text>}
                {data?.money_account?.bank_name && <Text>{t("beneficiary_bank")}: {data?.money_account?.bank_name}</Text>}
            </View>
        </View>
    );
};

interface IProps {
    data: ReceiptPrintTemplateModal
}

// A4 size in points
const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;

export const PDfDownloadReceiptTemplate = ({ data }: IProps) => {
    return (
        <Document>
            <Page style={{
                margin: 0,
                fontFamily: 'Roboto',
                paddingBottom: 100
            }}
                dpi={72}
                size={{ width: A4_WIDTH, height: A4_HEIGHT }}
            >
                <PdfHeader data={data.header!} />
                <PdfBodyContent data={data} />
                <PdfFooter data={data.footer!} />
            </Page>
        </Document>
    )
}


