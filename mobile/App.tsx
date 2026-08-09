import * as Network from 'expo-network';
import { StatusBar } from 'expo-status-bar';
import { memo, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { isAllowedPlayerNavigation } from './playerNavigation';
import { VIDEOS, youTubeEmbedUrl } from './videoConfig';

const APP_ORIGIN = 'https://waddiwasi.app/';
const PLAYER_USER_AGENT = 'Mozilla/5.0 (Linux; Android 14; Waddiwasi) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 Waddiwasi/1.0';

function VideoPlayer({ videoId }: { videoId: string }) {
  return (
    <View style={[styles.videoFrame, styles.featuredVideo]}>
      <WebView
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        onShouldStartLoadWithRequest={(request) => isAllowedPlayerNavigation(request.url)}
        originWhitelist={['*']}
        scrollEnabled={false}
        setSupportMultipleWindows={false}
        source={{
          headers: { Referer: APP_ORIGIN },
          uri: youTubeEmbedUrl(videoId, true),
        }}
        style={styles.player}
        userAgent={PLAYER_USER_AGENT}
      />
    </View>
  );
}

const VideoPreview = memo(function VideoPreview({
  index,
  isSelected,
  onSelect,
  title,
  videoId,
}: {
  index: number;
  isSelected: boolean;
  onSelect: (videoId: string) => void;
  title: string;
  videoId: string;
}) {
  return (
    <Pressable
      accessibilityLabel={`Play ${title}`}
      accessibilityRole="button"
      onPress={() => onSelect(videoId)}
      style={[styles.videoPreview, isSelected && styles.selectedPreview]}
    >
      <Text style={styles.tileNumber}>VIDEO {index + 1}</Text>
      <Text numberOfLines={2} style={styles.tileTitle}>{title}</Text>
      <Text style={styles.tileAction}>{isSelected ? 'NOW PLAYING' : 'SELECT'}</Text>
    </Pressable>
  );
});

function Splash() {
  return (
    <SafeAreaView style={styles.splash} testID="splash-screen">
      <View style={styles.splashMark}>
        <Image
          accessibilityLabel="Animated W mark"
          source={{ uri: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZHVub2JmYmt5eXFwcjRvcWE0eXR5eGdlNnAzdjRqbXJqMjB5Y2JtNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l0HlHFRbmaZtBRhXG/giphy.gif' }}
          style={styles.splashGif}
        />
        <Text style={styles.splashLetter}>W</Text>
      </View>
      <ActivityIndicator color="#0D6A5F" size="small" />
    </SafeAreaView>
  );
}

export default function App() {
  const [isSplashVisible, setSplashVisible] = useState(true);
  const [isConnected, setConnected] = useState<boolean | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<string>(VIDEOS[0].id);

  useEffect(() => {
    const splashTimer = setTimeout(() => setSplashVisible(false), 1600);
    const refreshConnection = async () => {
      const networkState = await Network.getNetworkStateAsync();
      setConnected(networkState.isConnected === true && networkState.isInternetReachable !== false);
    };

    void refreshConnection();
    const subscription = Network.addNetworkStateListener((networkState) => {
      setConnected(networkState.isConnected === true && networkState.isInternetReachable !== false);
    });

    return () => {
      clearTimeout(splashTimer);
      subscription.remove();
    };
  }, []);

  if (isSplashVisible) {
    return <Splash />;
  }

  const indicatorColor = isConnected === null ? '#D4A72C' : isConnected ? '#159B6B' : '#C73E3A';
  const indicatorLabel = isConnected === null ? 'Checking network' : isConnected ? 'Connected' : 'Offline';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        <View style={styles.headingRow}>
          <Text style={styles.eyebrow}>WADDIWASI</Text>
          <View accessibilityLabel={indicatorLabel} style={[styles.networkDot, { backgroundColor: indicatorColor }]} />
        </View>
        <Text style={styles.quote}>“Government of the people, by the people, for the people, shall not perish from the earth.”</Text>
        <Text style={styles.attribution}>ABRAHAM LINCOLN</Text>
        <VideoPlayer videoId={activeVideoId} />
        <View style={styles.videoGrid}>
          {VIDEOS.map((video, index) => {
            const isSelected = video.id === activeVideoId;
            return (
              <VideoPreview
                index={index}
                isSelected={isSelected}
                key={video.id}
                onSelect={setActiveVideoId}
                title={video.title}
                videoId={video.id}
              />
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F5EE' },
  content: { flex: 1, padding: 14 },
  headingRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  eyebrow: { color: '#0D6A5F', fontSize: 13, fontWeight: '800', letterSpacing: 2 },
  networkDot: { borderColor: '#FFFFFF', borderRadius: 8, borderWidth: 2, height: 14, width: 14 },
  quote: { color: '#18211E', fontSize: 20, fontWeight: '800', lineHeight: 26, marginBottom: 6 },
  attribution: { color: '#6B736F', fontSize: 10, fontWeight: '700', letterSpacing: 1.4, marginBottom: 12 },
  videoFrame: { backgroundColor: '#18211E', overflow: 'hidden' },
  featuredVideo: { aspectRatio: 16 / 9, borderRadius: 6, marginBottom: 10, width: '100%' },
  videoGrid: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between' },
  videoPreview: { aspectRatio: 16 / 9, backgroundColor: '#E2E9E3', borderColor: '#B8C6BD', borderRadius: 5, borderWidth: 1, justifyContent: 'space-between', padding: 10, width: '48.5%' },
  selectedPreview: { backgroundColor: '#D2E7DD', borderColor: '#0D6A5F', borderWidth: 3 },
  tileNumber: { color: '#0D6A5F', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  tileTitle: { color: '#18211E', fontSize: 13, fontWeight: '800', lineHeight: 17 },
  tileAction: { color: '#53615A', fontSize: 9, fontWeight: '800', letterSpacing: 0.8 },
  player: { backgroundColor: '#18211E', flex: 1 },
  splash: { alignItems: 'center', backgroundColor: '#F7F5EE', flex: 1, justifyContent: 'flex-start', paddingTop: '20%' },
  splashMark: { alignItems: 'center', height: 230, justifyContent: 'center', marginBottom: 24, width: 230 },
  splashGif: { height: 190, opacity: 0.35, position: 'absolute', width: 190 },
  splashLetter: { color: '#0D6A5F', fontSize: 152, fontWeight: '900', lineHeight: 170 },
});
