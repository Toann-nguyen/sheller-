import {
    Text,
    View
} from '@react-pdf/renderer';
import { useTranslation } from 'react-i18next';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

export const PdfSignature = () => {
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
                    <Text>{t('director')}</Text>
                    <Text>({t('signature_desc')})</Text>
                </View>
                <View
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: "25%",
                    }}>
                    <Text>{t('accountant')}</Text>
                    <Text>({t('signature_desc')})</Text>
                </View>
                <View
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: "25%",
                    }}>
                    <Text>{t('warehouse_manager')}</Text>
                    <Text>({t('signature_desc')})</Text>
                </View>
                <View
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: "25%",
                    }}>
                    <Text>{t('created_by')}</Text>
                    <Text>({t('signature_desc')})</Text>
                </View>
            </View>
        </View>
    )
}