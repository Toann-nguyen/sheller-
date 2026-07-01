import { Colors, Fonts } from 'app-assets';
import { hitSlop } from "core-assets";
import { observer } from 'mobx-react';
import { Input } from 'native-base';
import React, { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ShowBarcodeScan } from '../../../containers/common/barcode-scan';
import { IconBase } from './icon-base';
interface IProps {
    showFilter?: boolean;
    onChange: (value) => void;
    activeFilter?: boolean;
    onFilter?: () => void;
    showScan?: boolean;
    keywordSearch?: string;
    onSearch?: () => void;
}
export const Search2 = observer(({ showScan, keywordSearch, showFilter, activeFilter, onChange, onFilter, onSearch }: IProps) => {
    const [keyword, setKeyword] = useState<string>("");
    const onChangeSearch = (value) => {
        setKeyword(value);
        onChange(value);
    }

    useEffect(() => {
        if (keywordSearch)
            setKeyword(keywordSearch)
    }, [keywordSearch])

    const onScan = async () => {
        const uc = new ShowBarcodeScan()
        const res = await uc.process();
        if (res) {
            onChangeSearch(res)
        }
    }

    return (
        <>
            <View style={styles.container}>
                <View style={styles.viewInput}>
                    <Icon name='search' color={Colors.neutral[2]} />
                    <Input variant="unstyled" borderWidth={0} focusOutlineColor="transparent" style={styles.input} placeholder="Tìm kiếm"
                        onChangeText={onChangeSearch}
                        value={keyword}
                        clearButtonMode="while-editing"
                        onSubmitEditing={onSearch}
                        returnKeyLabel="search"
                        returnKeyType="search"
                    />
                </View>
                {showScan &&
                    <TouchableOpacity hitSlop={hitSlop}
                        onPress={() => onScan()}
                        style={{
                            backgroundColor: Colors.background2[2], height: 32, width: 32, justifyContent: 'center', alignItems: 'center', borderRadius: 4,
                            marginLeft: 8,
                        }}>
                        <IconBase size={18} name='qr-outline' color={Colors.neutral[2]} />
                    </TouchableOpacity>
                }
                {showFilter &&
                    <TouchableOpacity hitSlop={hitSlop}
                        onPress={onFilter}
                        style={{ paddingLeft: 16, }}>
                        <Icon size={18} name='funnel' color={activeFilter ? Colors.text.Base : Colors.text.GrayLight} />
                    </TouchableOpacity>
                }

            </View>

        </>
    );
})

const styles = StyleSheet.create({
    container: {
        width: "100%",
        alignItems: 'center',
        padding: 12,
        flexDirection: 'row'
    },
    viewInput: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background.white,
        flex: 1,
        height: 32,
        // width: "100%",
        borderRadius: 4,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: Colors.neutral[3]
    },
    input: {
        width: "100%",
        height: "100%",
        paddingHorizontal: 4,
        borderWidth: 0,
        fontFamily: Fonts.family.SFProDisplay
    }
})