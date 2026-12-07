import { JSX, useEffect, useState } from 'react';
import {
    NativeEventEmitter,
    StyleSheet,
    View,
    useWindowDimensions
} from 'react-native';
import ColorList from '@/components/ColorList';
import { HexCodes } from '@/constants/HexCodes';
import { ParamCallback, Events } from '@/constants/Events';
import { PropComponent, Props } from '@/components/PropComponent';

interface ColorMenuProps extends Props {
    emitter: NativeEventEmitter;
    availableColors: number;
    colorsLength?: number;
}

type PressHandler = (emitter: NativeEventEmitter) => ParamCallback<string>;

const getOnPressHandler: PressHandler = (
    emitter: NativeEventEmitter
): ParamCallback<string> => {
    return (hexCode: string): void => {
        emitter.emit(Events.ADD_COLOR, hexCode);
    };
};

const ColorMenu: PropComponent<ColorMenuProps> = (
    props: ColorMenuProps
): JSX.Element => {
    const { emitter, availableColors, colorsLength } = props;
    const [selectedColors, setSelectedColors] = useState<string[]>([]);

    /**
     * TODO: refactor these useEffect hooks following the examples in PlayScreen.tsx and SetList.tsx
     * - extract the listener to a constant
     * - add a type for the listener to the Events.ts file as shown in it
     * - extract the effect to a constant and pass the listener using a closure
     * - when calling addListener, set the type of the constant which contains the subscription
     */

    // TODO: explain to me why this hook is needed and if it's not, remove it
    useEffect(() => {
        setSelectedColors([]);
    }, [availableColors, colorsLength]);

    useEffect(() => {
        const addSub = emitter.addListener(
            Events.ADD_COLOR,
            (hexCode: string) => {
                setSelectedColors((prev) => {
                    if (prev.includes(hexCode)) return prev;
                    const next = prev.concat(hexCode);
                    if (colorsLength && next.length >= colorsLength) {
                        return [];
                    }
                    return next;
                });
            }
        );

        return () => {
            addSub.remove();
        };
    }, [emitter, colorsLength]);

    useEffect(() => {
        const undoSub = emitter.addListener(Events.UNDO_COLOR, () => {
            setSelectedColors((prev) => prev.slice(0, -1));
        });

        return () => {
            undoSub.remove();
        };
    }, [emitter]);

    useEffect(() => {
        const resetSub = emitter.addListener(Events.RESET_SETS, () => {
            setSelectedColors([]);
        });

        return () => {
            resetSub.remove();
        };
    }, [emitter]);
    const hexCodes: string[] = Object.values(HexCodes).slice(
        0,
        availableColors
    );
    const onPress: ParamCallback<string> = getOnPressHandler(emitter);
    const { width } = useWindowDimensions();
    const isSplit = width < 640 && hexCodes.length > 5;
    // TODO: add types
    const topRowCount = Math.ceil(hexCodes.length / 2);
    const topRowColors = isSplit ? hexCodes.slice(0, topRowCount) : hexCodes;
    const bottomRowColors = isSplit ? hexCodes.slice(topRowCount) : [];

    return (
        <View style={styles.dockWrapper}>
            <View style={styles.dock}>
                {/* Color swatches */}
                <View style={styles.paletteContainer}>
                    <View style={styles.paletteRow}>
                        <ColorList
                            colors={topRowColors}
                            onPress={onPress}
                            disabledColors={selectedColors}
                            size={38}
                        />
                    </View>
                    {isSplit && (
                        <View style={styles.paletteRow}>
                            <ColorList
                                colors={bottomRowColors}
                                onPress={onPress}
                                disabledColors={selectedColors}
                                size={38}
                            />
                        </View>
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    dockWrapper: {
        width: '100%',
        paddingHorizontal: 12,
        paddingBottom: 16,
        paddingTop: 8,
        backgroundColor: '#0B0F19'
    },
    dock: {
        backgroundColor: '#1E293B',
        borderRadius: 20,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 6
    },
    paletteContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8
    },
    paletteRow: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 4
    }
});

export default ColorMenu;
