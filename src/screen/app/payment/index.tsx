import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
  Alert,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import paymentStyle from './paymentStyle';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SCREEN } from '../../../navigation/screen-name';
import Button from '../../../components/Button';
import {
  BLEPrinter,
  USBPrinter,
  NetPrinter,
} from 'react-native-thermal-receipt-printer';
import RNFS from 'react-native-fs';
import ViewShot from 'react-native-view-shot';
import Share from 'react-native-share';

const Payment = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const [showModal, setShowModal] = React.useState(false);
  const { ticketData, apiResponse } = route.params || {};
  const [printers, setPrinters] = React.useState<any[]>([]);
  const [currentPrinter, setCurrentPrinter] = React.useState<any>(null);

  const sourceA = apiResponse?.data || {};
  const sourceB = apiResponse || {};
  const sourceC = ticketData || {};
  const viewShotRef = useRef(null);

  React.useEffect(() => {
    BLEPrinter.init().then(() => {
      BLEPrinter.getDeviceList().then(list => {
        setPrinters(list);
        // P10 Auto-connect logic:
        const inner = list.find(p => p.device_name === 'InnerPrinter' || p.device_name.includes('P10'));
        if (inner) {
          connectPrinter(inner);
        }
      });
    });
  }, []);

  const connectPrinter = (printer: any) => {
    BLEPrinter.connectPrinter(printer.inner_mac_address)
      .then(() => {
        setCurrentPrinter(printer);
      })
      .catch(err => console.log('Connect error', err));
  };

  const getName = () =>
    sourceA.name ||
    sourceA.visitorName ||
    sourceB.name ||
    sourceB.visitorName ||
    sourceC.name ||
    'N/A';

  const getTotalPersons = () =>
    sourceA.numberOfPersons ||
    sourceA.totalPersons ||
    sourceB.numberOfPersons ||
    sourceB.totalPersons ||
    sourceC.numberOfPersons ||
    '0';

  const getTotalAmount = () =>
    sourceA.totalAmount || sourceB.totalAmount || sourceC.totalAmount || '0';

  const getMale = () => sourceA.male || sourceB.male || sourceC.male || 0;
  const getFemale = () =>
    sourceA.female || sourceB.female || sourceC.female || 0;
  const getChild = () => sourceA.child || sourceB.child || sourceC.child || 0;
  const getCouple = () =>
    sourceA.couple || sourceB.couple || sourceC.couple || 0;

  const getMobile = () =>
    sourceA.mobile ||
    sourceA.phone ||
    sourceB.mobile ||
    sourceB.phone ||
    sourceC.mobile ||
    sourceC.phone ||
    'N/A';

  const getEmail = () =>
    sourceA.email || sourceB.email || sourceC.email || 'N/A';

  const getStagType = () => {
    const rawType =
      sourceA.stagType || sourceB.stagType || sourceC.stagType || '';

    return String(rawType).toLowerCase();
  };

  const getDisplayType = () => {
    switch (stagType) {
      case 'boystag':
        return 'Male Stag';
      case 'girlstag':
        return 'Girl Stag';
      case 'couplestag':
        return 'Couple Stag';
      case 'familystag':
        return 'Family Stag';
      default:
        return 'General';
    }
  };

  const name = getName();
  const totalPersons = getTotalPersons();
  const totalAmount = getTotalAmount();
  const mobile = getMobile();
  const email = getEmail();
  const stagType = getStagType();
  const displayType = getDisplayType();

  const maleCount =
    stagType === 'boystag' || stagType === 'familystag'
      ? Number(sourceA.totalMale ?? sourceB.totalMale ?? sourceC.totalMale ?? 0)
      : 0;

  const femaleCount =
    stagType === 'girlstag' || stagType === 'familystag'
      ? Number(
          sourceA.totalFemale ??
            sourceB.totalFemale ??
            sourceC.totalFemale ??
            0,
        )
      : 0;

  const childCount =
    stagType === 'familystag'
      ? Number(
          sourceA.totalChild ?? sourceB.totalChild ?? sourceC.totalChild ?? 0,
        )
      : 0;

  const coupleCount =
    stagType === 'couplestag'
      ? Number(
          sourceA.totalCouple ??
            sourceB.totalCouple ??
            sourceC.totalCouple ??
            0,
        )
      : 0;

  if (!ticketData && !apiResponse) {
    return (
      <View style={paymentStyle.container}>
        <Text style={paymentStyle.errorText}>No Ticket Data Found</Text>
      </View>
    );
  }

  const ReceiptRow = ({ label, value }: any) => (
    <View style={paymentStyle.receiptRow}>
      <Text style={paymentStyle.receiptLabel}>{label}</Text>
      <Text style={paymentStyle.receiptValue}>{value}</Text>
    </View>
  );

  const handlePrint = async () => {
    if (!currentPrinter?.inner_mac_address) {
      Alert.alert('Printer not connected', 'Please connect the printer first');
      return;
    }

    // 58mm printers usually have 32 characters per line
    const MAX_CHARS = 32;

    const formatRow = (label: string, value: any) => {
      const labelStr = String(label);
      const valueStr = String(value);
      const spaceNeeded = MAX_CHARS - labelStr.length - valueStr.length;
      const padding = spaceNeeded > 0 ? " ".repeat(spaceNeeded) : " ";
      return `${labelStr}${padding}${valueStr}\n`;
    };

    const formatCenter = (text: string) => {
      const padding = Math.floor((MAX_CHARS - text.length) / 2);
      const leftPad = " ".repeat(padding > 0 ? padding : 0);
      return `${leftPad}${text}\n`;
    };

    try {
      let printData = "";

      // 1. Header (Centered & Bold)
      // printData += "<C><B>MC-POS</B></C>\n";
      printData += "<C>Hotel Anantara</C>\n";
      // printData += "<C>135 Shady Oaks Dr, Richmond</C>\n";
      // printData += "<C>+91 8129931286</C>\n";
      printData += "--------------------------------\n";

      // 2. Receipt Info Section
      printData += formatRow("Hotel:", "Hotel Anantara");
      printData += formatRow("Date:", new Date().toLocaleDateString());
      printData += formatRow("Time:", new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));
      printData += "--------------------------------\n";

      // 3. Visitor Details
      printData += "<B>Visitor Details</B>\n";
      printData += formatRow("Name:", name.substring(0, 20));
      printData += formatRow("Mobile:", mobile.substring(0, 15));
      printData += formatRow("Type:", displayType);
      printData += "--------------------------------\n";

      // 4. Ticket Details
      printData += "<B>Ticket Breakdown</B>\n";
      printData += formatRow("Total Persons:", totalPersons);
      
      // Add category breakdown
      if (maleCount > 0) printData += formatRow("Male:", maleCount);
      if (femaleCount > 0) printData += formatRow("Female:", femaleCount);
      if (childCount > 0) printData += formatRow("Child:", childCount);
      if (coupleCount > 0) printData += formatRow("Couple:", coupleCount);
      
      printData += "--------------------------------\n";

      // 5. Payment Details
      printData += "<B>Payment Details</B>\n";
      printData += formatRow("SUB TOTAL:", `Rs ${totalAmount}`);
      printData += "<B>" + formatRow("GRAND TOTAL:", `Rs ${totalAmount}`) + "</B>";
      printData += formatRow("PAID:", `Rs ${totalAmount}`);
      printData += formatRow("BALANCE:", "Rs 0.00");
      printData += "--------------------------------\n";

      // 6. Payment Method
      // printData += "<B>Payment Method: Cash</B>\n";
      // printData += "--------------------------------\n";

      // 7. Footer
      printData += "\n<C>Thank You for Visiting</C>\n";
      printData += "<C>Hotel Anantara</C>\n";
      
      // 8. Contact Info
      // printData += "\n<C>Scan QR to Pay</C>\n";
      printData += "<C>UPI: gauravg530-1@okicici</C>\n";
      
      // 9. Paper Feed (Essential to see the bottom of the receipt)
      printData += "\n\n\n\n";

      // Send everything in one single call to prevent buffer loss
      await BLEPrinter.printText(printData);
      Alert.alert("Success", "Receipt printed successfully!");

    } catch (err) {
      console.log('Print error', err);
      Alert.alert('Print Failed', 'Printer buffer busy or disconnected: ' + err);
    }
  };

  return (
    <View style={paymentStyle.safeArea}>
      <View style={paymentStyle.container}>
        {/* Small professional card */}
        <View style={paymentStyle.card}>
          <View style={paymentStyle.row}>
            <Text style={paymentStyle.key}>Name:</Text>
            <Text style={paymentStyle.valueText}>{name}</Text>
          </View>

          <View style={paymentStyle.row}>
            <Text style={paymentStyle.key}>Persons:</Text>
            <Text style={paymentStyle.valueText}>{totalPersons}</Text>
          </View>

          <View style={paymentStyle.breakdownRow}>
            {maleCount > 0 && (
              <Text style={paymentStyle.tag}>👨 {maleCount}</Text>
            )}
            {femaleCount > 0 && (
              <Text style={paymentStyle.tag}>👩 {femaleCount}</Text>
            )}
            {childCount > 0 && (
              <Text style={paymentStyle.tag}>🧒 {childCount}</Text>
            )}
            {coupleCount > 0 && (
              <Text style={paymentStyle.tag}>💑 {coupleCount}</Text>
            )}
          </View>

          <View style={paymentStyle.divider} />

          <Text style={paymentStyle.amount}>₹ {totalAmount}</Text>
        </View>

        {/* Bigger professional QR section */}
        <View style={paymentStyle.qrContainer}>
          <Text style={paymentStyle.qrLabel}>Scan to Pay</Text>
          <View style={paymentStyle.qrBox}>
            <Image
              source={require('../../../assess/images/QR-Code-For-Hotel.png')}
              style={paymentStyle.qrImage}
              resizeMode="contain"
            />
          </View>
          <Text style={paymentStyle.upiText}>gauravg530-1@okicici</Text>
        </View>

        <Modal
          visible={showModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowModal(false)}
        >
          <View style={paymentStyle.modalOverlay}>
            <View style={paymentStyle.modalCard}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={paymentStyle.modalTitle}>Payment Receipt</Text>

                <ReceiptRow label="Name" value={name} />
                <ReceiptRow label="Date" value={new Date().toLocaleString()} />
                <ReceiptRow label="Mobile" value={mobile} />
                <ReceiptRow label="Email" value={email} />
                <ReceiptRow label="Type" value={displayType} />
                <ReceiptRow label="Total Persons" value={totalPersons} />

                <View style={paymentStyle.divider} />

                <Text style={paymentStyle.sectionTitle}>
                  Category Breakdown
                </Text>
                <View style={paymentStyle.breakdownRow}>
                  {stagType === 'girlstag' && (
                    <Text style={paymentStyle.tag}>
                      👩 Female {femaleCount}
                    </Text>
                  )}
                  {stagType === 'boystag' && (
                    <Text style={paymentStyle.tag}>👨 Male {maleCount}</Text>
                  )}
                  {stagType === 'couplestag' && (
                    <Text style={paymentStyle.tag}>
                      💑 Couple {coupleCount}
                    </Text>
                  )}
                  {stagType === 'familystag' && (
                    <>
                      {maleCount > 0 && (
                        <Text style={paymentStyle.tag}>
                          👨 Male {maleCount}
                        </Text>
                      )}
                      {femaleCount > 0 && (
                        <Text style={paymentStyle.tag}>
                          👩 Female {femaleCount}
                        </Text>
                      )}
                      {childCount > 0 && (
                        <Text style={paymentStyle.tag}>
                          🧒 Child {childCount}
                        </Text>
                      )}
                    </>
                  )}
                </View>
                <View style={paymentStyle.divider} />

                <Text style={paymentStyle.totalAmountText}>
                  Total: ₹ {totalAmount}
                </Text>

                <Text style={paymentStyle.sectionTitle}>Select Printer</Text>

                {printers.length === 0 && (
                  <Text style={{ fontSize: 12, color: '#777' }}>
                    No printers found
                  </Text>
                )}

                {printers.map(printer => (
                  <TouchableOpacity
                    key={printer.inner_mac_address}
                    style={[
                      paymentStyle.printerItem,
                      currentPrinter?.inner_mac_address ===
                        printer.inner_mac_address && paymentStyle.printerActive,
                    ]}
                    onPress={() => connectPrinter(printer)}
                  >
                    <Text style={paymentStyle.printerText}>
                      {printer.device_name || 'Unknown Printer'}
                    </Text>
                  </TouchableOpacity>
                ))}

                <View style={paymentStyle.modalBtnRow}>
                  <TouchableOpacity
                    style={paymentStyle.printBtn}
                    onPress={handlePrint}
                  >
                    <Text style={paymentStyle.printBtnText}>🖨 Print</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={paymentStyle.closeBtn}
                    onPress={() => {
                      setShowModal(false);
                      navigation.navigate(SCREEN.HOME as never);
                    }}
                  >
                    <Text style={paymentStyle.closeBtnText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* Done button */}
        <Button
          title="Done"
          style={paymentStyle.doneButton}
          onPress={() => setShowModal(true)}
        />
      </View>
    </View>
  );
};

export default Payment;