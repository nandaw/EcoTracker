import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useDatabase } from '../context/DatabaseContext';
import { Droplets, Bike, Zap, Sprout, User as UserIcon } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
    const { user, logActivity } = useDatabase();

    const handleQuickLog = (activityId: number, name: string) => {
        logActivity(activityId);
        Alert.alert('Activity Logged!', `You logged: ${name}. +XP and +Coins!`);
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.header}>
                <View style={styles.logoContainer}>
                    <Sprout color="#2E7D32" size={24} />
                    <Text style={styles.headerTitle}>EcoTracker</Text>
                </View>
                <TouchableOpacity>
                    <UserIcon color="#333" size={24} />
                </TouchableOpacity>
            </View>

            <View style={styles.gardenContainer}>
                <LinearGradient
                    colors={['#E8F5E9', '#C8E6C9']}
                    style={styles.gardenCard}
                >
                    <View style={styles.gardenVisual}>
                        {/* Placeholder for the Eco-Garden Image */}
                        <View style={styles.bowl}>
                            <Sprout size={80} color="#4CAF50" />
                        </View>
                    </View>

                    <Text style={styles.gardenTitle}>Eco-Garden</Text>

                    <View style={styles.progressBarContainer}>
                        <View style={[styles.progressBar, { width: `${(user.total_xp % 100)}%` }]} />
                    </View>
                    <Text style={styles.levelText}>Level {user.current_level}: Sapling</Text>
                </LinearGradient>
            </View>

            <Text style={styles.sectionTitle}>Quick Log</Text>
            <View style={styles.quickLogContainer}>
                <QuickLogButton
                    icon={<Droplets color="#fff" size={24} />}
                    label="Refill"
                    color="#4CAF50"
                    onPress={() => handleQuickLog(1, 'Refill Water Bottle')}
                />
                <QuickLogButton
                    icon={<Bike color="#fff" size={24} />}
                    label="Cycle"
                    color="#8BC34A"
                    onPress={() => handleQuickLog(2, 'Cycle to Work/School')}
                />
                <QuickLogButton
                    icon={<Zap color="#fff" size={24} />}
                    label="Power Down"
                    color="#FFB74D"
                    onPress={() => handleQuickLog(3, 'Power Down')}
                />
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.total_xp}</Text>
                    <Text style={styles.statLabel}>Total XP</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.carbon_coins_balance}</Text>
                    <Text style={styles.statLabel}>Coins</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.current_streak}</Text>
                    <Text style={styles.statLabel}>Streak</Text>
                </View>
            </View>

        </ScrollView>
    );
}

const QuickLogButton = ({ icon, label, color, onPress }: any) => (
    <TouchableOpacity style={styles.quickLogButton} onPress={onPress}>
        <View style={[styles.iconCircle, { backgroundColor: color }]}>
            {icon}
        </View>
        <Text style={styles.quickLogLabel}>{label}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    contentContainer: {
        padding: 20,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2E7D32',
    },
    gardenContainer: {
        marginBottom: 30,
    },
    gardenCard: {
        borderRadius: 20,
        padding: 30,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    gardenVisual: {
        width: 150,
        height: 150,
        backgroundColor: '#fff',
        borderRadius: 75,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        borderWidth: 5,
        borderColor: '#A5D6A7',
    },
    bowl: {
        // Simulating the bowl
    },
    gardenTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    progressBarContainer: {
        width: '100%',
        height: 10,
        backgroundColor: '#fff',
        borderRadius: 5,
        marginBottom: 10,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#4CAF50',
        borderRadius: 5,
    },
    levelText: {
        color: '#666',
        fontSize: 14,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    quickLogContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 30,
    },
    quickLogButton: {
        alignItems: 'center',
    },
    iconCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    quickLogLabel: {
        color: '#333',
        fontWeight: '500',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#F1F8E9',
        padding: 20,
        borderRadius: 15,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2E7D32',
    },
    statLabel: {
        fontSize: 12,
        color: '#666',
    },
});
