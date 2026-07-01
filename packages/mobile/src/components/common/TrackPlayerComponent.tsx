// import Slider from '@react-native-community/slider';
import { Colors, fontStyles } from 'app-assets';
import { tronLog } from 'app-common';
import { useStores } from 'app-store';
import { Row, Slider, Stack } from 'native-base';
import React, { useEffect, useState } from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import Sound from 'react-native-sound';
import Icon from 'react-native-vector-icons/Ionicons';
interface IProps {
    style?: StyleProp<ViewStyle>;
    url: string;
}
export const TrackPlayerComponent = ({ style, url }: IProps) => {
    Sound.setCategory('Playback', false);
    const [start, setStart] = useState(false);
    const [counter, setCounter] = useState<number>(0);
    const [timer, setTimer] = useState<any>(null);
    const { uiStore } = useStores();

    const [sound, setSound] = useState<Sound>();
    useEffect(() => {
        var whoosh = new Sound(url, undefined, (error) => {
            if (error) {
                return;
            }
            setSound(whoosh);
        });
        return () => { // --> componentWillUnmount
            whoosh.stop();
            whoosh.release();
            uiStore.url_sound_play = undefined;
        };
    }, [url])

    useEffect(() => {
        if (uiStore.url_sound_play !== url) {
            sound?.stop();
            // sound?.release();
            setCounter(0)
            if (timer)
                clearInterval(timer);
            setStart(false);
        }
    }, [uiStore.url_sound_play, url])

    const onTogglePlayback = () => {
        if (!start) {
            onPlay()
        } else {
            onPause()
        }
    }

    const onPlay = (value?: number) => {
        sound?.play((success) => {
            if (success) {
                setStart(false);
                uiStore.url_sound_play = undefined;
                tronLog('successfully finished playing');
            } else {
                tronLog('playback failed due to audio decoding errors');
            }
        });

        const myTimer = setInterval(() => {
            sound?.getCurrentTime((second) => {
                setCounter(second);
            })
        }, 250);
        setTimer(myTimer);
        setStart(true);
        uiStore.url_sound_play = url;
    }

    const onPause = () => {
        sound?.pause();
        clearInterval(timer);
        setStart(start => !start);
    }

    return (
        <Stack flex={1} borderWidth={1} p={2} borderRadius={4} borderColor={Colors.background2[3]} style={style}>
            <Stack flex={1} flexDirection={"row"} alignItems="center">
                <TouchableOpacity onPress={onTogglePlayback} hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}>
                    <Icon name={!start ? "play-circle-outline" : 'ios-pause-circle-outline'} size={26} color={Colors.neutral[2]} />
                </TouchableOpacity>
                <Text style={[fontStyles.sub, { width: 50, textAlign: 'center' }]}>
                    {new Date(counter * 1000).toISOString().slice(14, 19)}
                </Text>
                {sound &&
                    <Slider
                        step={0.1}
                        style={{
                            flex: 1,
                        }}
                        value={counter}
                        minValue={0}
                        maxValue={sound?.getDuration()}
                        colorScheme="green"
                        onChange={v => {
                            tronLog('onChange', v)
                            // setOnChangeValue(Math.floor(v));
                            // sound.setCurrentTime(v);
                            // setCounter(v)
                            if (start) {
                                onPause()
                            }
                        }}
                        onChangeEnd={v => {
                            tronLog('onChangeEnd', v)
                            sound.setCurrentTime(v);
                            setCounter(v)
                            v && onPlay(v)
                        }}>
                        <Slider.Track>
                            <Slider.FilledTrack />
                        </Slider.Track>
                        {/* <Slider.Thumb /> */}
                    </Slider>
                }
                <Text style={[fontStyles.sub, { width: 50, textAlign: 'center' }]}>
                    {new Date(Math.round((sound?.getDuration() || 0) - counter) * 1000).toISOString().slice(14, 19)}
                </Text>
            </Stack>
            {sound &&
                <Row justifyContent={"space-between"}>


                </Row>
            }
        </Stack >
    );
};

const styles = StyleSheet.create({
    screenContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    contentContainer: {
        flex: 3,
        alignItems: 'center',
    },
    topBarContainer: {
        width: '100%',
        flexDirection: 'row',
        paddingHorizontal: 20,
        justifyContent: 'flex-end',
    },
    actionRowContainer: {
        flex: 1,
        flexDirection: 'row',
    },
});
