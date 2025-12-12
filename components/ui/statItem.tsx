import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

type StatItemProps = {
    icon: React.ReactNode;
    value: number;
    label: string;
};
function StatItem({ icon, value, label }: StatItemProps) {
    return (
        <View style={styles.item}>
            {icon}
            <Text style={styles.text} variant="bodySmall">{value} {label}</Text>
        </View>
    );
}

export default StatItem;

const styles = StyleSheet.create({
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    text: {
        color: '#ffffff',
    },
})