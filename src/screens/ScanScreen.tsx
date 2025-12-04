import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Camera, Flashlight, X } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useDatabase } from '../context/DatabaseContext';

export default function ScanScreen() {
    const navigation = useNavigation<any>();
    const { logActivity } = useDatabase();
    const [flashlightOn, setFlashlightOn] = useState(false);

    const handleScan = () => {
        // Mock successful scan
        Alert.alert(
            'QR Code Scanned!',
            'You recycled a plastic bottle at "Central Park Bin". +10 XP, +5 Coins',
            [
                {
                    text: 'Awesome!',
                    onPress: () => {
                        logActivity(5); // Recycle activity
                        navigation.goBack();
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            {/* Camera Preview Placeholder */}
            <View style={styles.cameraPreview}>
                <Text style={styles.cameraText}>Camera Preview</Text>

                <View style={styles.overlay}>
                    <View style={styles.header}>
                        <Text style={styles.headerText}>Scan to Log Activity or Redeem</Text>
                    </View>

                    <View style={styles.scanFrame}>
                        <View style={[styles.corner, styles.topLeft]} />
                        <View style={[styles.corner, styles.topRight]} />
                        <View style={[styles.corner, styles.bottomLeft]} />
                        <View style={[styles.corner, styles.bottomRight]} />

                        {/* Mock QR Code in center */}
                        <TouchableOpacity style={styles.scanTrigger} onPress={handleScan}>
                            <Text style={styles.scanTriggerText}>Tap to Simulate Scan</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.footer}>
                        <TouchableOpacity
                            style={[styles.iconButton, flashlightOn && styles.iconButtonActive]}
                            onPress={() => setFlashlightOn(!flashlightOn)}
                        >
                            <Flashlight color={flashlightOn ? '#FFD600' : '#fff'} size={24} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
                            <Text style={styles.closeText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    cameraPreview: {
        flex: 1,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cameraText: {
        color: '#666',
        position: 'absolute',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 60,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    header: {
        alignItems: 'center',
    },
    headerText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    scanFrame: {
        width: 250,
        height: 250,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    corner: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderColor: '#4CAF50',
        borderWidth: 4,
    },
    topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 20 },
    topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 20 },
    bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 20 },
    bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 20 },

    scanTrigger: {
        padding: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 10,
    },
    scanTriggerText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    footer: {
        alignItems: 'center',
        gap: 20,
    },
    iconButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#fff',
    },
    iconButtonActive: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderColor: '#FFD600',
    },
    closeButton: {
        paddingVertical: 10,
    },
    closeText: {
        color: '#fff',
        fontSize: 16,
        textDecorationLine: 'underline',
    },
});
