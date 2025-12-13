import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';

import BottomStat from '@/components/ui/BottomStat';
import { ProgressBar } from '@/components/ui/progressBar';
import TaskItem from '@/components/ui/taskItem';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput } from 'react-native-paper';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
interface TodolistType {
    id: number;
    title: string;
    description: string;
    dueDate: any;
    isCompleted: boolean
}


export default function HomeScreen() {
    const [searchInput, setSearchInput] = useState("");
    const [activeFilter, setActiveFilter] = useState('All')
    const filterList = ['All', 'Active', 'Completed', 'Overdue']

    const [todoList, setTodoList] = useState<TodolistType[]>([
        {
            id: 21,
            title: 'Titjksdfle',
            description: 'This is the description for the todo.',
            dueDate: 'Tomorrow',
            isCompleted: false,
        },
        {
            id: 22,
            title: 'Titsjkdfle',
            description: 'This is the description for the todo.',
            dueDate: 'Tomorrow',
            isCompleted: false,
        },
        {
            id: 222,
            title: 'Titsjkdfle',
            description: 'This is the description for the todo.',
            dueDate: 'Tomorrow',
            isCompleted: false,
        },
        {
            id: 2202,
            title: 'Titsjkdfle',
            description: 'This is the description for the todo.',
            dueDate: 'Tomorrow',
            isCompleted: false,
        },
        {
            id: 82,
            title: 'Titsjkdfle',
            description: 'This is the description for the todo.',
            dueDate: 'Tomorrow',
            isCompleted: false,
        },
        {
            id: 892,
            title: '*(*(*(',
            description: 'This is the description for the todo.',
            dueDate: 'Tomorrow',
            isCompleted: false,
        },
    ]);

    const handleToggle = (id: number) => {
        setTodoList(prev =>
            prev.map(todo =>
                todo.id === id
                    ? { ...todo, isCompleted: !todo.isCompleted }
                    : todo
            )
        );
    };

    const handleDelete = (id: number) => {
        setTodoList(prev => prev.filter(todo => todo.id !== id));
    };

    const insets = useSafeAreaInsets();



    return (
        <View style={{ height: '100%', backgroundColor: '#f9fafb' }}>
            <SafeAreaView style={{ paddingVertical: 16, paddingHorizontal: 20 }} >
                <View style={styles.container}>
                    <LinearGradient
                        colors={['#0ea4e6', '#2ad1bf']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.card}
                    >
                        <View style={styles.headerGrid}>
                            <View style={{ display: 'flex', flexDirection: 'column', }}>
                                <Text style={{ color: 'white' }} variant='titleLarge'>My Tasks</Text>
                                <Text style={{ color: 'white' }} variant='bodySmall'>All Caught up!</Text>
                            </View>
                            <View style={{ display: 'flex', flexDirection: 'column' }}>
                                <Text style={{ color: 'white' }} variant='titleLarge'>0%</Text>
                                <Text style={{ color: 'white' }} variant='bodySmall'>Complete</Text>
                            </View>
                        </View>

                        {/* PROGRESS BAR */}
                        <ProgressBar progress={0} />

                        <BottomStat active={0} done={0} total={0} />
                    </LinearGradient>
                </View>

                <TextInput
                    value={searchInput}
                    onChangeText={text => setSearchInput(text)}
                    mode='outlined' left={<TextInput.Icon icon="magnify" />}
                    outlineColor="#e5e7eb"
                    activeOutlineColor="#0ea4e6"
                    placeholder='Search tasks...'
                    style={{
                        backgroundColor: '#ffffff',
                        marginVertical: 20,
                        borderRadius: 20, // 👈 fully rounded
                        height: 40
                    }}
                />

                <View style={styles.filterParent}>
                    <View style={styles.filterContainer}>
                        <FlatList
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            data={filterList}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.filterItem,
                                        activeFilter === item && styles.activeFilterItem,
                                    ]}
                                    onPress={() => setActiveFilter(item)}
                                >
                                    <Text
                                        style={[
                                            styles.filterText,
                                            activeFilter === item && styles.activeFilterText,
                                        ]}
                                    >
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>


                </View>


                <View>

                    {todoList.length ? (
                        // <SafeAreaView>

                        <FlatList
                            data={todoList}
                            keyExtractor={(item) => item.id.toString()}
                            showsVerticalScrollIndicator={true}
                            scrollEnabled
                            renderItem={
                                ({ item }) => (
                                    <TaskItem
                                        title={item.title}
                                        description={item.description
                                        }
                                        dueDate={item.dueDate}
                                        isCompleted={item.isCompleted}
                                        onToggleComplete={() => handleToggle(item.id)}
                                        onDelete={() => handleDelete(item.id)}

                                    />
                                )}
                            contentContainerStyle={{
                                paddingTop: 20,
                                paddingBottom: insets.bottom + 550,
                                // backgroundColor: 'red'
                            }}
                        />
                        // </SafeAreaView>

                    )
                        :
                        <View style={{ display: 'flex', alignItems: 'center', marginTop: 60 }}>
                            <View style={styles.iconWrapper}>
                                <FontAwesome6
                                    name="clipboard-check"
                                    size={22}
                                    color="#6b7280"
                                />
                            </View>
                            <Text variant='titleMedium'>No tasks yet</Text>
                            <Text variant='bodySmall' style={{ textAlign: 'center' }}>Add your first task to get started on your productivity journey</Text>
                        </View>

                    }
                </View>
            </SafeAreaView >
            <Link href="/modal" asChild>
                <TouchableOpacity style={styles.fab}>
                    <FontAwesome6 name="plus" size={22} color="#ffffff" />
                </TouchableOpacity>
            </Link>


        </View >
    );
}

const styles = StyleSheet.create({

    container: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',

    },
    card: {
        width: '100%',
        padding: 15,
        borderRadius: 15,

    },
    headerGrid: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    filterParent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 16,
    },

    filterContainer: {
        backgroundColor: '#f1f5f9',
        borderRadius: 16,
        padding: 4,
    },

    filterItem: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 12,
    },

    activeFilterItem: {
        backgroundColor: '#ffffff',
    },

    filterText: {
        color: '#334155',
        fontSize: 14,
    },

    activeFilterText: {
        fontWeight: '600',
        color: '#0f172a',
    },
    iconWrapper: {
        backgroundColor: '#edf0f2',
        width: 56,
        height: 56,
        borderRadius: 28, // half of width/height
        alignItems: 'center',
        justifyContent: 'center',
    },
    fab: {
        position: 'absolute',
        right: 24,
        bottom: 24,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#0ea4e6',
        alignItems: 'center',
        justifyContent: 'center',

        // subtle elevation
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 4 },
        elevation: 6,
    },

});

