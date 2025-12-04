import React, { createContext, useState, useContext, useEffect } from 'react';
import { User, Activity, UserLog, Badge, UserBadge, Challenge, UserChallenge } from '../types';
import { ACTIVITIES, BADGES, INITIAL_USER } from '../data/mockData';

interface DatabaseContextType {
    user: User;
    activities: Activity[];
    userLogs: UserLog[];
    userBadges: UserBadge[];
    logActivity: (activityId: number) => void;
    leaderboard: User[];
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export const DatabaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User>(INITIAL_USER);
    const [activities] = useState<Activity[]>(ACTIVITIES);
    const [userLogs, setUserLogs] = useState<UserLog[]>([]);
    const [userBadges, setUserBadges] = useState<UserBadge[]>([]);
    const [leaderboard, setLeaderboard] = useState<User[]>([INITIAL_USER]);

    // Mock leaderboard data
    useEffect(() => {
        const mockUsers: User[] = [
            { ...INITIAL_USER, user_id: 2, username: 'alextreama', total_xp: 900, current_level: 9 },
            { ...INITIAL_USER, user_id: 3, username: 'alexsander1', total_xp: 300, current_level: 3 },
            { ...INITIAL_USER, user_id: 4, username: 'ustrumers3', total_xp: 320, current_level: 3 },
            { ...INITIAL_USER, user_id: 5, username: 'duan_iat', total_xp: 260, current_level: 2 },
            { ...INITIAL_USER, user_id: 6, username: 'ehmar__', total_xp: 100, current_level: 1 },
            { ...INITIAL_USER, user_id: 7, username: 'uctonuare2', total_xp: 170, current_level: 1 },
        ];
        setLeaderboard([...mockUsers, user].sort((a, b) => b.total_xp - a.total_xp));
    }, []);

    useEffect(() => {
        // Update leaderboard when user changes
        setLeaderboard(prev => {
            const others = prev.filter(u => u.user_id !== user.user_id);
            return [...others, user].sort((a, b) => b.total_xp - a.total_xp);
        });
    }, [user]);

    const logActivity = (activityId: number) => {
        const activity = activities.find(a => a.activity_id === activityId);
        if (!activity) return;

        const newLog: UserLog = {
            log_id: Date.now(),
            user_id: user.user_id,
            activity_id: activityId,
            log_timestamp: new Date().toISOString(),
        };

        setUserLogs(prev => [...prev, newLog]);

        // Update User Stats
        setUser(prev => {
            const newXp = prev.total_xp + activity.xp_reward;
            const newCoins = prev.carbon_coins_balance + activity.coin_reward;
            const newLevel = Math.floor(newXp / 100) + 1;

            return {
                ...prev,
                total_xp: newXp,
                carbon_coins_balance: newCoins,
                current_level: newLevel,
                last_activity_date: new Date().toISOString(),
            };
        });

        checkBadges();
    };

    const checkBadges = () => {
        // Simple check for "Eco-Starter"
        const hasEcoStarter = userBadges.some(ub => ub.badge_id === 1);
        if (!hasEcoStarter) {
            // In a real app, we'd check the logs state, but since state updates are async, 
            // we might need to pass the new log or use a useEffect. 
            // For simplicity, we'll assume if they logged *any* activity, they get it.
            // Actually, let's use a useEffect for badge checking to react to log changes.
        }
    };

    useEffect(() => {
        // Check for Eco-Starter (First Log)
        if (userLogs.length > 0 && !userBadges.some(ub => ub.badge_id === 1)) {
            const newBadge: UserBadge = {
                user_id: user.user_id,
                badge_id: 1,
                awarded_at: new Date().toISOString()
            };
            setUserBadges(prev => [...prev, newBadge]);
            alert(`New Badge Unlocked: Eco-Starter!`);
        }

        // Check for Carbon Crusher (1000 XP - using XP as proxy for CO2 for simplicity or track CO2 separately)
        // Let's track CO2 separately in local state if needed, or just use XP for now.
        // The mock data has CO2 saved. Let's calculate total CO2.
        const totalCo2 = userLogs.reduce((acc, log) => {
            const act = activities.find(a => a.activity_id === log.activity_id);
            return acc + (act ? act.co2_saved_grams : 0);
        }, 0);

        if (totalCo2 >= 1000 && !userBadges.some(ub => ub.badge_id === 3)) {
            const newBadge: UserBadge = {
                user_id: user.user_id,
                badge_id: 3,
                awarded_at: new Date().toISOString()
            };
            setUserBadges(prev => [...prev, newBadge]);
            alert(`New Badge Unlocked: Carbon Crusher!`);
        }

    }, [userLogs, userBadges, activities]);

    return (
        <DatabaseContext.Provider value={{ user, activities, userLogs, userBadges, logActivity, leaderboard }}>
            {children}
        </DatabaseContext.Provider>
    );
};

export const useDatabase = () => {
    const context = useContext(DatabaseContext);
    if (context === undefined) {
        throw new Error('useDatabase must be used within a DatabaseProvider');
    }
    return context;
};
