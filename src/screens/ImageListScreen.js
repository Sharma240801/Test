import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const API_URL = "https://dev3.xicomtechnologies.com/xttest/getdata.php";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const ITEM_WIDTH = SCREEN_WIDTH * 0.94; 

export default function ImageListScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [imageSizes, setImageSizes] = useState({});

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    setLoading(true);

    try {
      const url = `${API_URL}?user_id=108&offset=${offset}&type=popular`;
      const response = await fetch(url);
      const result = await response.json();

      const newImages = result.images;

      newImages.forEach((item) => {
        if (!imageSizes[item.xt_image]) {
          Image.getSize(
            item.xt_image,
            (w, h) => {
              const dynamicHeight = (h / w) * ITEM_WIDTH;

              setImageSizes((prev) => ({
                ...prev,
                [item.xt_image]: dynamicHeight,
              }));
            },
            () => {}
          );
        }
      });

      setData((prev) => [...prev, ...newImages]);
      setOffset((prev) => prev + 1);
    } catch (error) {
      console.log("Error:", error);
    }

    setLoading(false);
  };

  console.log('dataaaaaaaa', data)

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Details", { image: item.xt_image })}
      style={styles.card}
    >
      <Image
        source={{ uri: item.xt_image }}
        style={{
          width: "100%",
          height: imageSizes[item.xt_image] ,
        }}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        // key={"single"}
        ListFooterComponent={
          loading ? (
            <ActivityIndicator size="large" style={{ marginVertical: 20 }} />
          ) : (
            <TouchableOpacity onPress={loadImages}>
              <Text style={styles.loadMoreText}>Click here to load more</Text>
            </TouchableOpacity>
          )
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SCREEN_WIDTH * 0.03 },

  card: {
    width: "100%",
    marginBottom: 12,
    backgroundColor: "#eee",
    borderRadius: 12,
    overflow: "hidden",
  },

  loadMoreText: {
    color: "black",
    fontSize: SCREEN_WIDTH * 0.045,
    fontWeight: "600",
    alignSelf:'center'
  },
});
