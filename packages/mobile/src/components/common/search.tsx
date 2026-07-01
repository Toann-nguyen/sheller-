import { Colors } from 'app-assets';
import { hitSlop } from "core-assets";
import { observer } from 'mobx-react';
import { Input } from 'native-base';
import React, { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { IconBase } from './icon-base';
interface IProps {
    showFilter?: boolean;
    onChange: (value) => void;
    activeFilter?: boolean;
    onFilter?: () => void;
    showScan?: boolean;
    onScan?: () => void;
    keywordSearch?: string;
    placeholder?: string;
}
export const Search = observer(({ placeholder, keywordSearch, showFilter, activeFilter, showScan, onScan, onChange, onFilter }: IProps) => {
    const [keyword, setKeyword] = useState<string>("");
    const onChangeSearch = (value) => {
        setKeyword(value);
        onChange(value);
    }

    useEffect(() => {
        if (keywordSearch)
            setKeyword(keywordSearch)
    }, [keywordSearch])

    return (
        <View style={styles.container}>
            <View style={styles.viewInput}>
                <Icon name='search' color={Colors.text.GrayLight} />
                <Input variant="unstyled" borderWidth={0} focusOutlineColor="transparent" style={styles.input} placeholder={placeholder || "Tìm kiếm"}
                    onChangeText={onChangeSearch}
                    value={keyword}
                />
            </View>

            {showScan &&
                <TouchableOpacity hitSlop={hitSlop}
                    onPress={onScan}
                    style={{ paddingLeft: 16, }}>
                    <Icon size={18} name='qr-code-outline' color={Colors.text.Base} />
                </TouchableOpacity>
            }

            {showFilter &&
                <TouchableOpacity hitSlop={hitSlop}
                    onPress={onFilter}
                    style={{ backgroundColor: Colors.background2[2], height: 36, width: 36, borderRadius: 4, justifyContent: 'center', alignItems: 'center', marginLeft: 8 }}>
                    <IconBase name='filter-outline' size={22} color={activeFilter ? Colors.text.Base : Colors.text.GrayLight} />
                </TouchableOpacity>
            }
        </View>
    );
})

const styles = StyleSheet.create({
    container: {
        width: "100%",
        // backgroundColor: Colors.background.Gray,
        // height: 36,
        alignItems: 'center',
        paddingVertical: 4,
        paddingHorizontal: 12,
        flexDirection: 'row',
        paddingBottom: 8,
    },
    viewInput: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background.white,
        height: 36,
        flex: 1,
        // width: "100%",
        borderRadius: 4,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: Colors.background2[2]
    },
    input: {
        width: "100%",
        height: "100%",
        paddingHorizontal: 4,
        borderWidth: 0
    }
})