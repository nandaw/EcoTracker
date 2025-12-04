import { Activity, Badge, User } from '../types';

export const ACTIVITIES: Activity[] = [
    {
        activity_id: 1,
        name: 'Refill Water Bottle',
        description: 'Used a reusable water bottle instead of buying plastic.',
        category: 'Waste',
        co2_saved_grams: 82.8,
        xp_reward: 10,
        coin_reward: 5,
    },
    {
        activity_id: 2,
        name: 'Cycle to Work/School',
        description: 'Cycled instead of driving.',
        category: 'Transport',
        co2_saved_grams: 250.0,
        xp_reward: 20,
        coin_reward: 10,
    },
    {
        activity_id: 3,
        name: 'Power Down',
        description: 'Turned off lights and electronics when not in use.',
        category: 'Energy',
        co2_saved_grams: 50.0,
        xp_reward: 5,
        coin_reward: 2,
    },
    {
        activity_id: 4,
        name: 'Meat-Free Meal',
        description: 'Ate a vegetarian meal.',
        category: 'Food',
        co2_saved_grams: 1500.0,
        xp_reward: 15,
        coin_reward: 8,
    },
    {
        activity_id: 5,
        name: 'Recycle',
        description: 'Sorted and recycled waste.',
        category: 'Waste',
        co2_saved_grams: 100.0,
        xp_reward: 10,
        coin_reward: 5,
    },
];

export const BADGES: Badge[] = [
    {
        badge_id: 1,
        name: 'Eco-Starter',
        condition_logic: { type: 'total_logs', count: 1 },
        icon_url: 'leaf', // Lucide icon name
    },
    {
        badge_id: 2,
        name: 'Week Streak',
        condition_logic: { type: 'streak', days: 7 },
        icon_url: 'flame',
    },
    {
        badge_id: 3,
        name: 'Carbon Crusher',
        condition_logic: { type: 'total_co2', amount: 1000 },
        icon_url: 'shield',
    },
];

export const INITIAL_USER: User = {
    user_id: 1,
    username: 'eco_warrior',
    email: 'user@example.com',
    created_at: new Date().toISOString(),
    current_level: 1,
    total_xp: 0,
    carbon_coins_balance: 0,
    current_streak: 0,
    last_activity_date: '',
};
