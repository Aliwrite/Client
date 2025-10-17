import { StyleSheet, ScrollView, Text, View, Image } from "react-native";
import React from "react";
import { Link } from "expo-router";
import CallButton from "./CallButton";
import WhatsAppButton from "./WhatsappButton";

const PropertyTiles = ({ properties }) => {
  return (
    <View>
      <View>
        {properties.map((property) => (
          <Link
            key={property.id}
            style={styles.propertyCard}
            href={`/property/${property.id}`}
          >
            <View style={styles.propertyImageContainer}>
                <Image source={{ uri: property.imageGallery[0] }} style={styles.mainImage} />
                <View style={styles.favbtnContainer}>
                    <Image source={require("../assets/images/heart-outline.png")} style={styles.favbtn} />
                </View>
            </View>
            <View style={styles.propertyDetails}>
                <View style={styles.detailRow}>
                    <Text style={styles.propertyPrice}>
                    {property.price} {property.currency}
                    </Text>
                    <Text>
                        {`${property.specs.size.value} ${property.specs.size.unit}`}
                    </Text>
                </View>
                <View>
                    <Text style={styles.propertySpecs}>
                        {property.specs.beds} • {property.specs.baths} • {property.specs.builtYear} • {property.specs.size.value} {property.specs.size.unit}
                    </Text>
                </View>
                <Text style={styles.propertyLocation}>
                {property.location.area}
                </Text>
                <Text style={styles.propertyLocation}>
                {property.location.city}
                </Text>
                <View style={styles.buttonContainer}>
                    <CallButton
                    phoneNumber={property.agent.phoneNumber}
                    image={require("../assets/images/phone-icon.png")}
                    />
                    <WhatsAppButton
                    phoneNumber={property.agent.whatsappNumber}
                    message={property.agent.message}
                    image={require("../assets/images/whatsapp-dark.png")}
                    />
                </View>
            </View>
          </Link>
        ))}
      </View>
    </View>
  );
};

export default PropertyTiles;

const styles = StyleSheet.create({
  propertyCard: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingBottom: 16,
    overflow: "hidden",
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  propertyImageContainer: {
    position: 'relative',
  },
  mainImage: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
    borderRadius: 10,
  },
  favbtnContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#00000080',
    padding: 8,
    borderRadius: 25,
  },
  favbtn: {
    width: 10,
    height: 10,
  },
  propertyDetails: {
    height: '100%',
    padding: 8,
    position: 'relative',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  propertyPrice: {
    fontSize: 18,
    color: "#000000",
    fontWeight: 900,
  },
  propertySpecs: {
    fontSize: 14,
    color: "#6b6b6b",
    fontWeight: 600,
  },
  propertyLocation: {
    fontSize: 14,
    color: "#6b6b6b",
    fontWeight: 900,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    right: 8,
    flexDirection: "row",
    gap: 8,
  },
});