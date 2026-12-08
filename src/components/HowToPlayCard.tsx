import { JSX } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { PropComponent } from '@/components/PropComponent';

const HowToPlayCard: PropComponent<any> = (): JSX.Element => (
    <View style={styles.card}>
        <View style={styles.cardHeader}>
            <FontAwesome name="book" size={16} color="#38BDF8" />
            <Text style={styles.cardTitle}>How to Play Mastermind</Text>
        </View>

        <Text style={styles.bodyText}>
            The computer creates a hidden sequence of colored pegs. Your goal
            is to deduce the secret combination in as few attempts as possible.
        </Text>

        <View style={styles.clueExplanation}>
            <View style={styles.clueRow}>
                <View style={styles.clueBadgeExact}>
                    <FontAwesome name="check" size={11} color="#10B981" />
                    <Text style={styles.clueExactText}>✓ Exact</Text>
                </View>
                <Text style={styles.clueDesc}>
                    Correct color placed in the exact right position.
                </Text>
            </View>

            <View style={styles.clueRow}>
                <View style={styles.clueBadgeOffset}>
                    <FontAwesome name="repeat" size={10} color="#F59E0B" />
                    <Text style={styles.clueOffsetText}>⟲ Color</Text>
                </View>
                <Text style={styles.clueDesc}>
                    Correct color present in secret code, but in wrong
                    position.
                </Text>
            </View>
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
    bodyText: {
        fontSize: 13,
        color: '#CBD5E1',
        lineHeight: 20,
        marginBottom: 14
    },
    clueExplanation: {
        gap: 10,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        borderRadius: 12,
        padding: 12
    },
    clueRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    clueBadgeExact: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        borderColor: 'rgba(16, 185, 129, 0.3)',
        borderWidth: 1,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        width: 80,
        gap: 5
    },
    clueExactText: {
        color: '#34D399',
        fontSize: 11,
        fontWeight: '700'
    },
    clueBadgeOffset: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        borderColor: 'rgba(245, 158, 11, 0.3)',
        borderWidth: 1,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        width: 80,
        gap: 5
    },
    clueOffsetText: {
        color: '#FBBF24',
        fontSize: 11,
        fontWeight: '700'
    },
    clueDesc: {
        flex: 1,
        fontSize: 12,
        color: '#94A3B8',
        lineHeight: 16
    }
});

export default HowToPlayCard;
