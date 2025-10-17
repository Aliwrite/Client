import { Link } from "expo-router";
import React from "react";
import { StyleSheet, ScrollView, Text, View, Image } from "react-native";
import { properties } from "@/data/properties";
import PropertyCard from "./PropertyCard";
import PropertyCardSlider from "./PropertyCardSlider";
import ImageSlider from "./ImageSlider";
import PropertTiles from "./PropertyTiles";
export default function GridView() {
  
  return (
    <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>Featured</Text>
      <View style={styles.categories}>
        <PropertyCardSlider properties={properties} />
      </View>
      <View style={styles.categories}>
        <Text style={styles.innerTitle}>Villas</Text>
        <ImageSlider images={properties[0].imageGallery} />
      </View>
      <Text style={styles.title}>Places Nearby</Text>
      <View style={styles.categories}>
        <PropertTiles properties={properties} />
      </View>
      <Text style={styles.title}>Top Picks</Text>
      <View style={styles.categories}>
        <PropertyCard properties={properties} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingBottom: 75,
  },
  categories: {
    flexDirection: "column",
    justifyContent: "center",
    position: "relative",
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 900,
    marginBottom: 12,
  },
  innerTitle: {
    fontSize: 22,
    fontWeight: 900,
    position: "absolute",
    top: 10,
    left: 10,
    zIndex: 1,
  },
});
