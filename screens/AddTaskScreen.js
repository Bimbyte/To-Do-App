import React, { useState } from 'react';
import { View, TextInput, Button, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import PushNotification from 'react-native-push-notification';

export default function AddTaskScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const saveTask = async () => {
    const newTask = {
      id: Date.now().toString(),
      title,
      date: date.toLocaleString(),
    };

    const existing = await AsyncStorage.getItem('tasks');
    const updated = existing ? [...JSON.parse(existing), newTask] : [newTask];
    await AsyncStorage.setItem('tasks', JSON.stringify(updated));

    PushNotification.localNotificationSchedule({
      message: `Reminder: ${title}`,
      date,
    });

    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Task title"
        value={title}
        onChangeText={setTitle}
        style={{ borderBottomWidth: 1, marginBottom: 20 }}
      />
      <Button title="Pick Deadline" onPress={() => setShowPicker(true)} />
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="datetime"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            setShowPicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}
      <Button title="Save Task" onPress={saveTask} disabled={!title} />
    </View>
  );
}