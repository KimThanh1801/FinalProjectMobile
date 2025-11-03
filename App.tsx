import { StyleSheet, View, SafeAreaView, StatusBar } from 'react-native';
import Parent from './android/app/src/Components/Parent';
import SolveLinearEquation from './android/app/src/Components/solveLinearEquation';
import Calculator from './android/app/src/Components/Calculator';
import CalculatorCopy from './android/app/src/Components/CalculatorCopy';
import HealthPeople from './android/app/src/Components/healthPeople';
import Layout from './android/app/src/Components/Layout';
import LayoutWeb from './android/app/src/Components/LayoutWeb';
import Cell from './android/app/src/Components/Cell';
import Product from './android/app/src/Components/Product';
import Student from './android/app/src/Components/Student';
import FinalProject from './android/app/src/Components/FinalProject';




function App(): JSX.Element {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F9F9" />
      <View style={styles.container}>
        {/* <Parent /> */}
        {/* <SolveLinearEquation/> */}
        {/* <Calculator/> */}
        {/* <CalculatorCopy/> */}
        {/* <HealthPeople/> */}
        {/* <Layout/> */}
        {/* <LayoutWeb/> */}
        {/* <Cell/> */}
        {/* <Product/> */}
        {/* <Student/> */}
        <FinalProject/>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start', // hiển thị từ trên xuống
    alignItems: 'stretch',         // kéo TextInput full width
    padding: 20,
  },
});

export default App;
