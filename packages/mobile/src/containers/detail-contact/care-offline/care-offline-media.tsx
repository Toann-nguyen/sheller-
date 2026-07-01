
import { Colors, fontStyles } from "app-assets";
import { TrackPlayerComponent } from "app-component";
import { CareOfflineProvider } from "core-modules";
import { ResourceAPI, baseUrl } from "core-server";
import { observer } from "mobx-react";
import { Row, Stack } from "native-base";
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import ImageResizer from "react-native-image-resizer";
import Icon from "react-native-vector-icons/Ionicons";
import { ImageView } from "../../../components/common/ImageView";
import { SelectPictureUC } from "../../../containers/selection/select-picture";
const audioRecorderPlayer = new AudioRecorderPlayer();
interface IProps {
    data: CareOfflineProvider;
}
export const CareOfflineMedia = observer(({ data }: IProps) => {
    const [actionMedia, setActionMedia] = useState<"image" | "record">()

    async function resizeImage(uri: any, quality: number = 100) {
        const response = await ImageResizer.createResizedImage(uri, 1024, 1024, 'JPEG', quality, 0)
        return response;
    }

    const onSelectImage = async () => {
        let uc = new SelectPictureUC()
        let res = await uc.process();
        if (res) {
            let image = res.assets[0];
            image.mime = "image/jpeg";
            image.name = image.fileName;
            image.type = image?.type || image?.mime;
            let resResize = await resizeImage(image.uri, 30);
            await uploadFile(resResize, "image");
        }
    }

    const uploadFile = async (file, type: "image" | "record") => {
        let formData = new FormData();
        formData.append("file", {
            uri: file.uri,
            name: file.name,
            type: file.type
        });
        let resApi = await ResourceAPI.uploadFile(formData);
        if (resApi.Status) {
            data.media = [...data.media, { type: type, id: resApi.Data.data.id }]
        }
    }

    const onCallBackRecord = (url) => {
        let param = {
            uri: url,
            name: "record.m4a",
            type: "audio/m4a"
        }
        uploadFile(param, "record")
    }
    // tronLog("media", data.media)

    return (
        <>
            <Stack space={1} borderWidth={1} height={100} p={3} rounded={4} borderColor={Colors.neutral[5]}>
                <Text style={fontStyles.txtNormal}>Media</Text>
                <Row justifyContent={"center"} space={4}>
                    {(!actionMedia || actionMedia === "image") &&
                        <TouchableOpacity
                            onPress={onSelectImage}
                        >
                            <Icon name="camera-outline" size={24} color={Colors.neutral[2]} />
                        </TouchableOpacity>
                    }

                    {(!actionMedia || actionMedia === "record") &&
                        <RecordAction callBack={onCallBackRecord} setAction={(value) => setActionMedia(value)} />
                    }
                </Row>
            </Stack>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 12 }}>
                <Row space={3}>
                    {data.media.filter(x => x.type === "image").map((item) =>
                        <ImageView id={item.id} key={item.id} style={{ width: 70, height: 70, borderRadius: 4 }} />
                    )}
                </Row>
            </ScrollView>
            <Stack>
                {data.media.filter(x => x.type !== "image").map((item) =>
                    <Row alignItems={"center"} space={2}>
                        <PlayerRecord key={item.id} id={item.id} />
                        <TouchableOpacity onPress={() => {
                            data.media = data.media.filter(x => x.id !== item.id);
                        }}>
                            <Icon name="trash-outline" size={24} color={Colors.neutral[2]} />
                        </TouchableOpacity>
                    </Row>
                )}
            </Stack>
        </>
    )
})

const PlayerRecord = ({ id }: { id: number }) => {
    let url = baseUrl + "/api/v1/resources/view/" + id;
    return <TrackPlayerComponent style={{ marginVertical: 12 }} url={url} />
}
interface IRecordAction {
    callBack: (value) => void;
    setAction: (value) => void;
}
const RecordAction = ({ callBack, setAction }: IRecordAction) => {
    const [recordSecs, setRecordSecs] = useState(0);
    const [recordTime, setRecordTime] = useState("00:00");
    const [isPause, setPause] = useState<boolean>(false)
    useEffect(() => {
        return () => {
            audioRecorderPlayer.stopRecorder().then(() => {
                audioRecorderPlayer.removeRecordBackListener();
            })
        }
    }, [])
    const onStartRecord = async () => {
        setAction("record");
        const result = await audioRecorderPlayer.startRecorder();
        audioRecorderPlayer.addRecordBackListener((e) => {
            setRecordSecs(e.currentPosition)
            setRecordTime(audioRecorderPlayer.mmss(Math.floor(e.currentPosition / 1000)))
            return;
        });
        console.log(result);
    };

    const onStopRecord = async () => {
        const result = await audioRecorderPlayer.stopRecorder();
        audioRecorderPlayer.removeRecordBackListener();
        setRecordSecs(0);
        setRecordTime("00:00");
        callBack(result);
        setAction(undefined);
    };
    const onPauseRecord = async (): Promise<void> => {
        try {
            const r = await audioRecorderPlayer.pauseRecorder();
            setPause(true)
            console.log(r);
        } catch (err) {
            console.log('pauseRecord', err);
        }
    };

    const onResumeRecord = async (): Promise<void> => {
        setPause(false)
        await audioRecorderPlayer.resumeRecorder();
    };


    return <View>
        <Row>
            {recordTime === "00:00" &&
                <TouchableOpacity onPress={onStartRecord}>
                    <Icon name="mic-outline" size={24} color={Colors.neutral[2]} />
                </TouchableOpacity>
            }
            {recordTime !== "00:00" &&
                <Row space={2}>
                    <Row rounded={16} bg={Colors.background2[2]} alignItems={"center"}>
                        <TouchableOpacity onPress={onStopRecord}>
                            <Icon name="stop-circle-outline" size={24} color={Colors.semantic[1]} />
                        </TouchableOpacity>
                        <Text style={{ paddingHorizontal: 4, color: Colors.semantic[1] }}>{recordTime}</Text>
                    </Row>
                    {!isPause ?
                        <TouchableOpacity onPress={onPauseRecord}>
                            <Icon name="pause-circle-outline" size={24} color={Colors.neutral[2]} />
                        </TouchableOpacity>
                        :
                        <TouchableOpacity onPress={onResumeRecord}>
                            <Icon name="play-circle-outline" size={24} color={Colors.neutral[2]} />
                        </TouchableOpacity>
                    }
                </Row>
            }
        </Row>
    </View>
}