export interface User {
    user_id: number;
    username: string;
    email: string;
    created_at: string;
    current_level: number;
    total_xp: number;
    carbon_coins_balance: number;
    current_streak: number;
    last_activity_date: string;
}

export interface Activity {
    activity_id: number;
    name: string;
    description: string;
    category: string;
    co2_saved_grams: number;
    xp_reward: number;
    coin_reward: number;
}

export interface UserLog {
    log_id: number;
    user_id: number;
    activity_id: number;
    log_timestamp: string;
    gps_lat?: number;
    gps_long?: number;
}

export interface Badge {
    badge_id: number;
    name: string;
    condition_logic: any; // JSONB in SQL
    icon_url: string;
}

export interface UserBadge {
    user_id: number;
    badge_id: number;
    awarded_at: string;
}

export interface Challenge {
    challenge_id: number;
    title: string;
    start_date: string;
    end_date: string;
    goal_type: string;
    goal_value: number;
}

export interface UserChallenge {
    user_id: number;
    challenge_id: number;
    current_progress: number;
    is_completed: boolean;
}
