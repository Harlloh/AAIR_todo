import { StyleSheet, View } from "react-native";

export function ProgressBar({ progress = 0 }: { progress: number }) {
    return (
        <View style={styles.track}>
            <View
                style={[
                    styles.fill,
                    { width: `${progress}%` }
                ]}
            >

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    track: {
        height: 10,
        width: '100%',
        backgroundColor: 'rgba(255,255,255,0.25)',
        borderRadius: 999,
        overflow: 'hidden',
        marginVertical: 15
    },
    fill: {
        height: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 999,
    }
})