import {
    Document,
    Font,
    Image,
    Page,
    StyleSheet,
    Text,
    View
} from '@react-pdf/renderer';
import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from 'core-common';
import { ProductQuotePrintTemplate } from 'core-model';
import { ProductInQuotationSheet } from 'core-server';
import JsBarcode from 'jsbarcode';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import RobotoBold from "/fonts/Roboto-Bold.ttf";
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
    ],
});
let SUBSTRING = "Bản sao của"

function removeSubstring(text, substring) {
    // Use a regular expression to remove all occurrences of the substring and whitespace
    const regex = new RegExp(substring.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&'), 'g');
    return text.replace(regex, '').trim();
}

const Header = ({ data, tranlate }) => {
    const returnBarcode = (code) => {
        let codeFormat = removeSubstring(code, SUBSTRING)
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        JsBarcode(canvas, codeFormat, {
            format: "CODE128",
            width: 3,
            displayValue: false,
            background: "transparent",
            lineColor: data?.is_profresinal ? "#fff" : "#000",
        });
        const barcode = canvas.toDataURL({
            format: 'png',
            quality: 1
        } as any);
        context!.clearRect(0, 0, canvas.width, canvas.height);
        return barcode;
    }

    return (
        <View fixed
            style={{
                width: "100%",
                height: 84,
                paddingBottom: 12,
                display: "flex",
                flexDirection: "row",
            }}
        >
            <View style={{
                width: "100%",
                height: "100%",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingHorizontal: 32,
                backgroundColor: data?.is_profresinal ? "#03703C" : "transparent",
            }}>
                <View>
                    <Text
                        style={{
                            fontFamily: "Roboto",
                            color: data?.is_profresinal ? "#fff" : "#000",
                            fontSize: 20,
                            fontWeight: "medium",
                        }}
                    >
                        {`BÁO GIÁ`}
                    </Text>
                </View>
                <View
                    style={{
                        flexDirection: "column"
                    }}
                >
                    {data?.code && <Image
                        style={{
                            height: 30
                        }}
                        src={returnBarcode(data?.code)}
                    />}
                    <Text
                        style={{ fontSize: 10, color: data?.is_profresinal ? "#fff" : "#000" }}
                    >
                        {tranlate("code")} : {removeSubstring(data?.code, SUBSTRING)}
                    </Text>
                </View>
            </View>
            <View style={{
                minWidth: 148,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: data?.is_profresinal ? "#03582F" : "transparent",
            }}>
                <Text
                    style={{ fontSize: 10, color: data?.is_profresinal ? "#fff" : "#000" }}
                >
                    {tranlate("total")} ({CURRENCY_MONEY.VND})
                </Text>
                <Text
                    style={{ fontSize: 16, fontWeight: "medium", color: data?.is_profresinal ? "#fff" : "#000" }}
                >
                    {currencyFormat(data?.totalProductPaymentWithShipping) || 0}
                </Text>
            </View>
        </View>
    )
}

const Footer = ({ data, tranlate }: { data: ProductQuotePrintTemplate, tranlate: any }) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");

    return (
        <View fixed
            style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: "100%",
                height: 84,
                backgroundColor: "white",
                borderTopWidth: 1,
                borderTopColor: "#EEEEEE",
                paddingVertical: 12,
                paddingHorizontal: 12,
                display: "flex",
                flexDirection: "row",
            }}
        >
            <View style={{
                width: "100%",
                height: "100%",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
            }}>
                <View
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "75%",
                    }}
                >
                    <View
                        style={{
                            width: 90,
                            height: 46,
                            fontSize: 10,
                            justifyContent: "center",
                            alignItems: "center",
                            display: "flex",
                        }}
                    >
                        {data?.logoUrl ? <Image src={data?.logoUrl}
                            style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                            : ""}
                    </View>
                    <View style={
                        {
                            display: "flex",
                            flexDirection: "column",
                            marginLeft: 12,
                            columnGap: 4,

                        }
                    }>
                        <Text style={{ fontSize: 12, }}>{data.infoCompany?.name}</Text>
                        <Text style={{ color: "#333333", fontSize: 10, }}>{data.infoCompany?.address} {data.infoCompany?.ward} {data.infoCompany?.district} {data.infoCompany?.province}</Text>
                    </View>
                </View>
                <View
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        width: "25%",
                        fontSize: 7,
                    }}
                >
                    {data?.logoUrl
                        ? <Image
                            src={data.system_publisher_logo}
                            style={{ width: 53, height: 16 }}
                        />
                        : ""}

                    <Text
                        style={{
                            color: "#757575"
                        }}
                    >{"Phát hành bởi phần mềm INFINITLAB"}</Text>
                </View>

            </View>
        </View>
    )
}

const CustomerInfor = ({ data }: { data: ProductQuotePrintTemplate }) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    return (
        <View
            style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                marginBottom: 16,
                fontSize: 10,
            }}
        >
            {data?.quote_recipent && <View>
                <Text>{t("customer")}:</Text>
                <Text style={{
                    fontWeight: "bold",
                }}>{data?.quote_recipent?.name} {data?.is_phone_number && data?.quote_recipent?.phoneNumber}</Text>
                <Text>{data?.quote_recipent?.address}</Text>
            </View>}

            {data?.enterprice && <View>
                <Text>{t("enterprise")}:</Text>
                <Text
                    style={{
                        fontWeight: "bold",
                    }}
                >{data?.enterprice?.name} {data?.enterprice?.phone_number}</Text>
                <Text>{data?.enterprice?.address} {data?.enterprice?.ward} {data?.enterprice?.district} {data?.enterprice?.province}</Text>
            </View>}

        </View>
    )
}

const TableHeader = ({ data, tranlate }) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");

    return (
        <View style={styles.tableRow}>
            <View style={styles.tableCellStt}>
                <Text>STT</Text>
            </View>
            <View style={styles.tableCellProduct}>
                <Text>{tranlate("product")}</Text>
            </View>
            <View style={styles.tableCellWrap}>
                <View style={styles.tableCellQuantity}>
                    <Text>{tranlate("quantity")}</Text>
                </View>
                <View style={styles.tableCellUnit}>
                    <Text>{tranlate("unit")}</Text>
                </View>
                <View style={styles.tableCellPrice}>
                    <Text>{tranlate("price")}</Text>
                </View>
                <View style={styles.tableCellTotal}>
                    <Text >{tranlate("total")}</Text>
                </View>
            </View>
        </View>
    )
}

const TableCotent = ({ data, tranlate }) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");

    return (
        <>
            {data?.product_list?.map((item: ProductInQuotationSheet, index) => (
                <View style={styles.tableRowContent} key={index}>
                    <View style={styles.tableCellStt}>
                        <Text>{index + 1}</Text>
                    </View>
                    <View style={styles.tableCellProductContent}>
                        <View style={{
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                            padding: 4,
                        }}>
                            <View>
                                <Text>{item.name}</Text>
                            </View>
                            <View>
                                <Text>{item.sku}</Text>
                            </View>
                            <View>
                                <Text>{item.barcode}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                    }}>
                        {item.expected_quantity.map((el, index) => (
                            <View
                                key={index}
                                style={{
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "row",
                                    borderStyle: "solid",
                                    borderBottomWidth: index === item.expected_quantity.length - 1 ? 0 : 1,
                                }}>
                                <View style={styles.tableCellQuantity}>
                                    <Text>{el.quantity}</Text>
                                </View>
                                <View style={styles.tableCellUnit}>
                                    <Text>{el.unit?.name}</Text>
                                </View>
                                <View style={styles.tableCellPrice}>
                                    <Text>{currencyFormat(el.price)}</Text>
                                </View>
                                <View style={styles.tableCellTotal}>
                                    <Text>{currencyFormat(el.totalAmount)}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>
            ))}
        </>
    )
}

const TotalValueComponent = ({ data, tranlate }) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");

    return (
        <View style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            marginVertical: 16,
            gap: 4
        }}>
            <View
                style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    width: "50%",
                    fontSize: 10,
                }}
            >
                <Text style={{ width: "50%" }}>{tranlate("total_amount")}</Text>
                <Text style={{ width: "50%", textAlign: "right" }}>{currencyFormat(data?.totalProductAmount) || 0}</Text>
            </View>
            {data?.is_tax && <View
                style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    width: "50%",
                    fontSize: 10,
                }}
            >
                <Text style={{ width: "50%" }}>{tranlate("total_tax")}</Text>
                <Text style={{ width: "50%", textAlign: "right" }}>{currencyFormat(data?.totalProductTax) || 0}</Text>
            </View>}
            <View
                style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    width: "50%",
                    fontSize: 10,
                }}
            >
                <Text style={{ width: "50%" }}>{tranlate("shipping_fee")}</Text>
                <Text style={{ width: "50%", textAlign: "right" }} >{currencyFormat(data?.shipping_fee) || 0}</Text>
            </View>
            <View style={{
                height: 1,
                width: "50%", backgroundColor: "black",
            }}>.</View>
            <View
                style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    width: "50%",
                    fontSize: 10,
                }}
            >
                <Text style={{ width: "50%" }}>{tranlate("total")}</Text>
                <Text style={{ width: "50%", textAlign: "right" }}>{currencyFormat(data?.totalProductPaymentWithShipping) || 0}</Text>
            </View>
        </View>
    )
}


const TableProduct = ({ data, tranlate }) => {
    return (
        <View style={styles.table}>
            <TableHeader data={data} tranlate={tranlate} />
            <TableCotent data={data} tranlate={tranlate} />
            <TotalValueComponent data={data} tranlate={tranlate} />
        </View>
    )

}

const Signature = ({ data, tranlate }) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    return (
        <View
            style={{
                width: "100%",
                height: 156,
                display: "flex",
                flexDirection: "column",
                marginBottom: 32,
                fontSize: 10,
            }}
        >
            <View
                style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "flex-end",
                    marginBottom: 16,
                }}
            >
                <Text>
                    {tranlate('date')} {moment(data.created_at).format('DD')} {tranlate('month')} {moment(data.created_at).format('MM')} {tranlate('year')} {moment(data.created_at).format('YYYY')}
                </Text>
            </View>

            <View
                style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 16,
                }}>
                <View
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: "25%",
                    }}>
                    <Text>{tranlate('director')}</Text>
                    <Text>({tranlate('signature_desc')})</Text>
                </View>
                {data?.is_accountant &&
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            width: "25%",
                        }}>
                        <Text>{tranlate('accountant')}</Text>
                        <Text>({tranlate('signature_desc')})</Text>
                    </View>
                }
                {data?.is_storekeeper &&
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            width: "25%",
                        }}>
                        <Text>{tranlate('warehouse_manager')}</Text>
                        <Text>({tranlate('signature_desc')})</Text>
                    </View>
                }
                {data?.is_creator &&
                    <View
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            width: "25%",
                        }}>
                        <Text>{tranlate('created_by')}</Text>
                        <Text>({tranlate('signature_desc')})</Text>
                    </View>
                }
            </View>
        </View>
    )
}

const BodyContent = ({ data, tranlate }) => {

    return (
        <View
            style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                padding: 32,
            }}
        >
            <CustomerInfor data={data} />
            <TableProduct data={data} tranlate={tranlate} />
            <Signature data={data} tranlate={tranlate} />
        </View>
    )
}

interface IProps {
    data: any
    tranlate: any
}

export const ProductQuote = ({ data, tranlate }: IProps) => {
    return (
        <Document>
            <Page style={styles.body} size={'A4'}>
                <Header data={data} tranlate={tranlate} />
                <BodyContent data={data} tranlate={tranlate} />
                {data?.is_display_footer && <Footer data={data} tranlate={tranlate} />}
            </Page>
        </Document>
    )
}


const styles = StyleSheet.create({
    body: {
        margin: 0,
        fontFamily: 'Roboto',
        paddingBottom: 100
    },
    table: {
        height: "auto",
        flexDirection: "column",
        display: "flex",
    },
    tableRow: {
        display: "flex",
        flexDirection: "row",
        width: "100%",
        height: "32px",
        borderStyle: "solid",
        borderWidth: 1,
        borderColor: "black",
        fontSize: 10,
    },
    tableRowContent: {
        display: "flex",
        flexDirection: "row",
        width: "100%",
        height: "auto",
        borderStyle: "solid",
        borderBottom: 1,
        borderRight: 1,
        borderLeft: 1,
        borderColor: "black",
        fontSize: 10,
    },
    tableCellStt: {
        width: "10%",
        display: "flex",
        justifyContent: "center",
        borderStyle: "solid",
        alignItems: "center",
        borderRightWidth: 1,
        borderRightColor: "black",
    },
    tableCellProduct: {
        width: "20%",
        display: "flex",
        justifyContent: "center",
        borderStyle: "solid",
        alignItems: "center",
        borderRightWidth: 1,
        borderRightColor: "black",
    },
    tableCellProductContent: {
        width: "20%",
        rowGap: 4,
        borderStyle: "solid",
        alignItems: "flex-start",
        height: "auto",
        display: "flex",
        flexDirection: "column",
        borderRightWidth: 1,
        borderRightColor: "black",
    },
    tableCellQuantity: {
        flex: 1,
        display: "flex",
        justifyContent: "center",
        borderStyle: "solid",
        alignItems: "center",
        borderRightWidth: 1,
        borderRightColor: "black",
    },
    tableCellUnit: {
        flex: 1,
        display: "flex",
        justifyContent: "center",
        borderStyle: "solid",
        alignItems: "center",
        borderRightWidth: 1,
        borderRightColor: "black",
    },
    tableCellPrice: {
        flex: 2,
        display: "flex",
        justifyContent: "center",
        borderStyle: "solid",
        alignItems: "center",
        borderRightWidth: 1,
        borderRightColor: "black",
    },
    tableCellTotal: {
        fontFamily: "Roboto",
        flex: 2,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },
    tableCellWrap: {
        flex: 1,
        display: "flex",
        flexDirection: "row",
    }
});



