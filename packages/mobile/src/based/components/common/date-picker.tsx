import { Colors } from "app-assets";
import moment from "moment";
import React, { useState } from "react";
import { StyleProp, Text, TextStyle, TouchableOpacity, View, ViewStyle } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
interface IProps {
    minimumDate?: Date;
    maximumDate?: Date;
    style?: StyleProp<ViewStyle> | undefined;
    disabled?: boolean;
    mode?: "date" | "time" | "datetime";
    onChangeDate: (value) => void;
    date: moment.Moment;
    is24Hour?: boolean;
    format?: string;
    renderCustomView?: any;
    textStyle?: StyleProp<TextStyle>;
}

const DatePickerCustom = ({ textStyle, maximumDate, renderCustomView, minimumDate, style, disabled, mode, onChangeDate, date, is24Hour, format }: IProps) => {
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
    // const [value, setValue] = useState(date);
    // useEffect(() => {
    //     setValue(date)
    // }, [date])
    const showDatePicker = () => {
        setDatePickerVisibility(true);
    };

    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    };

    const handleConfirm = (date) => {
        // console.warn("A date has been picked: ", date);
        hideDatePicker();
        // console.log('date', date)
        onChangeDate(moment(date));
    };
    return (
        <View>
            {renderCustomView ?
                <TouchableOpacity onPress={showDatePicker}>
                    {renderCustomView()}
                </TouchableOpacity>
                :
                <TouchableOpacity
                    disabled={disabled}
                    style={[{
                        height: 32,
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingLeft: 5, paddingRight: 5, paddingHorizontal: 24, borderWidth: 1,
                        borderColor: Colors.neutral[3], borderRadius: 4,
                        backgroundColor: disabled ? '#e6e6e6' : "#fff"
                    }, style]}
                    onPress={showDatePicker}>
                    <Text style={textStyle}>{moment(date).format(format)}</Text>
                </TouchableOpacity>
            }
            <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode={mode}
                date={new Date(date.valueOf())}
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
                is24Hour={is24Hour}
                maximumDate={maximumDate && new Date(maximumDate)}
                minimumDate={minimumDate && new Date(minimumDate)}
            />
        </View>
    );
};

export { DatePickerCustom };
