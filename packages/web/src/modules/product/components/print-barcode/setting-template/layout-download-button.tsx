import {
    Document,
    Font,
    Image,
    Page,
    pdf,
    Text,
    View
} from '@react-pdf/renderer';
import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from 'core-common';
import { usePrintBarCodeProduct } from 'core-modules';
import { PAPER_SIZE } from 'core-server';
import { saveAs } from 'file-saver';
import JsBarcode from 'jsbarcode';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import { hideLoading, showLoading } from 'web-common';
import { IconBase, Toast } from 'web-components';
import FontTobotoBlack from "/fonts/Roboto-Regular.ttf";

Font.register({
    family: 'Roboto',
    fonts: [
        {
            src: FontTobotoBlack
        },
    ],
});

interface IDocummentProps {
    dataPrint: Map<number, any[]>
    type: PAPER_SIZE
}

export const DocumentPdf = ({ dataPrint, type }: IDocummentProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'print_barcode_product' });

    return (
        <Document>
            {
                type == PAPER_SIZE.TEMPALTE_2_OPTION_1 &&
                Array.from({ length: dataPrint.size }, (_, i) => (
                    <Page key={i} size={{ width: 272, height: 83 }}>
                        <View style={{
                            flex: "1",
                            flexDirection: "row",
                            flexWrap: "wrap",
                        }}>
                            {dataPrint.get(i)?.map((item, index) => (
                                <View key={index} style={{
                                    flexDirection: "column",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    aspectRatio: "72/22",
                                    width: "136px",
                                    height: "83px",
                                }}>
                                    <Text
                                        style={{
                                            textAlign: "center",
                                            maxHeight: "20px",
                                            width: "136px",
                                            fontFamily: 'Roboto',
                                            fontSize: "8px",
                                            paddingHorizontal: "4px"

                                        }}
                                    >{item.name}</Text>
                                    <Image
                                        style={{
                                            height: "40px",
                                            width: "136px",
                                            paddingHorizontal: "2px"
                                        }}
                                        src={item?.url} />
                                    {item?.showBarCodeText && <Text style={{
                                        fontFamily: 'Roboto',
                                        fontSize: "8px",
                                    }}>{item.barcode}</Text>}
                                    {item.price && <Text
                                        style={{
                                            fontFamily: 'Roboto',
                                            fontSize: "14px",
                                        }}
                                    >
                                        {currencyFormat(item.price)} {CURRENCY_MONEY.VND}
                                    </Text>}
                                </View>
                            ))}
                        </View>
                    </Page>
                ))
            }
            {/* {
                dataPrint && dataPrint[0]?.paperSize == PAPER_SIZE.TEMPALTE_2_OPTION_2 &&
                <Page size={{ width: 280, height: 83 }}>
                    <View style={{
                        flex: "1",
                        flexDirection: "row",
                        flexWrap: "wrap",
                    }}>
                        {dataPrint.map((item, index) => (
                            <View key={index} style={{
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                                aspectRatio: "74/22",
                                width: "140px",
                                height: "83px",
                            }}>
                                <Text
                                    style={{
                                        textAlign: "center",
                                        maxHeight: "20px",
                                        width: "140px",
                                        fontFamily: 'Roboto',
                                        fontSize: "8px",
                                        paddingHorizontal: "4px"

                                    }}
                                >{item.name}</Text>
                                <Image
                                    style={{
                                        height: "40px",
                                        width: "140px",
                                        paddingHorizontal: "2px"
                                    }}
                                    src={"/images/logo2.png"} />
                                {item?.showBarCodeText && <Text style={{
                                    fontFamily: 'Roboto',
                                    fontSize: "8px",
                                }}>{item.barcode}</Text>}
                                {item.price && <Text
                                    style={{
                                        fontFamily: 'Roboto',
                                        fontSize: "14px",
                                    }}
                                >
                                    {currencyFormat(item.price)} {CURRENCY_MONEY.VND}
                                </Text>}
                            </View>
                        ))}
                    </View>
                </Page>
            }
            {
                dataPrint && dataPrint[0]?.paperSize == PAPER_SIZE.TEMPALTE_3_OPTION_1 &&
                <Page size={{ width: 396, height: 83 }}>
                    <View style={{
                        flex: "1",
                        flexDirection: "row",
                        flexWrap: "wrap",
                    }}>
                        {dataPrint.map((item, index) => (
                            <View key={index} style={{
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                                aspectRatio: "35/22",
                                width: "132px",
                                height: "83px",
                            }}>
                                <Text
                                    style={{
                                        textAlign: "center",
                                        maxHeight: "20px",
                                        width: "132px",
                                        fontFamily: 'Roboto',
                                        fontSize: "8px",
                                        paddingHorizontal: "4px"

                                    }}
                                >{item.name}</Text>
                                <Image
                                    style={{
                                        height: "40px",
                                        width: "132px",
                                        paddingHorizontal: "2px"
                                    }}
                                    src={"/images/logo2.png"} />
                                {item?.showBarCodeText && <Text style={{
                                    fontFamily: 'Roboto',
                                    fontSize: "8px",
                                }}>{item.barcode}</Text>}
                                {item.price && <Text
                                    style={{
                                        fontFamily: 'Roboto',
                                        fontSize: "14px",
                                    }}
                                >
                                    {currencyFormat(item.price)} {CURRENCY_MONEY.VND}
                                </Text>}
                            </View>
                        ))}
                    </View>
                </Page>
            }
            {
                dataPrint && dataPrint[0]?.paperSize == PAPER_SIZE.TEMPALTE_A4_NO_138 &&
                <Page size={{ width: 793.7007874, height: 1122.519685 }} style={{
                    padding: "32.2598425px 18.89px 32.2598425px 18.89px"
                }}>
                    <View style={{
                        flex: "1",
                        flexDirection: "row",
                        flexWrap: "wrap",
                    }}>
                        {dataPrint.map((item, index) => (
                            <View key={index} style={{
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                                aspectRatio: "40/14",
                                width: "151px",
                                height: "52.9px",
                            }}>
                                <Text
                                    style={{
                                        textAlign: "center",
                                        maxHeight: "16px",
                                        width: "151px",
                                        fontFamily: 'Roboto',
                                        fontSize: "6px",
                                        paddingHorizontal: "4px"

                                    }}
                                >{item.name}</Text>
                                <Image
                                    style={{
                                        height: "26px",
                                        width: "151px",
                                        paddingHorizontal: "2px"
                                    }}
                                    src={"/images/logo2.png"} />
                                {item?.showBarCodeText && <Text style={{
                                    fontFamily: 'Roboto',
                                    fontSize: "8px",
                                }}>{item.barcode}</Text>}
                                {item.price && <Text
                                    style={{
                                        fontFamily: 'Roboto',
                                        fontSize: "10px",
                                    }}
                                >
                                    {currencyFormat(item.price)} {CURRENCY_MONEY.VND}
                                </Text>}
                            </View>
                        ))}
                    </View>
                </Page>
            }
            {
                dataPrint && dataPrint[0]?.paperSize == PAPER_SIZE.TEMPALTE_A4_NO_146 &&
                <Page size={{ width: 793.7007874, height: 1122.519685 }} style={{
                    padding: "57.2598425px 18.89px 57.2598425px 18.89px"
                }}>
                    <View style={{
                        flex: "1",
                        flexDirection: "row",
                        flexWrap: "wrap",
                    }}>
                        {dataPrint.map((item, index) => (
                            <View key={index} style={{
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                                aspectRatio: "20/15",
                                width: "75.5px",
                                height: "56px",
                            }}>
                                <Text
                                    style={{
                                        textAlign: "center",
                                        maxHeight: "16px",
                                        width: "75.5px",
                                        fontFamily: 'Roboto',
                                        fontSize: "6px",
                                        paddingHorizontal: "4px"

                                    }}
                                >{item.name}</Text>
                                <Image
                                    style={{
                                        height: "30px",
                                        width: "75.5px",
                                        paddingHorizontal: "2px"
                                    }}
                                    src={"/images/logo2.png"} />
                                {item?.showBarCodeText && <Text style={{
                                    fontFamily: 'Roboto',
                                    fontSize: "8px",
                                }}>{item.barcode}</Text>}
                                {item.price && <Text
                                    style={{
                                        fontFamily: 'Roboto',
                                        fontSize: "10px",
                                    }}
                                >
                                    {currencyFormat(item.price)} {CURRENCY_MONEY.VND}
                                </Text>}
                            </View>
                        ))}
                    </View>
                </Page>
            }
            {
                dataPrint && dataPrint[0]?.paperSize == PAPER_SIZE.TEMPALTE_A5_NO_108 &&
                <Page size={{ width: 793.7007874, height: 574.48818898 }} style={{
                }}>
                    <View style={{
                        flex: "1",
                        flexDirection: "row",
                        flexWrap: "wrap",
                    }}>
                        {dataPrint.map((item, index) => (
                            <View key={index} style={{
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                                aspectRatio: "36/19",
                                width: "158.7px",
                                height: "71.811023622px",
                            }}>
                                <Text
                                    style={{
                                        textAlign: "center",
                                        maxHeight: "16px",
                                        width: "158.7px",
                                        fontFamily: 'Roboto',
                                        fontSize: "6px",
                                        paddingHorizontal: "4px"

                                    }}
                                >{item.name}</Text>
                                <Image
                                    style={{
                                        height: "30px",
                                        width: "158.7px",
                                        paddingHorizontal: "2px"
                                    }}
                                    src={"/images/logo2.png"} />
                                {item?.showBarCodeText && <Text style={{
                                    fontFamily: 'Roboto',
                                    fontSize: "8px",
                                }}>{item.barcode}</Text>}
                                {item.price && <Text
                                    style={{
                                        fontFamily: 'Roboto',
                                        fontSize: "10px",
                                    }}
                                >
                                    {currencyFormat(item.price)} {CURRENCY_MONEY.VND}
                                </Text>}
                            </View>
                        ))}
                    </View>
                </Page>
            } */}


        </Document>
    )
}

export const LazyDownloadPDFButton = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'print_barcode_product' });
    const { dataPrint } = usePrintBarCodeProduct();
    const fileName = `INFINITLAB` + `_print_barcode_template_` + moment().format("DD/MM/YYYY")

    const returnBarcode = (code) => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        JsBarcode(canvas, code, {
            format: "CODE128",
            width: 3,
            displayValue: false
        });
        const barcode = canvas.toDataURL({
            format: 'png',
            quality: 1
        } as any);
        context!.clearRect(0, 0, canvas.width, canvas.height);
        return barcode;
    }

    const checkQuantityProduct = async () => {
        let pass = true
        let sumQuantity = dataPrint.products?.reduce((accumulator, current) => {
            return accumulator + Number(current.tem_qty)
        }, 0)
        if (sumQuantity > 1000) {
            pass = false
        }
        return pass
    }

    const prepareDataPrint = async () => {
        const map = new Map<number, any[]>();
        const urlSet = new Map<number, string>();
        dataPrint.products.forEach((item) => {
            if (!urlSet.has(item.product?.id!)) {
                let url = returnBarcode(item.product?.barcode);
                urlSet.set(item.product?.id!, url);
            }
        });

        const view = dataPrint.products.reduce((acc: any[], item) => {
            const productUrl = urlSet.get(item.product?.id!) || "";
            for (let i = 0; i < item.tem_qty!; i++) {
                acc.push({
                    url: productUrl,
                    barcode: item.product?.barcode,
                    showBarCodeText: dataPrint.is_barcode,
                    price: dataPrint.is_price ? item.price : null,
                    name: dataPrint.is_name ? item.product?.name : null,
                });
            }
            return acc;
        }, []);

        let key = 0
        for (let i = 0; i < view.length; i += 2) {
            debugger
            const subArray = view.slice(i, i + 2); // Lấy mảng con gồm 2 phần tử
            map.set(key, subArray)
            key = key + 1
        }
        return map
    }


    const callDonwloadPdf = async () => {
        let temp = await prepareDataPrint();
        const doc = <DocumentPdf dataPrint={temp} type={dataPrint.type_paper!} />;
        const asPdf = pdf([] as any); // {} is important, throws without an argument
        asPdf.updateContainer(doc);
        const blob = await asPdf.toBlob();
        saveAs(blob, fileName);
    }

    const callPdf = async () => {
        try {
            const check = await checkQuantityProduct();
            if (check) {
                showLoading();
                await callDonwloadPdf();
                hideLoading();
            } else {
                Toast(t("min_quantity_product_to_pdf"), "error");
                hideLoading();
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <button
                className='h-8 px-3 flex flex-row space-x-2 justify-center items-center bg-white border-blue-400 hover:bg-blue-600 border text-blue-600 hover:text-white '
                onClick={callPdf}
            >
                <IconBase icon='save-outline' color={"currentColor"} size={16} />
                <span className='text-md font-medium'>{t("export_file_pdf")}</span>
            </button >
        </>
    )
});