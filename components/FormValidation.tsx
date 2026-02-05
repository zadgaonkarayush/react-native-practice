import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
type Form = {
  name: string;
  password: string;
  confirmPassword: string;
};
type ErrorState = Partial<Form>;

const FormValidation = () => {
  const [form, setForm] = useState<Form>({
    name: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<ErrorState>({});
  const validate = () => {
    let tempErrors: ErrorState = {};
    if (!form.name) tempErrors.name = 'Name is required';

    if (!form.password) tempErrors.password = 'Password is required!';
    else if (form.password.length < 6)
      tempErrors.password = 'Password must be at least 6 characters';

    if (!form.confirmPassword)
      tempErrors.confirmPassword = 'Confirm Password is required';
    else if (form.confirmPassword !== form.password)
      tempErrors.confirmPassword = 'Confirm password is same as password!';

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      console.log('Form Submitted', form);
      Alert.alert('Your Form is submitted');
      setForm({
        name: '',
        password: '',
        confirmPassword: '',
      });
      setErrors({});
    }
  };
  const handleChange = (name: keyof Form, value: string): void => {
    setForm({ ...form, [name]: value });
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <View>
        <TextInput
          placeholder='Name'
          value={form.name}
          onChangeText={(v) => handleChange('name', v)}
          style={{
            borderWidth: 1,
            borderColor: 'black',
            margin: 10,
          }}
        />
        {errors.name && <Text style={{ color: 'red' }}>{errors.name}</Text>}
      </View>
      <View>
        <TextInput
          placeholder='Password'
          value={form.password}
          onChangeText={(v) => handleChange('password', v)}
          style={{
            borderWidth: 1,
            borderColor: 'black',
            margin: 10,
          }}
          secureTextEntry
        />
        {errors.password && (
          <Text style={{ color: 'red' }}>{errors.password}</Text>
        )}
      </View>
      <View>
        <TextInput
          placeholder='Confirm Password'
          value={form.confirmPassword}
          onChangeText={(v) => handleChange('confirmPassword', v)}
          style={{
            borderWidth: 1,
            borderColor: 'black',
            margin: 10,
          }}
          secureTextEntry
        />
        {errors.confirmPassword && (
          <Text style={{ color: 'red' }}>{errors.confirmPassword}</Text>
        )}
      </View>

      <TouchableOpacity
        style={{ width: 70, height: 20, backgroundColor: 'blue' }}
        onPress={handleSubmit}
      >
        <Text style={{ color: 'white' }}>Submit</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default FormValidation;
