import { Text, View, Image, StyleSheet, Alert, FlatList, Modal, TouchableOpacity } from "react-native";
import SaveButton from "@/components/save_button";
import AddButton from "@/components/add_button";
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeleteButton from "@/components/delete_button";
import { colors } from "@/styles/colors";
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { Ionicons } from '@expo/vector-icons';

export default function Index() {

  const STORAGE_NAME = 'galeria';

  const [image, setImage] = useState<string | null>(null);
  const [listaFotos, setListaFotos] = useState<Array<string>>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const storeImage = async (value: string) => {
    try {
      const fotos = [...listaFotos, value];
      setListaFotos(fotos);
      await AsyncStorage.setItem(STORAGE_NAME, JSON.stringify(fotos));
      setImage(null);
      Alert.alert("Salvo com sucesso!")
    } catch (error) {
      console.error("Erro ao salvar a imagem");
    }
  };

  const getImage = async () => {
    try {
      const value = await AsyncStorage.getItem(STORAGE_NAME);
      if (value !== null) {
        setListaFotos(JSON.parse(value));
      }
    } catch (error) {
      console.error("Erro ao carregar as imagens")
    }
    ;
  }

  const removeImage = async (indice: number) => {
    try {
      const lista = [...listaFotos];
      lista.splice(indice, 1);
      if (lista.length > 0) {
        await AsyncStorage.setItem(STORAGE_NAME, JSON.stringify(lista));
        setListaFotos(lista);
      } else {
        await AsyncStorage.removeItem(STORAGE_NAME);
        setListaFotos([]);
      }
    } catch (error) {
      console.error('Erro ao remover a imagem')
    }
  }

  useEffect(() => {
    getImage();
  }, []);


  const addFoto = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const openImage = (uri: string) => {
    setSelectedImage(uri);
    setModalVisible(true);
  }

  return (
    <LinearGradient
      colors={[colors.background, '#374151']}
      style={styles.container}
    >
      <Text style={styles.title}>Galeria de Fotos</Text>
      <AddButton onPress={addFoto} />
      {image && (
        <Animatable.View animation="fadeInDown" style={styles.previewContainer}>
          <Image source={{ uri: image }} style={styles.previewImage} />
          <SaveButton onPress={() => storeImage(image)} />
        </Animatable.View>
      )}

      {listaFotos.length > 0 ? (
        <FlatList
          data={listaFotos}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          renderItem={({ item, index }) => (
            <Animatable.View animation="fadeInUp" style={styles.imageContainer}>
              <TouchableOpacity onPress={() => openImage(item)}>
                <Image source={{ uri: item }} style={styles.image} />
              </TouchableOpacity>
              <View style={styles.deleteButtonContainer}>
                <DeleteButton onPress={() => removeImage(index)} />
              </View>
            </Animatable.View>
          )}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="images-outline" size={50} color={colors.gray} />
          <Text style={styles.emptyText}>Nenhuma foto na galeria.</Text>
        </View>
      )}

      <Modal
        animationType="fade"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalContainer}>
          <Image source={{ uri: selectedImage }} style={styles.fullscreenImage} />
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setModalVisible(!modalVisible)}
          >
            <Ionicons name="close" size={30} color="black" />
          </TouchableOpacity>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
    fontFamily: 'SpaceMono_400Regular',
  },
  previewContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  previewImage: {
    width: 200,
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },
  imageContainer: {
    margin: 10,
    alignItems: 'center',
    backgroundColor: '#4b5563',
    borderRadius: 10,
    padding: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  deleteButtonContainer: {
    marginTop: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: colors.gray,
    marginTop: 10,
    fontFamily: 'SpaceMono_400Regular',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenImage: {
    width: '100%',
    height: '80%',
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 50,
  },
});