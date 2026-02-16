import React, { useRef, useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, Dimensions, TouchableOpacity, ScrollView, Animated, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const SLIDES = [
    {
        id: "1",
        title: "Digital Civic Command Center",
        subtitle: "Report civic issues directly to municipal departments using AI-powered routing.",
        image: require('../assets/municipal.jpg')
    },
    {
        id: "2",
        title: "Real-Time Risk Monitoring",
        subtitle: "Monitor live heatmaps and receive safety alerts instantly.",
        image: require('../assets/disaster.jpg')
    },
    {
        id: "3",
        title: "Transparent Complaint Tracking",
        subtitle: "Track department assignment, SLA and resolution timeline in real-time.",
        image: require('../assets/Eb.jpg')
    }
];

export default function OnboardingScreen() {
    const navigation = useNavigation();
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollX = useRef(new Animated.Value(0)).current;

    // Animation Values for Text Fade-In
    const fadeAnim = useRef(new Animated.Value(0)).current;

    const viewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems && viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
            // Trigger Fade Animation on Slide Change
            fadeAnim.setValue(0);
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }).start();
        }
    }).current;

    const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

    useEffect(() => {
        // Initial Fade In
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start();
    }, []);

    const handleContinue = () => {
        navigation.replace('Login');
    };

    const renderItem = ({ item }) => {
        return (
            <View style={styles.slide}>
                {/* Image Section */}
                <View style={styles.imageContainer}>
                    <Image
                        source={item.image}
                        style={styles.slideImage}
                        resizeMode="cover"
                    />
                </View>

                {/* Animated Text Content */}
                <Animated.View style={[styles.textContainer, { opacity: fadeAnim }]}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.subtitle}>{item.subtitle}</Text>
                </Animated.View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>

            {/* Skip Button (Top Right) */}
            <TouchableOpacity style={styles.skipButton} onPress={handleContinue}>
                <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>

            {/* Slides List */}
            <View style={{ flex: 1 }}>
                <FlatList
                    data={SLIDES}
                    renderItem={renderItem}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    bounces={false}
                    keyExtractor={(item) => item.id}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: false }
                    )}
                    scrollEventThrottle={32}
                    onViewableItemsChanged={viewableItemsChanged}
                    viewabilityConfig={viewConfig}
                />
            </View>

            {/* Bottom Section: Pagination & Button */}
            <View style={styles.footer}>

                {/* Pagination Dots */}
                <View style={styles.paginator}>
                    {SLIDES.map((_, i) => {
                        const inputRange = [(i - 1) * width, i * width, (i + 1) * width];

                        const dotWidth = scrollX.interpolate({
                            inputRange,
                            outputRange: [8, 20, 8],
                            extrapolate: 'clamp',
                        });

                        const opacity = scrollX.interpolate({
                            inputRange,
                            outputRange: [0.3, 1, 0.3],
                            extrapolate: 'clamp',
                        });

                        const backgroundColor = scrollX.interpolate({
                            inputRange,
                            outputRange: ['#CBD5E1', '#003366', '#CBD5E1'],
                            extrapolate: 'clamp',
                        });

                        return (
                            <Animated.View
                                key={i.toString()}
                                style={[styles.dot, { width: dotWidth, opacity, backgroundColor }]}
                            />
                        );
                    })}
                </View>

                {/* Primary Action Button (Last Slide Only) */}
                {currentIndex === SLIDES.length - 1 ? (
                    <TouchableOpacity style={styles.continueButton} onPress={handleContinue} activeOpacity={0.9}>
                        <Text style={styles.continueButtonText}>Continue to Login</Text>
                    </TouchableOpacity>
                ) : (
                    // Placeholder for spacing when button is not shown to keep layout stable
                    <View style={{ height: 54 }} />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    skipButton: {
        position: 'absolute',
        top: 20,
        right: 24,
        zIndex: 10,
        padding: 8,
    },
    skipText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#003366',
    },
    slide: {
        width: width,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContainer: {
        height: height * 0.45,
        width: '90%',
        backgroundColor: '#E6F0FA',
        borderRadius: 20,
        marginBottom: 30,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        overflow: 'hidden', // Ensure image respects border radius
    },
    slideImage: {
        width: '100%',
        height: '100%',
    },
    textContainer: {
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#003366',
        textAlign: 'center',
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    subtitle: {
        fontSize: 16,
        color: '#475569',
        textAlign: 'center',
        paddingHorizontal: 40,
        lineHeight: 24,
        fontWeight: '400',
    },
    footer: {
        paddingBottom: 40,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'flex-end',
        height: 150,
    },
    paginator: {
        flexDirection: 'row',
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
    },
    dot: {
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    continueButton: {
        width: '85%',
        height: 54,
        backgroundColor: '#003366',
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#003366',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    continueButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});
