import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import { useDatabase } from '../context/DatabaseContext';
import { Crown, User as UserIcon, Leaf } from 'lucide-react-native';

export default function LeaderboardScreen() {
    const { leaderboard, user } = useDatabase();

    const renderItem = ({ item, index }: any) => {
        const isCurrentUser = item.user_id === user.user_id;
        const rank = index + 1;
        let rankIcon;

        if (rank === 1) rankIcon = <Crown color="#FFD700" size={24} fill="#FFD700" />;
        else if (rank === 2) rankIcon = <Crown color="#C0C0C0" size={20} fill="#C0C0C0" />;
        else if (rank === 3) rankIcon = <Crown color="#CD7F32" size={20} fill="#CD7F32" />;
        else rankIcon = <Text style={styles.rankText}>{rank}</Text>;

        return (
            <View style={[styles.itemContainer, isCurrentUser && styles.currentUserItem]}>
                <View style={styles.rankContainer}>
                    {rankIcon}
                </View>

                <View style={styles.avatarContainer}>
                    <UserIcon color="#666" size={24} />
                </View>

                <View style={styles.userInfo}>
                    <Text style={[styles.username, isCurrentUser && styles.currentUserText]}>{item.username}</Text>
                </View>

                <View style={styles.scoreContainer}>
                    <Text style={styles.scoreLabel}>Green Score</Text>
                    <View style={styles.scoreValueContainer}>
                        <Leaf color="#4CAF50" size={16} fill="#4CAF50" />
                        <Text style={styles.scoreValue}>{item.total_xp}</Text>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Community Leaderboard</Text>
                <Text style={styles.subHeader}>Your neighborhood saved <Text style={styles.highlight}>300 trees</Text> this week!</Text>
            </View>

            <FlatList
                data={leaderboard}
                renderItem={renderItem}
                keyExtractor={(item) => item.user_id.toString()}
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        padding: 20,
        paddingTop: 60,
        backgroundColor: '#F1F8E9',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        alignItems: 'center',
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginBottom: 5,
    },
    subHeader: {
        color: '#555',
        fontSize: 14,
    },
    highlight: {
        color: '#2E7D32',
        fontWeight: 'bold',
    },
    listContent: {
        padding: 20,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#fff',
        borderRadius: 15,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    currentUserItem: {
        backgroundColor: '#E8F5E9',
        borderWidth: 1,
        borderColor: '#C8E6C9',
    },
    rankContainer: {
        width: 40,
        alignItems: 'center',
    },
    rankText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#666',
    },
    avatarContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    userInfo: {
        flex: 1,
    },
    username: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    currentUserText: {
        color: '#2E7D32',
    },
    scoreContainer: {
        alignItems: 'flex-end',
    },
    scoreLabel: {
        fontSize: 10,
        color: '#999',
    },
    scoreValueContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    scoreValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
});
