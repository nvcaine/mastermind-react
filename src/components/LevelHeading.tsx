import { JSX } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { getTierInfo } from '@/constants/GameLevels';
import { PropComponent } from '@/components/PropComponent';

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

    return (
        <View style={styles.container}>
            {/* Top row: Level Badge & Difficulty */}
            <View style={styles.topRow}>
                <View style={styles.levelBadge}>
                    <FontAwesome name="trophy" size={13} color="#F59E0B" />
                    <Text style={styles.levelTitle}>
                        TIER {tierInfo.tierNumber} • LEVEL{' '}
                        {tierInfo.levelInTier}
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
