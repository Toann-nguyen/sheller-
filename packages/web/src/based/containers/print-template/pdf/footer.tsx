import { Image, Text, View } from '@react-pdf/renderer';
import { AccountingPrintFooterType } from 'core-model';
import { useTranslation } from 'react-i18next';

export const PdfFooter = ({ data }: { data: AccountingPrintFooterType }) => {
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
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain"
                            }} />
                            : ""}
                    </View>
                    <View style={
                        {
                            display: "flex",
                            flexDirection: "column",
                            marginLeft: 12,
                            fontSize: 10,
                        }
                    }>
                        <Text style={{
                            fontSize: 10,
                            fontWeight: "medium"
                        }}>{data.infoCompany?.name}</Text>
                        <Text style={{ fontSize: 8 }}
                        >{data.infoCompany?.address} {data.infoCompany?.ward} {data.infoCompany?.district} {data.infoCompany?.province}</Text>
                    </View>
                </View>
                <View
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        width: "25%",
                        gap: 8,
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
                    >{t('released_by_ores_software')}</Text>
                </View>
            </View>
        </View>
    )
}