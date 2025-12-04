import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Leaf } from 'lucide-react-native';

export default function LoginScreen() {
    const navigation = useNavigation<any>();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        // Mock login
        if (email && password) {
            navigation.replace('Main');
        } else {
            // For demo purposes, allow empty login or just navigate
            navigation.replace('Main');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Leaf color="#4CAF50" size={48} fill="#4CAF50" />
                <Text style={styles.title}>EcoTracker</Text>
            </View>

            <View style={styles.form}>
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#999"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#999"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => Alert.alert('Sign Up', 'Navigate to Sign Up')}>
                    <Text style={styles.linkText}>New here? <Text style={styles.linkBold}>Sign Up</Text></Text>
                </TouchableOpacity>
            </View>

            {/* Decorative wave at bottom could be an image or SVG, skipping for simplicity or using a view */}
            <View style={styles.footerDecoration} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 50,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginTop: 10,
    },
    form: {
        width: '100%',
    },
    input: {
        backgroundColor: '#F1F8E9',
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 20,
        fontSize: 16,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#C5E1A5',
    },
    button: {
        backgroundColor: '#4CAF50',
        borderRadius: 25,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    linkText: {
        textAlign: 'center',
        marginTop: 20,
        color: '#666',
    },
    linkBold: {
        color: '#4CAF50',
        fontWeight: 'bold',
    },
    footerDecoration: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 100,
        backgroundColor: '#E8F5E9',
        borderTopLeftRadius: 100,
        borderTopRightRadius: 100,
        zIndex: -1,
        opacity: 0.5,
        transform: [{ scaleX: 1.5 }]
    }
});
