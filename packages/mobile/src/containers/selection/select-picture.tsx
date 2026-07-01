import { fontStyles } from "app-assets";
import { Hr } from "app-component";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { ImageLibraryOptions, launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { uiService } from "../../services/UIService";
const options: ImageLibraryOptions = {
    mediaType: 'photo',
    selectionLimit: 1,
}
export class SelectPictureUC {
    constructor(private multi: boolean = false) {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <SelectPicture
                resolve={resolve}
                multi={this.multi}
            />);
        return response;
    }
}

interface IProps {
    resolve: (item: any) => void;
    multi: boolean;
}
export const SelectPicture = observer(({ resolve, multi }: IProps) => {

    const onCapture = async () => {
        const result = await launchCamera({ ...options });
        resolve(result)
    }

    const onPicker = async () => {
        const result = await launchImageLibrary({ ...options, selectionLimit: multi ? 0 : 1 });
        resolve(result)
    }

    return (
        <TouchableOpacity style={{ justifyContent: 'flex-end', alignItems: 'center', zIndex: 9999, flex: 1, paddingHorizontal: 12, paddingBottom: 25 }}
            activeOpacity={1} onPress={() => resolve(undefined)}
        >
            <Stack style={{ backgroundColor: '#fff' }} shadow={3} width={"100%"} marginBottom={3} borderRadius={12}>
                <TouchableOpacity onPress={onCapture} style={{ width: "100%", paddingVertical: 12, paddingHorizontal: 16 }}>
                    <Text style={fontStyles.txtLink}>Chụp ảnh</Text>
                </TouchableOpacity>
                <Hr />
                <TouchableOpacity onPress={onPicker} style={{ width: "100%", paddingVertical: 12, paddingHorizontal: 16 }}>
                    <Text style={fontStyles.txtLink}>Chọn từ thư viện</Text>
                </TouchableOpacity>
            </Stack>
            <Stack shadow={3} width={"100%"} borderRadius={12} backgroundColor="#fff">
                <TouchableOpacity onPress={() => resolve(undefined)} style={{ width: "100%", paddingVertical: 12, paddingHorizontal: 16, }}>
                    <Text style={fontStyles.txtError}>Hủy bỏ</Text>
                </TouchableOpacity>
            </Stack>
        </TouchableOpacity>
    )
})