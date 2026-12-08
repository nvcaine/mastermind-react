import { JSX } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { PropComponent } from '@/components/PropComponent';

const TipsStrategyCard: PropComponent<any> = (): JSX.Element => (
    <View style={styles.card}>
        <View style={styles.cardHeader}>
            <FontAwesome name="lightbulb-o" size={18} color="#F59E0B" />
            <Text style={styles.cardTitle}>Winning Strategy</Text>
        </View>
        <View style={styles.tipList}>
            <Text style={styles.tipItem}>
                • Test distinct colors on your first guess to establish which
                hues are in play.
            </Text>
            <Text style={styles.tipItem}>
                • Use the <Text style={styles.boldText}>Undo</Text> button in
                the dock if you tap a color by mistake.
            </Text>
            <Text style={styles.tipItem}>
                • Track color positions across turns to isolate the exact pegs.
            </Text>
            <Text style={styles.tipItem}>
                • Replay previously completed levels from the Levels tab anytime
                to hone your speed and strategy.
            </Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1E293B',
        borderColor: 'rgba(255, 255, 255, 0.08)',
        borderWidth: 1,
        borderRadius: 18,
        padding: 18,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.25,
        shadowRadius: 5,
        elevation: 3
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 12
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#F8FAFC'
    },
    tipList: {
        gap: 8
    },
    tipItem: {
        fontSize: 13,
        color: '#94A3B8',
        lineHeight: 19
    },
    boldText: {
        color: '#F8FAFC',
        fontWeight: '600'
    }
});

export default TipsStrategyCard;
