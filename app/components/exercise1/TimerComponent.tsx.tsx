import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function TimerComponent() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
    } else if (!isRunning && interval) {
      clearInterval(interval);
    }
     // Hint: Use setInterval and remember to clear it in the cleanup function
   
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{seconds}s</Text>
      <Button
        title={isRunning ? 'Stop' : 'Start'}
        onPress={() => setIsRunning(!isRunning)}
      />
      <Button title="Reset" onPress={() => setSeconds(0)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  timer: {
    fontSize: 48,
    fontWeight: 'bold',
  },
});