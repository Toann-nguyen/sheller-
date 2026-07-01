import React from 'react';
import { Dimensions, TouchableOpacity, View } from "react-native"
import ReactNativeModal from "react-native-modal"
import ImageViewer from 'react-native-image-zoom-viewer';
import Icon from 'react-native-vector-icons/Ionicons';
const { width, height } = Dimensions.get('window');
interface IProps {
    imageView?: { url }[];
    onClose: () => void;
}
export const ImageViewSlide = ({ onClose, imageView }: IProps) => {
    return <ReactNativeModal isVisible={imageView !== undefined && imageView.length > 0}
        animationIn="fadeIn"
        animationOut="fadeOut"
        style={{ flex: 1, width: "100%", height: '100%', padding: 0, margin: 0 }}>
        <View style={{ flex: 1, width: "100%", height: '100%', }}>
            <ImageViewer enableSwipeDown onSwipeDown={() => { onClose() }}
                imageUrls={imageView}
                style={{
                    width: width,
                    height: height,
                }}
            />
            <TouchableOpacity style={{
                position: 'absolute', left: 16, top: 40, width: 30, height: 30,
                backgroundColor: '#fff', borderRadius: 15, justifyContent: 'center', alignItems: 'center'
            }}
                onPress={() => onClose()}>
                <Icon name="close" size={20} />
            </TouchableOpacity>
        </View>
    </ReactNativeModal>
}