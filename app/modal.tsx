import Ionicons from '@expo/vector-icons/Ionicons';
import { Audio } from 'expo-av';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';

const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY!;

export default function ModalScreen() {
  const router = useRouter();

  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Audio.requestPermissionsAsync();
  }, []);

  // 🎙️ START RECORDING
  const startRecording = async () => {
    try {
      setIsRecording(true);

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const rec = new Audio.Recording();
      await rec.prepareToRecordAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      await rec.startAsync();

      setRecording(rec);
    } catch (err) {
      console.error('Start recording error:', err);
    }
  };

  // ⏹ STOP + TRANSCRIBE
  const stopRecording = async () => {
    try {
      if (!recording) return;

      setIsRecording(false);
      setLoading(true);

      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      setRecording(null);

      if (!uri) return;

      const text = await transcribeAudio(uri);
      console.log(text, '****');
      setTranscript(text);
      splitTasks(text);
    } catch (err) {
      console.error('Stop recording error:', err);
    } finally {
      setLoading(false);
    }
  };

  // 🤖 OPENAI WHISPER
  const transcribeAudio = async (uri: string): Promise<string> => {
    const formData = new FormData();

    formData.append('file', {
      uri,
      name: 'audio.m4a',
      type: 'audio/m4a',
    } as any);

    formData.append('model', 'whisper-1');

    const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: formData,
    });

    const data = await res.json();
    return data.text || '';
  };

  // ✂️ SPLIT NATURAL LANGUAGE INTO TASKS
  const splitTasks = (text: string) => {
    const parsed = text
      .split(/,| and /i)
      .map(t => t.trim())
      .filter(Boolean);

    setTasks(parsed);
  };

  // ✅ SUBMIT
  const handleAddTasks = () => {
    console.log('TASKS:', tasks);

    // TODO:
    // Save into global store / backend

    router.dismissAll();
  };

  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Add Tasks</Text>

      {/* 🎙️ MIC BUTTON */}
      <Pressable
        onPress={isRecording ? stopRecording : startRecording}
        style={[
          styles.micButton,
          isRecording && styles.micRecording,
        ]}
      >
        <Ionicons
          name={isRecording ? 'stop' : 'mic-outline'}
          size={28}
          color="#ffffff"
        />
      </Pressable>

      <Text style={styles.helper}>
        {isRecording
          ? 'Listening... tap to stop'
          : 'Tap to speak'}
      </Text>

      {loading && <Text>Transcribing…</Text>}

      {transcript && (
        <TextInput
          label="Transcript"
          value={transcript}
          multiline
          mode="outlined"
          style={styles.input}
        />
      )}

      {tasks.length > 0 && (
        <View style={styles.taskPreview}>
          <Text variant="titleMedium">Detected Tasks</Text>
          {tasks.map((task, i) => (
            <Text key={i}>• {task}</Text>
          ))}
        </View>
      )}

      {tasks.length > 0 && (
        <Pressable style={styles.addButton} onPress={handleAddTasks}>
          <Text style={styles.addText}>Add Tasks</Text>
        </Pressable>
      )}
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 20,
  },

  micButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#0ea4e6',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },

  micRecording: {
    backgroundColor: '#ef4444',
  },

  helper: {
    textAlign: 'center',
    color: '#64748b',
  },

  input: {
    backgroundColor: '#ffffff',
  },

  taskPreview: {
    gap: 6,
  },

  addButton: {
    marginTop: 'auto',
    backgroundColor: '#0ea4e6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  addText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
