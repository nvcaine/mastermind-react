import { JSX } from 'react';
import { StyleSheet, View } from 'react-native';

import LevelSpecs from '@/components/LevelSpecs';
import LevelState from '@/components/LevelState';
import LevelSwatch from '@/components/LevelSwatch';
import LevelButton from '@/components/LevelButton';
import { GameLevel } from '@/constants/GameLevels';
import { PropComponent, Props } from '@/components/PropComponent';

export interface DifficultyLabel {
    label: string;
    color: string;
    bg: string;
}

interface LevelItemProps extends Props {
    level: GameLevel;
    overallIndex: number;
    diff: DifficultyLabel;
    passed: boolean;
    unlocked: boolean;
    handleSelectLevel: (level: number) => void;
}

const LevelItem: PropComponent<LevelItemProps> = (
    props: LevelItemProps
): JSX.Element => {
    const {
        level,
        overallIndex,
        diff,
        passed,
        unlocked,
        handleSelectLevel
    } = props;

    return (
        <View
            style={[
                styles.levelCard,
                !unlocked && styles.levelCardLocked
            ]}
        >
            <View style={styles.cardHeader}>
                <LevelState
                    bg={diff.bg}
                    color={diff.color}
                    label={diff.label}
                    overallIndex={overallIndex}
                />

                <LevelButton
                    handleSelectLevel={handleSelectLevel}
                    overallIndex={overallIndex}
                    passed={passed}
                    unlocked={unlocked}
                />
            </View>

            <LevelSpecs
                colorsLength={level.colorsLength}
                availableColors={level.availableColors}
            />

            <LevelSwatch availableColors={level.availableColors} />
        </View>
    );
};

const styles = StyleSheet.create({
    levelCard: {
        backgroundColor: 'rgba(15, 23, 42, 0.7)',
        borderColor: 'rgba(255, 255, 255, 0.08)',
        borderWidth: 1,
        borderRadius: 14,
        padding: 14
    },
    levelCardLocked: {
        opacity: 0.55,
        backgroundColor: 'rgba(15, 23, 42, 0.4)'
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10
    }
});

export default LevelItem;
