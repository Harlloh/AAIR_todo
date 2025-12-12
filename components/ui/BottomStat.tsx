import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from "react-native";
import StatItem from "./statItem";


function BottomStat({ active, total, done }: { active: number, total: number, done: number }) {
    return (
        <View style={styles.container}>
            <StatItem icon={
                <MaterialCommunityIcons
                    name="clipboard-list-outline"
                    size={20}
                    color="white"
                />}
                label={'total'}
                value={total}
            />

            <StatItem
                icon={<Feather name="circle" size={20} color="white" />}
                value={active}
                label="active"
            />

            <StatItem
                icon={<Feather name="check-circle" size={20} color="white" />}
                value={done}
                label="done"
            />
        </View>
    );
}

export default BottomStat;

const styles = StyleSheet.create({
    container: {
        marginTop: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
})