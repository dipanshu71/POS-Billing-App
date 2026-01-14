import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTicketForm } from './hooks/useTicketForm';
import useCreateTicket from './hooks/useCreateTicket';
import TextField from '../../../components/TextField';
import Button from '../../../components/Button';
import { SCREEN } from '../../../navigation/screen-name';

const GIRL_STAG_PRICE = 2000;
const BOY_STAG_PRICE = 3000;
const COUPLE_STAG_PRICE = 5000;
const MALE_PRICE = 3000;    // Different price for male
const FEMALE_PRICE = 2000;  // Different price for female
const CHILD_PRICE = 0;

const STAG_TYPE_OPTIONS: any = [
  { label: 'Girl Stag', value: 'girlStag' },
  { label: 'Boy Stag', value: 'boyStag' },
  { label: 'Couple Stag', value: 'coupleStag' },
  { label: 'Family Stag', value: 'familyStag' },
];

type StagType = 'girlStag' | 'boyStag' | 'coupleStag' | 'familyStag';

function Home() {
  const navigation = useNavigation<any>();

  const ticketMutation = useCreateTicket((data, payload) => {
    navigation.navigate(SCREEN.PAYMENT, {
      ticketData: payload,
      apiResponse: data,
    });
    formik.resetForm();
  });

  const formik = useTicketForm(values => {
    const totalPersons = calculateTotalPersons(values);
    const totalAmount = calculateTotalAmount(values);
    const payload = {
      date: currentDate,
      name: values.visitorName,
      phone: values.phone,
      email: values.email,
      stagType: values.stagType,
      totalMale: values.totalMale,
      totalFemale: values.totalFemale,
      totalChild: values.totalChild,
      totalCouple: values.totalCouple,
      numberOfPersons: totalPersons,
      totalAmount,
    };

    ticketMutation.createTicket(payload);
  });

  const { values, touched, errors, handleChange, handleSubmit, handleBlur, setFieldValue } = formik;

  const currentDate = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const calculateTotalPersons = (v: typeof values) => {
    const m = parseInt(v.totalMale.toString(), 10) || 0;
    const f = parseInt(v.totalFemale.toString(), 10) || 0;
    const c = parseInt(v.totalChild.toString(), 10) || 0;
    const cp = parseInt(v.totalCouple.toString(), 10) || 0;

    switch (v.stagType as StagType) {
      case 'girlStag':
        return f;
      case 'boyStag':
        return m;
      case 'coupleStag':
        return cp * 2;
      case 'familyStag':
      default:
        return m + f + c + cp * 2;
    }
  };

  const calculateTotalAmount = (v: typeof values) => {
    const m = parseInt(v.totalMale.toString(), 10) || 0;
    const f = parseInt(v.totalFemale.toString(), 10) || 0;
    const c = parseInt(v.totalChild.toString(), 10) || 0;
    const cp = parseInt(v.totalCouple.toString(), 10) || 0;

    switch (v.stagType as StagType) {
      case 'girlStag':
        return f * GIRL_STAG_PRICE;
      case 'boyStag':
        return m * BOY_STAG_PRICE;
      case 'coupleStag':
        return cp * COUPLE_STAG_PRICE;
      case 'familyStag':
      default:
        return (m * MALE_PRICE) + (f * FEMALE_PRICE) + (cp * 2 * MALE_PRICE);
    }
  };

  return (
    <View style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>

        {/* FORM CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Ticket Form</Text>

          <TextField
            label="Visitor Name"
            required
            placeholder="Enter Name"
            value={values.visitorName}
            onChangeText={handleChange('visitorName')}
            onBlur={handleBlur('visitorName')}
            error={touched.visitorName && errors.visitorName ? errors.visitorName : ''}
          />

          <TextField
            label="Mobile"
            required
            placeholder="Enter 10 digit number"
            value={values.phone}
            onChangeText={handleChange('phone')}
            onBlur={handleBlur('phone')}
            type="number"
            maxLength={10}
            error={touched.phone && errors.phone ? errors.phone : ''}
          />

          <TextField
            label="Email (Optional)"
            placeholder="Enter Email"
            value={values.email}
            onChangeText={handleChange('email')}
            onBlur={handleBlur('email')}
            maxLength={60}
          />

          {/* RADIO BUTTONS */}
          <Text style={styles.sectionHeader}>Stag Type</Text>
          <View style={styles.radioWrapper}>
            {STAG_TYPE_OPTIONS.map((option: any) => (
              <TouchableOpacity
                key={option.value}
                style={styles.radioButton}
                onPress={() => setFieldValue('stagType', option.value)}
              >
                <View style={styles.radioCircle}>
                  {values.stagType === option.value && (
                    <View style={styles.selectedRadioCircle} />
                  )}
                </View>
                <Text style={styles.radioLabel}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {touched.stagType && errors.stagType && (
            <Text style={styles.errorText}>{errors.stagType}</Text>
          )}
        </View>

        {/* COUNTS CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Ticket Details</Text>
          <View style={styles.row}>

            {(values.stagType as StagType  === 'boyStag' || values.stagType as StagType === 'familyStag') && (
              <View style={styles.counterBox}>
                <Text style={styles.label}>Male</Text>
                <TextField
                  value={values.totalMale.toString()}
                  onChangeText={handleChange('totalMale')}
                  onBlur={handleBlur('totalMale')}
                  type="number"
                  maxLength={3}
                  containerStyles={{ marginTop: 0 }}
                />
              </View>
            )}

            {(values.stagType as StagType === 'girlStag' || values.stagType as StagType === 'familyStag') && (
              <View style={styles.counterBox}>
                <Text style={styles.label}>Female</Text>
                <TextField
                  value={values.totalFemale.toString()}
                  onChangeText={handleChange('totalFemale')}
                  onBlur={handleBlur('totalFemale')}
                  type="number"
                  maxLength={3}
                  containerStyles={{ marginTop: 0 }}
                />
              </View>
            )}

            {(values.stagType as StagType === 'coupleStag') && (
              <View style={styles.counterBox}>
                <Text style={styles.label}>Couples</Text>
                <TextField
                  value={values.totalCouple.toString()}
                  onChangeText={handleChange('totalCouple')}
                  onBlur={handleBlur('totalCouple')}
                  type="number"
                  maxLength={3}
                  containerStyles={{ marginTop: 0 }}
                />
              </View>
            )}

            {(values.stagType as StagType === 'familyStag') && (
              <View style={styles.counterBox}>
                <Text style={styles.label}>Child</Text>
                <TextField
                  value={values.totalChild.toString()}
                  onChangeText={handleChange('totalChild')}
                  onBlur={handleBlur('totalChild')}
                  type="number"
                  maxLength={3}
                  containerStyles={{ marginTop: 0 }}
                />
              </View>
            )}

          </View>
        </View>

        {/* SUMMARY CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Persons:</Text>
            <Text style={styles.summaryValue}>{calculateTotalPersons(values)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Cover</Text>
            <Text style={styles.summaryValue}>0</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Amount:</Text>
            <Text style={styles.summaryTotal}>₹ {calculateTotalAmount(values)}</Text>
          </View>
        </View>

        {/* SUBMIT BUTTON */}
        <Button
          style={[styles.saveButton, ticketMutation.isCreating && styles.btnDisabled]}
          onPress={handleSubmit}
          disabled={ticketMutation.isCreating}
          title='Save & View QR'
          loading={ticketMutation.isCreating}
         />

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#e7edecff',  },
  scrollContainer: { paddingHorizontal: 12, paddingBottom: 100, paddingTop: 18 },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 18,
    elevation: 2,
    borderWidth: 0.6,
    borderColor: '#00000015',
  },

  cardTitle: { fontSize: 25, fontWeight: '700', color: '#222', marginBottom: 14, textAlign: "center" },
  sectionHeader: { fontSize: 15, fontWeight: '600', color: '#444', marginTop: 18, marginBottom: 8 },

  radioWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    elevation: 1.5,
    borderWidth: 0.6,
    borderColor: '#00000015',
  },

  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#f8fcfc',
    borderColor: '#007bff30',
    marginBottom: 10,
  },

  radioCircle: {
    height: 18,
    width: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#007bff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  selectedRadioCircle: {
    height: 9,
    width: 9,
    borderRadius: 4.5,
    backgroundColor: '#007bff',
  },

  radioLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
  },

  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  counterBox: { flex: 1 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6, color:'#555' },

  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  summaryLabel: { fontSize: 15, color: '#555' },
  summaryValue: { fontSize: 15, fontWeight: '700', color: '#222' },
  summaryTotal: { fontSize: 17, fontWeight: '700', color: '#2e7d32' },

  saveButton: {
    marginTop: 8,
    backgroundColor: '#065084',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 3,
  },

  btnDisabled: {
    backgroundColor: '#8fbfff70',
    elevation: 0,
  },

  saveButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },

  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
});

export default Home;