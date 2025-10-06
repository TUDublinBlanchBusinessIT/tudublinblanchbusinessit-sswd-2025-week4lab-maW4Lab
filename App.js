import { SafeAreaView, Text, View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function App() {
  const gradePoints = { 'F': 0, 'D': 1.5, 'C': 2, 'C+': 2.75, 'B': 3, 'B+': 3.5, 'A': 4 };

  const [sswd, setSswd] = useState('D');
  const [ob, setOb] = useState('D');

  const credits = 5;
  const totalPossibleCredits = 10;

  function clickMe() {
    Alert.alert("this is the click me button");

    const totalGradeScores = (gradePoints[sswd.toUpperCase()] * credits) + (gradePoints[ob.toUpperCase()] * credits);
    const gpa = totalGradeScores / totalPossibleCredits;

    Alert.alert("Your GPA is " + gpa.toFixed(2));
  }

    const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f0f0f0',
    flex: 1,
  },
  title: {
    fontWeight: "bold",
    fontSize: 24,
    textAlign: "center",
    marginVertical: 20,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "black",
    padding: 10,
    borderRadius: 5,
    backgroundColor: 'yellow',
  },
  buttonContainer: {
    marginTop: 20,
  },
});


  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>GPA Calculator</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Maths</Text>
        <TextInput
          placeholder="Enter grade"
          onChangeText={setSswd}
          style={styles.textInput}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Organisational Behaviour</Text>
        <TextInput
          placeholder="Enter grade"
          onChangeText={setOb}
          style={styles.textInput}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Submit" onPress={clickMe} />
      </View>
    </SafeAreaView>
  );
}


