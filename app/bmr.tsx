//rnfs
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Bmr() {
  return (
    <ScrollView style={styles.container}>
      {/* Header แสดงรูปและชื่อแอพ */}
      <View style={styles.headerBmr}>
        <Image
          source={{
            uri: "https://images.pexels.com/photos/13767450/pexels-photo-13767450.jpeg",
          }}
          style={styles.imglogo}
        />
        <Text style={styles.headerTitle}>BMR Calculator</Text>
        <Text style={styles.headerSubTitle}>
          อัตราการเผาผลาญพลังงานพื้นฐานที่ร่างกายต้องการ
        </Text>
      </View>

      {/* ส่วนของการเลือกเพศ */}
      <View style={styles.genderbox}>
        <Text style={styles.genderTitle}>เพศ (Gender)</Text>
        <View style={styles.genderselect}>
          <TouchableOpacity style={styles.genderbtn}>
            <Image
              source={require("../assets/images/male.png")}
              style={styles.genderimg}
            />
            <Text>ชาย</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.genderbtn}>
            <Image
              source={require("../assets/images/female.png")}
              style={styles.genderimg}
            />
            <Text>หญิง</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ส่วนของการกรอกข้อมูล */}

      <View style={styles.whbox}>
        {/* ข้อความหัวข้อ */}
        <View style={styles.whtitle}>
          <Text style={styles.whtxt}>น้ําหนัก (kg)</Text>
          <Text style={styles.whtxt}>ส่วนสูง (cm)</Text>
        </View>
        {/* ช่องป้อนข้อมูล น้ําหนัก และส่วนสูง */}
        <View style={styles.whinput}>
          <TextInput
            style={styles.whinputt}
            placeholder="เช่น 70.50 . . ."
            keyboardType="numeric"
          />
          <TextInput
            style={styles.whinputt}
            placeholder="เช่น 175.50 . . ."
            keyboardType="numeric"
          />
        </View>
      </View>

      {/* ส่วนของการป้อนอายุ */}
      <View style={styles.agebox}>
        <Text style={styles.ageTitle}>อายุ (ปี)</Text>
        <TextInput
          style={styles.ageinput}
          placeholder="เช่น 25 . . ."
          keyboardType="numeric"
        />
      </View>

      {/* ส่วนของการคํานวณ */}
      <TouchableOpacity style={styles.btbmr}>
        <Text style={styles.txtbtbmr}>คํานวณ</Text>
      </TouchableOpacity>

      {/* ส่วนของการแสดงผล */}
      <View style={styles.resultbox}>
        <Text style={styles.resultTitle1}>Bmr ของคุณคือ</Text>
        <Text style={styles.resultTitle2}>0</Text>
        <Text style={styles.resultTitle3}>แคลอรี่ต่อ/วัน</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerSubTitle: {
    position: "absolute", //ให้วางตำแหน่งเป็นอิสระ
    bottom: 20, //ให้วางตำแหน่งห่างจากด้านล่าง
    left: 20, //ให้วางตำแหน่งห่างจากด้านซ้าย
    color: "#e3e1e1",
    fontFamily: "Kanit_400Regular",
  },
  headerTitle: {
    position: "absolute",
    bottom: 40,
    left: 20,
    fontSize: 28,
    fontWeight: "bold",
    color: "#e3e1e1",
    fontFamily: "Kanit_700Bold",
  },
  imglogo: {
    width: "100%",
    height: "100%",
  },
  headerBmr: {
    height: 200,
  },
  container: {
    flex: 1,
    backgroundColor: "#e3e1e1",
  },
  genderbox: {
    marginVertical: 20,
    marginHorizontal: 25,
  },
  genderTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
    fontFamily: "Kanit_400Regular",
    marginBottom: 10,
  },
  genderselect: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  genderimg: {
    width: 30,
    height: 30,
  },
  genderbtn: {
    width: "48%",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#ffffff",
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 3,
    padding: 15,
    borderRadius: 10,
  },
  whbox: {
    marginVertical: 5,
    marginHorizontal: 25,
  },
  whtitle: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  whinput: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  whtxt: {
    width: "48%",
    fontFamily: "Kanit_700Bold",
  },
  whinputt: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#e0dddd",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  agebox: {
    marginVertical: 5,
    marginHorizontal: 25,
  },
  ageTitle: {
    fontFamily: "Kanit_700Bold",
  },
  ageinput: {
    borderWidth: 1,
    borderColor: "#e0dddd",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  btbmr: {
    backgroundColor: "#83fd78",
    alignItems: "center",
    marginHorizontal: 25,
    paddingHorizontal: 12,
    borderRadius: 10,
    paddingVertical: 10,
  },
  txtbtbmr: {
    color: "#000000",
    fontFamily: "Kanit_700Bold",
  },
  resultbox: {
    marginHorizontal: 25,
    marginVertical: 15,
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingVertical: 25,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 3,
  },
  resultTitle1: {
    fontFamily: "Kanit_700Bold",
  },
  resultTitle2: {
    fontFamily: "Kanit_700Bold",
    fontSize: 30,
    color: "#f700ff",
  },
  resultTitle3: {
    fontFamily: "Kanit_400Regular",
    color: "#525252",
  },
});
