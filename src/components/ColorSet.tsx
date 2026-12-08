import FontAwesome from '@expo/vector-icons/FontAwesome';
import { JSX } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    useWindowDimensions
} from 'react-native';

import ColorList from '@/components/ColorList';
import { PropComponent, Props } from '@/components/PropComponent';
import { TierTheme } from '@/constants/GameLevels';
import { SetData } from '@/constants/HexCodes';

interface EvaluatedSetProps extends Props {
    set: SetData;
    hideLabels?: boolean;
    attemptIndex?: number;
    totalSlots?: number;
    onUndo?: () => void;
    theme?: TierTheme;
}

const getPegSize = (totalSlots?: number): number => {
    if (!totalSlots || totalSlots <= 3) return 42;
    if (totalSlots === 4) return 38;
    if (totalSlots === 5) return 32;
    return 28;
};

const ColorSet: PropComponent<EvaluatedSetProps> = (
    props: EvaluatedSetProps
): JSX.Element => {
    const { set, hideLabels, attemptIndex, totalSlots, onUndo, theme } = props;
    const { width } = useWindowDimensions();
    const pegSize = width < 640 ? getPegSize(totalSlots) : 42;
    const hasSelectedColors = (set?.colors?.length ?? 0) > 0;

    // Build display colors padded with empty sockets if needed
    let displayColors = set?.colors ?? [];
    if (totalSlots && totalSlots > displayColors.length) {
        const remaining = totalSlots - displayColors.length;
        displayColors = displayColors.concat(
            Array(remaining).fill('transparent')
        );
    }

    return (
        <View
            style={[
                styles.card,
                hideLabels ? styles.activeCard : styles.completedCard,
                {
                    backgroundColor: theme?.bg,
                    borderColor: theme?.border
                }
            ]}
        >
            {/* Left: Attempt Number */}
            <View style={styles.attemptContainer}>
                {attemptIndex !== undefined ? (
                    <Text style={styles.attemptText}>
                        {attemptIndex < 9
                            ? `0${attemptIndex + 1}`
                            : attemptIndex + 1}
                    </Text>
                ) : (
                    <Text style={styles.attemptTextMuted}>•</Text>
                )}
            </View>

            {/* Center: Pegs */}
            <View style={styles.pegsContainer}>
                <ColorList
                    colors={displayColors}
                    disabled={false}
                    size={pegSize}
                />
            </View>

            {/* Right: Clue badges or Active Indicator */}
            <View style={styles.cluesContainer}>
                {hideLabels ? (
                    <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={onUndo}
                        disabled={!hasSelectedColors}
                        style={[
                            styles.undoButton,
                            !hasSelectedColors && styles.undoButtonDisabled
                        ]}
                    >
                        <FontAwesome name="undo" size={14} color="#94A3B8" />
                    </TouchableOpacity>
                ) : (
                    <View style={styles.clueBadgesRow}>
                        {/* Exact match badge */}
                        <View style={styles.clueBadgeExact}>
                            <FontAwesome
                                name="check"
                                size={11}
                                color="#10B981"
                            />
                            <Text style={styles.clueCountExact}>
                                {set.correct}
                            </Text>
                        </View>

                        {/* Position offset badge */}
                        <View style={styles.clueBadgeOffset}>
                            <FontAwesome
                                name="repeat"
                                size={10}
                                color="#F59E0B"
                            />
                            <Text style={styles.clueCountOffset}>
                                {set.offset}
                            </Text>
                        </View>
                    </View>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderRadius: 16,
        paddingVertical: 10,
        paddingHorizontal: 12,
        marginVertical: 4,
        marginHorizontal: 0,
        width: '100%',
        borderWidth: 1
    },
    completedCard: {
        backgroundColor: '#1E293B',
        borderColor: 'rgba(255, 255, 255, 0.08)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 2
    },
    activeCard: {
        backgroundColor: '#1E293B',
        borderColor: 'rgba(59, 130, 246, 0.4)',
        borderWidth: 2,
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 5,
        elevation: 3
    },
    attemptContainer: {
        width: 53,
        alignItems: 'center',
        justifyContent: 'center'
    },
    attemptText: {
        color: '#94A3B8',
        fontSize: 12,
        fontWeight: '700'
    },
    attemptTextMuted: {
        color: '#475569',
        fontSize: 14
    },
    pegsContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4
    },
    cluesContainer: {
        width: 53,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6
    },
    clueBadgesRow: {
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3
    },
    clueBadgeExact: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        borderColor: 'rgba(16, 185, 129, 0.3)',
        borderWidth: 1,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
        gap: 4
    },
    clueCountExact: {
        color: '#34D399',
        fontSize: 12,
        fontWeight: 'bold'
    },
    clueBadgeOffset: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        borderColor: 'rgba(245, 158, 11, 0.3)',
        borderWidth: 1,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
        gap: 4
    },
    clueCountOffset: {
        color: '#FBBF24',
        fontSize: 12,
        fontWeight: 'bold'
    },
    undoButton: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.06)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 6
    },
    undoButtonDisabled: {
        opacity: 0.35
    },
    activePill: {
        visibility: 'hidden',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        borderColor: 'rgba(59, 130, 246, 0.3)',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        gap: 5
    },
    activeDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#3B82F6'
    },
    activeLabel: {
        color: '#60A5FA',
        fontSize: 11,
        fontWeight: '600'
    }
});

export default ColorSet;
