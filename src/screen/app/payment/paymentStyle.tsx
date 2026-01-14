import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f2f4f7',
  },
  container: {
    flex: 1,
    width: '100%',
    padding: 18,
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  /* Card ultra-compact + professional */
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 12,
    width: '88%',
    elevation: 2,
  },

  /* NEW: key:value row styles for name/persons */
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    width: '100%',
  },
  key: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6b7280',
    // width: 60,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginRight: 6,
  },
  valueText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1f2937',
    flex: 1,
  },

  value: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 2,
  },
  subLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 5,
  },
  // divider: {
  //   height: 1,
  //   width: '100%',
  //   backgroundColor: '#e5e7eb',
  //   marginVertical: 5,
  // },

  breakdownRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 4,
  },
  tag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#374151',
    backgroundColor: '#f3f4f6',
    paddingVertical: 3,
    paddingHorizontal: 7,
    borderRadius: 6,
    overflow: 'hidden',
  },

  amount: {
    fontSize: 20,
    fontWeight: '900',
    color: '#16a34a',
    textAlign: 'center',
    marginTop: 2,
  },
  amountLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },

  label: {
    fontSize: 10,
    color: '#777',
    marginBottom: 1,
  },
  subValue: {
    fontSize: 13,
    color: '#555',
    marginBottom: 2,
  },
  totalLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#555',
  },
  totalAmount: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1a7f37',
  },
  errorText: {
    fontSize: 14,
    color: 'red',
    fontWeight: '600',
  },

  /* QR balanced size */
  qrContainer: {
    alignItems: 'center',
    width: '100%',
    // marginBottom: 18,
  },
  qrLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  qrBox: {
    width: 300,
    height: 300,
    backgroundColor: '#fff',
    borderRadius: 18,
    elevation: 6,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6,
    marginBottom: 10,
  },
  qrImage: {
    width: 285,
    height: 285,
  },
  upiText: {
    fontSize: 12,
    color: '#444',
    fontWeight: '500',
  },

  /* Button */
  doneButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 11,
    borderRadius: 10,
    elevation: 3,
    width: '100%',
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: '90%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  receiptLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  receiptValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
  },
  breakText: {
    fontSize: 12,
    marginVertical: 2,
  },
  totalAmountText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#16a34a',
    textAlign: 'center',
    marginVertical: 10,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  printBtn: {
    flex: 1,
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  printBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
  closeBtn: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeBtnText: {
    fontWeight: '700',
    color: '#111',
  },
  printerItem: {
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#f3f4f6',
    marginVertical: 4,
  },
  printerActive: {
    backgroundColor: '#dbeafe',
  },
  printerText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111',
  },
  paper: {
    backgroundColor: '#FFF',
    width: 280, // Mimics 58mm relative to screen
    alignSelf: 'center',
    padding: 15,
    // Add a slight shadow to make it look like paper sitting on the app
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  receiptText: {
    fontFamily: Platform.OS === 'android' ? 'monospace' : 'Courier',
    fontSize: 12,
    color: '#000',
  },
  bold: {
    fontWeight: 'bold',
  },
  center: {
    textAlign: 'center',
    width: '100%',
  },
  totalBox: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    paddingVertical: 5,
    marginVertical: 5,
  },
  tearEdge: {
    borderTopWidth: 2,
    borderStyle: 'dotted',
    borderColor: '#CCC',
    marginBottom: 10,
  },
  receiptContainer: {
    width: 384, // 58mm thermal width (VERY IMPORTANT)
    padding: 10,
    backgroundColor: '#fff',
  },
  title: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
  },
  subTitle: {
    textAlign: 'center',
    fontSize: 12,
    marginBottom: 6,
  },
  divider: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    marginVertical: 6,
  },
  // bold: {
  //   fontWeight: 'bold',
  // },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  // center: {
  //   textAlign: 'center',
  //   marginTop: 4,
  // },
});

export default styles;