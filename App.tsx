/**
 * React Native Calculator App
 * Responsive UI + Basic & Advanced Operations
 * Built with Functional Components + Hooks
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  // --- States ---
  const [expression, setExpression] = useState(''); // Full math expression (e.g. 12+3)
  const [result, setResult] = useState(''); // Calculated result

  /**
   * Handles button press for numbers and operators.
   */
  const handlePress = (value) => {
    setExpression(expression + value);
  };

  /**
   * Clears both expression and result.
   */
  const handleClear = () => {
    setExpression('');
    setResult('');
  };

  /**
   * Evaluates the current expression safely.
   */
  const handleEqual = () => {
    try {
      // Using Function constructor instead of eval for safety
      const res = Function(`"use strict"; return (${expression})`)();
      setResult(res.toString());
    } catch (e) {
      setResult('Error');
    }
  };

  /**
   * Handles advanced operations like %, √, and power (^2).
   */
  const handleAdvanced = (op) => {
    let res = '';
    try {
      if (op === '%') {
        res = parseFloat(expression) / 100;
      } else if (op === '√') {
        res = Math.sqrt(parseFloat(expression));
      } else if (op === 'x²') {
        res = Math.pow(parseFloat(expression), 2);
      }
      setResult(res.toString());
    } catch (e) {
      setResult('Error');
    }
  };

  // Get screen width for responsive button sizing
  const buttonWidth = Dimensions.get('window').width / 4 - 20;

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        {/* --- Display Area --- */}
        <View style={styles.displayContainer}>
          <Text style={styles.expressionText}>{expression || '0'}</Text>
          <Text style={styles.resultText}>{result}</Text>
        </View>

        {/* --- Buttons Area --- */}
        <View style={styles.buttonsContainer}>
          {/* Row 1 */}
          <View style={styles.row}>
            <CalcButton title="C" color="#f44336" onPress={handleClear} width={buttonWidth} />
            <CalcButton title="√" onPress={() => handleAdvanced('√')} width={buttonWidth} />
            <CalcButton title="x²" onPress={() => handleAdvanced('x²')} width={buttonWidth} />
            <CalcButton title="/" color="#2196f3" onPress={() => handlePress('/')} width={buttonWidth} />
          </View>

          {/* Row 2 */}
          <View style={styles.row}>
            <CalcButton title="7" onPress={() => handlePress('7')} width={buttonWidth} />
            <CalcButton title="8" onPress={() => handlePress('8')} width={buttonWidth} />
            <CalcButton title="9" onPress={() => handlePress('9')} width={buttonWidth} />
            <CalcButton title="*" color="#2196f3" onPress={() => handlePress('*')} width={buttonWidth} />
          </View>

          {/* Row 3 */}
          <View style={styles.row}>
            <CalcButton title="4" onPress={() => handlePress('4')} width={buttonWidth} />
            <CalcButton title="5" onPress={() => handlePress('5')} width={buttonWidth} />
            <CalcButton title="6" onPress={() => handlePress('6')} width={buttonWidth} />
            <CalcButton title="-" color="#2196f3" onPress={() => handlePress('-')} width={buttonWidth} />
          </View>

          {/* Row 4 */}
          <View style={styles.row}>
            <CalcButton title="1" onPress={() => handlePress('1')} width={buttonWidth} />
            <CalcButton title="2" onPress={() => handlePress('2')} width={buttonWidth} />
            <CalcButton title="3" onPress={() => handlePress('3')} width={buttonWidth} />
            <CalcButton title="+" color="#2196f3" onPress={() => handlePress('+')} width={buttonWidth} />
          </View>

          {/* Row 5 */}
          <View style={styles.row}>
            <CalcButton title="%" onPress={() => handleAdvanced('%')} width={buttonWidth} />
            <CalcButton title="0" onPress={() => handlePress('0')} width={buttonWidth} />
            <CalcButton title="." onPress={() => handlePress('.')} width={buttonWidth} />
            <CalcButton title="=" color="#4caf50" onPress={handleEqual} width={buttonWidth} />
          </View>
        </View>
      </View>
    </SafeAreaProvider>
  );
};

/**
 * Reusable Button Component
 */
const CalcButton = ({ title, onPress, color = '#333', width }) => {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: 'transparent', width: width }]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: color }]}>{title}</Text>
    </TouchableOpacity>
  );
};

/**
 * Stylesheet
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 10,
    justifyContent: 'flex-end',
  },
  displayContainer: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  expressionText: {
    fontSize: 28,
    textAlign: 'right',
    color: '#333',
  },
  resultText: {
    fontSize: 36,
    textAlign: 'right',
    color: '#000',
    fontWeight: 'bold',
  },
  buttonsContainer: {
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
    borderRadius: 35,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  buttonText: {
    fontSize: 22,
    fontWeight: '600',
  },
});

export default App;
