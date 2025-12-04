import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useDatabase } from '../context/DatabaseContext';
import { BADGES } from '../data/mockData';
import { Award, User as UserIcon, Settings, Share2, Leaf, Flame, Shield } from 'lucide-react-native';

export default function ProfileScreen() {
    const { user, userBadges } = useDatabase();

    const getBadgeIcon = (iconName: string) => {
        switch (iconName) {
            case 'leaf': return <Leaf color="#4CAF50" size={32} />;
            case 'flame': return <Flame color="#FF5722" size={32} />;
            case 'shield': return <Shield color="#2196F3" size={32} />;
            default: return <Award color="#FFD700" size={32} />;
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <Text style={styles.headerTitle}>Profile</Text>
                    <View style={styles.headerIcons}>
                        <Share2 color="#333" size={24} style={{ marginRight: 15 }} />
                        <Settings color="#333" size={24} />
                    </View>
                </View>

                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <UserIcon color="#fff" size={40} />
                    </View>
                    <Text style={styles.username}>{user.username}</Text>
                    <Text style={styles.email}>{user.email}</Text>

                    <View style={styles.levelBadge}>
                        <Text style={styles.levelText}>Level {user.current_level}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.statsRow}>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.total_xp}</Text>
                    <Text style={styles.statLabel}>Total XP</Text>
                </View>
                <View style={styles.statSeparator} />
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.carbon_coins_balance}</Text>
                    <Text style={styles.statLabel}>Coins</Text>
                </View>
                <View style={styles.statSeparator} />
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{user.current_streak}</Text>
                    <Text style={styles.statLabel}>Day Streak</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Badges</Text>
                <View style={styles.badgesGrid}>
                    {BADGES.map(badge => {
                        const isUnlocked = userBadges.some(ub => ub.badge_id === badge.badge_id);
                        return (
                            <View key={badge.badge_id} style={[styles.badgeItem, !isUnlocked && styles.badgeLocked]}>
                                <View style={styles.badgeIcon}>
                                    {getBadgeIcon(badge.icon_url)}
                                </View>
                                <Text style={styles.badgeName}>{badge.name}</Text>
                                {!isUnlocked && <View style={styles.lockOverlay} />}
                            </View>
                        );
                    })}
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Account</Text>
                <View style={styles.menuItem}>
                    <Text style={styles.menuText}>Edit Profile</Text>
                </View>
                <View style={styles.menuItem}>
                    <Text style={styles.menuText}>Notifications</Text>
                </View>
                <View style={styles.menuItem}>
                    <Text style={styles.menuText}>Privacy Policy</Text>
                </View>
                <View style={[styles.menuItem, { borderBottomWidth: 0 }]}>
                    <Text style={[styles.menuText, { color: 'red' }]}>Log Out</Text>
                </View>
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        backgroundColor: '#fff',
        padding: 20,
        paddingTop: 60,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        marginBottom: 20,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    headerIcons: {
        flexDirection: 'row',
    },
    profileCard: {
        alignItems: 'center',
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    username: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    email: {
        color: '#666',
        marginBottom: 10,
    },
    levelBadge: {
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 15,
    },
    levelText: {
        color: '#2E7D32',
        fontWeight: 'bold',
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        marginHorizontal: 20,
        borderRadius: 15,
        padding: 20,
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    statLabel: {
        fontSize: 12,
        color: '#999',
    },
    statSeparator: {
        width: 1,
        height: 30,
        backgroundColor: '#eee',
    },
    section: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        borderRadius: 15,
        padding: 20,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    badgesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 15,
    },
    badgeItem: {
        width: '30%',
        aspectRatio: 1,
        backgroundColor: '#F9F9F9',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 5,
    },
    badgeLocked: {
        opacity: 0.5,
    },
    badgeIcon: {
        marginBottom: 5,
    },
    badgeName: {
        fontSize: 10,
        textAlign: 'center',
        color: '#333',
    },
    lockOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.5)',
        borderRadius: 10,
    },
    menuItem: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    menuText: {
        fontSize: 16,
        color: '#333',
    },
});
