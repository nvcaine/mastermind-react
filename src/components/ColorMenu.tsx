import { JSX, useEffect, useState } from 'react';
import {
    EmitterSubscription,
    NativeEventEmitter,
    StyleSheet,
    View,
    useWindowDimensions
} from 'react-native';
import ColorList from '@/components/ColorList';
import { HexCodes } from '@/constants/HexCodes';
import {
    AddColorSetup,
    EventCallback,
    Events,
    OnResetSelectedColors,
    OnSelectColor,
    OnUndoSelectedColor,
    ParamCallback,
    ResetSetup,
    UndoColorSetup
} from '@/constants/Events';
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

const getSelectColorHandler: OnSelectColor = (
    setSelectedColors,
    colorsLength?: number
): ParamCallback<string> => {
    return (hexCode: string): void => {
        setSelectedColors((prev: string[]) => {
            if (prev.includes(hexCode)) return prev;
            const next: string[] = prev.concat(hexCode);
            if (colorsLength && next.length >= colorsLength) {
                return [];
            }
            return next;
        });
    };
};

const getUndoSelectedColorHandler: OnUndoSelectedColor = (
    setSelectedColors
): EventCallback => {
    return (): void => {
        setSelectedColors((prev: string[]) => prev.slice(0, -1));
    };
};

const getResetSelectedColorsHandler: OnResetSelectedColors = (
    setSelectedColors
): EventCallback => {
    return (): void => {
        setSelectedColors([]);
    };
};

const getAddColorSetup: AddColorSetup = (
    emitter: NativeEventEmitter,
    onAddColor: ParamCallback<string>
): EventCallback => {
    return (): (() => void) => {
        const subscription: EmitterSubscription = emitter.addListener(
            Events.ADD_COLOR,
            onAddColor
        );

        return () => subscription.remove();
    };
};

const getUndoColorSetup: UndoColorSetup = (
    emitter: NativeEventEmitter,
    onUndoColor: EventCallback
): EventCallback => {
    return (): (() => void) => {
        const subscription: EmitterSubscription = emitter.addListener(
            Events.UNDO_COLOR,
            onUndoColor
        );

        return () => subscription.remove();
    };
};

const getResetSetup: ResetSetup = (
    emitter: NativeEventEmitter,
    onReset: ParamCallback<number>
): EventCallback => {
    return (): (() => void) => {
        const subscription: EmitterSubscription = emitter.addListener(
            Events.RESET_SETS,
            onReset
        );

        return () => subscription.remove();
    };
};

const ColorMenu: PropComponent<ColorMenuProps> = (
    props: ColorMenuProps
): JSX.Element => {
    const { emitter, availableColors, colorsLength } = props;
    const [selectedColors, setSelectedColors] = useState<string[]>([]);

    const onSelectColor: ParamCallback<string> = getSelectColorHandler(
        setSelectedColors,
        colorsLength
    );
    const onUndoSelectedColor: EventCallback =
        getUndoSelectedColorHandler(setSelectedColors);
    const onResetSelectedColors: EventCallback =
        getResetSelectedColorsHandler(setSelectedColors);

    const addColorEffect: EventCallback = getAddColorSetup(
        emitter,
        onSelectColor
    );
    const undoColorEffect: EventCallback = getUndoColorSetup(
        emitter,
        onUndoSelectedColor
    );
    const resetEffect: EventCallback = getResetSetup(
        emitter,
        onResetSelectedColors
    );

    useEffect(() => {
        setSelectedColors([]);
    }, [availableColors, colorsLength]);

    useEffect(addColorEffect, [emitter, colorsLength]);

    useEffect(undoColorEffect, [emitter]);

    useEffect(resetEffect, [emitter]);
    const hexCodes: string[] = Object.values(HexCodes).slice(
        0,
        availableColors
    );
    const onPress: ParamCallback<string> = getOnPressHandler(emitter);
    const { width } = useWindowDimensions();
    const isSplit: boolean = width < 640 && hexCodes.length > 5;
    const topRowCount: number = Math.ceil(hexCodes.length / 2);
    const topRowColors: string[] = isSplit
        ? hexCodes.slice(0, topRowCount)
        : hexCodes;
    const bottomRowColors: string[] = isSplit ? hexCodes.slice(topRowCount) : [];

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
