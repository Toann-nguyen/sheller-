import { Colors } from 'core-assets';
import React, { useRef, useState } from 'react';
import { Dimensions, PanResponder, StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface IProps {
    callBack?: () => void;
    children?: React.ReactNode;
}
export const CustomSlider = ({ callBack, children }: IProps) => {
    const [sliderValue, setSliderValue] = useState(0);
    const [sliderWidth, setSliderWidth] = useState(0);
    const isCallBack = useRef<boolean>(false);
    const sliderThumbRef = useRef(null);

    const screenWidth = Dimensions.get('window').width;

    const handleGrant = () => {
        // Xử lý khi bắt đầu vuốt
    };

    const handleRelease = () => {
        // Xử lý khi kết thúc vuốt
        if (sliderValue !== 1) {
            setSliderValue(0);
        }
    };

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
            handleGrant();
        },
        onPanResponderMove: (event, gestureState) => {
            const { moveX } = gestureState;
            const newValue = moveX / sliderWidth;
            if (newValue >= 0 && newValue <= 1) {
                setSliderValue(newValue);
            }
            if (newValue > 1 && isCallBack.current === false) {
                callBack && callBack();
                isCallBack.current = true;
            }
        },
        onPanResponderRelease: () => {
            handleRelease();
        },
        onPanResponderTerminate: () => {
            handleRelease();
        },
    });

    const updateSliderWidth = (event) => {
        setSliderWidth(event.nativeEvent.layout.width);
    };

    return (
        <View style={styles.container}>
            <View
                style={styles.sliderTrack}
                onLayout={(event) => updateSliderWidth(event)}
                {...panResponder.panHandlers}
            >
                <View style={[styles.sliderFill, { width: `${sliderValue * 100}%` }]} />
                <View
                    style={[
                        styles.sliderThumb,
                        {
                            left: sliderWidth * sliderValue > 10 ? sliderWidth * sliderValue - 43 : 3,
                        },
                    ]}
                >
                    <Icon name='power-outline' size={24} color="#fff" />
                </View>
                <View style={{
                    alignItems: 'center', justifyContent: 'center', height: 48,
                    opacity: 1 - sliderValue 
                }}>
                    {children}
                </View>
            </View>
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sliderTrack: {
        height: 48,
        borderWidth: 1,
        borderColor: Colors.semantic[1],
        // backgroundColor: '#ddd',
        width: '90%', // Sử dụng 80% chiều rộng màn hình làm ví dụ
        borderRadius: 24,
        position: 'relative',
        overflow: 'hidden',
    },
    sliderFill: {
        height: '100%',
        backgroundColor: Colors.semantic[1],
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: -1,
        borderTopRightRadius: 24,
        borderBottomRightRadius: 24,
    },
    sliderThumb: {
        top: 3,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.semantic[1],
        position: 'absolute',
        zIndex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});