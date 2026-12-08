import { JSX } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { PropComponent } from '@/components/PropComponent';

const AboutCard: PropComponent<any> = (): JSX.Element => (
    <View style={styles.card}>
        <View style={styles.cardHeader}>
            <FontAwesome name="info-circle" size={16} color="#A855F7" />
            <Text style={styles.cardTitle}>About Mastermind</Text>
        </View>
        <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Game Version</Text>
            <Text style={styles.infoValue}>2.0.0 Tier Edition</Text>
        </View>
        <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Tiers & Levels</Text>
            <Text style={styles.infoValue}>4 Tiers • 20 Levels</Text>
        </View>
        <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Engine</Text>
            <Text style={styles.infoValue}>React Native + Expo Router</Text>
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
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.05)'
    },
    infoLabel: {
        fontSize: 13,
        color: '#94A3B8'
    },
    infoValue: {
        fontSize: 13,
        fontWeight: '600',
        color: '#CBD5E1'
    }
});

export default AboutCard;
