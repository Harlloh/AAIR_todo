import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

function TaskItem({ title, description, dueDate, isCompleted, onToggleComplete,
    onDelete, }: {
        title: string, description?: string, dueDate: string, isCompleted: boolean, onToggleComplete: () => void;
        onDelete: () => void;
    }) {
    const [descVisible, setDescVisible] = useState<boolean>(false)


    return (
        <View style={[styles.cardContainer, isCompleted && styles.completedTask]}>
            <Pressable onPress={onToggleComplete} style={[styles.status, isCompleted && styles.statusCompleted]}>
                {isCompleted && (
                    <Text style={styles.check}>✔</Text>
                )}
            </Pressable>

            <View style={styles.mainContent}>
                <View style={styles.titleDiv}>
                    <Text variant='titleMedium' style={[styles.titleText, isCompleted && styles.completedTitle]}>{title}</Text>
                    <View style={styles.dateDiv}>
                        <Ionicons name="calendar-outline" size={14} color="black" />
                        <Text style={styles.dateText}>{dueDate}</Text>
                    </View>
                    {descVisible && <Text variant='bodyMedium' style={{ color: '#868889ff' }}>{description}</Text>}
                </View>

                {/* ACTION BUTTONS */}
                <View style={styles.actionDiv}>
                    {description && <Pressable onPress={() => setDescVisible(!descVisible)}>{descVisible ? <Ionicons name="chevron-down-circle-outline" size={24} color="black" /> : <Ionicons name="chevron-up-circle-outline" size={24} color="black" />}</Pressable>}

                    <Pressable onPress={onDelete}><Ionicons name="trash" size={24} color="red" /></Pressable>
                </View>
            </View>
        </View>
    );
}

export default TaskItem;


const styles = StyleSheet.create({
    status: {
        width: 23,
        height: 23,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#b8babcff',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 4,
    },
    statusCompleted: {
        backgroundColor: 'green'
    },

    check: {
        fontSize: 10,
        color: 'red',
        fontWeight: '700',
        zIndex: 1
    },
    completedTask: {
        backgroundColor: '#f3f5f6'
    },
    cardContainer: {
        backgroundColor: 'white',
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
        alignItems: 'flex-start',
        padding: 10,
        borderRadius: 10,
        width: '100%',
        borderWidth: 1,
        borderColor: '#e0e5eb',
        marginBottom: 10
    },
    mainContent: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        flex: 1
        // width: '100%'
    },
    titleDiv: {
        // backgroundColor: 'red',
        flex: 1
    },
    titleText: {
        flexWrap: 'nowrap'
    },
    completedTitle: {
        color: '#868889ff',
        textDecorationLine: 'line-through'
    },
    actionDiv: {
        display: 'flex',
        flexDirection: 'row',
        gap: 5
    },
    dateDiv: {
        display: 'flex',
        flexDirection: 'row',
        gap: 5,
        marginTop: 5
    },
    dateText: {
        color: '#868889ff'
    }
})