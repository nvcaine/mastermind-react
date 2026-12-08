import FontAwesome from '@expo/vector-icons/FontAwesome';
import { JSX } from 'react';
import { StyleSheet, View, Text } from 'react-native';

import { PropComponent } from '@/components/PropComponent';
import { getTierInfo } from '@/constants/GameLevels';

interface LevelHeadingProps {
    level: number;
    colorsLength: number;
}

const LevelHeading: PropComponent<LevelHeadingProps> = (
    props: LevelHeadingProps
): JSX.Element => {
    const { level } = props;
    const levelIndex = Math.max(0, level - 1);
    const tierInfo = getTierInfo(levelIndex);
    const tierLabel = tierInfo.tierTitle.split(' • ')[1];

    return (
        <View
            style={[
                styles.container,
                { borderBottomColor: tierInfo.theme.border }
            ]}
        >
            {/* Top row: Level Badge & Difficulty */}
            <View style={styles.topRow}>
                <View
                    style={[
                        styles.levelBadge,
                        {
                            backgroundColor: tierInfo.theme.bg,
                            borderColor: tierInfo.theme.border
                        }
                    ]}
                >
                    <FontAwesome
                        name="trophy"
                        size={13}
                        color={tierInfo.theme.color}
                    />
                    <Text
                        style={[
                            styles.levelTitle,
                            { color: tierInfo.theme.color }
                        ]}
                    >
                        TIER {tierInfo.tierNumber} • LEVEL{' '}
                        {tierInfo.levelInTier}
                        {tierLabel ? ` • ${tierLabel.toUpperCase()}` : ''}
                    </Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
        backgroundColor: '#0B0F19',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.06)'
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    levelBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.12)',
        borderColor: 'rgba(245, 158, 11, 0.3)',
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
        gap: 6
    },
    levelTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: '#FBBF24',
        letterSpacing: 0.8
    }
});

export default LevelHeading;
