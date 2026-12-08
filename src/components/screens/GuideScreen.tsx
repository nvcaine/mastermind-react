import { JSX } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AboutCard from '@/components/AboutCard';
import HowToPlayCard from '@/components/HowToPlayCard';
import { PropComponent } from '@/components/PropComponent';
import TipsStrategyCard from '@/components/TipsStrategyCard';

const GuideScreen: PropComponent<any> = (): JSX.Element => (
    <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
            <Text style={styles.title}>Game Guide & Info</Text>
            <Text style={styles.subtitle}>
                Game rules, clue mechanics, and tier structure
            </Text>
        </View>

        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
        >
            <HowToPlayCard />
            <TipsStrategyCard />
            <AboutCard />
        </ScrollView>
    </SafeAreaView>
);

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#0B0F19'
    },
    container: {
        flex: 1,
        backgroundColor: '#0B0F19'
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 32
    },
    header: {
        padding: 16
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#F8FAFC',
        letterSpacing: 0.5,
        marginBottom: 4
    },
    subtitle: {
        fontSize: 14,
        color: '#94A3B8',
        lineHeight: 20
    }
});

export default GuideScreen;
