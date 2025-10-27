import AsyncStorage from "@react-native-async-storage/async-storage";

const setItemWithExpiry = async (key, value, expiryInHours) => {
  try {
    const now = new Date().getTime();
    const expiryTime = now + expiryInHours * 60 * 60 * 1000;

    const item = {
      value,
      expiryTime,
    };

    await AsyncStorage.setItem(key, JSON.stringify(item));
  } catch (error) {
    console.error("Veri kaydedilirken hata oluştu:", error);
  }
};

const getItemWithExpiry = async (key) => {
  try {
    const itemStr = await AsyncStorage.getItem(key);
    if (!itemStr) return null;

    const item = JSON.parse(itemStr);
    const now = new Date().getTime();

    if (now > item.expiryTime) {
      await AsyncStorage.removeItem(key);
      return null;
    }

    return item.value;
  } catch (error) {
    console.error("Veri alınırken hata oluştu:", error);
    return null;
  }
};

const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error("Veri silinirken hata oluştu:", error);
  }
};

const KEY = "carbonPairs";

export const savePair = async (previousUri, nextUri) => {
  const oldData = await AsyncStorage.getItem(KEY);
  const list = oldData ? JSON.parse(oldData) : [];
  const newList = [...list, { previous: previousUri, next: nextUri }];
  await AsyncStorage.setItem(KEY, JSON.stringify(newList));
};

export const getPairs = async () => {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export { setItemWithExpiry, getItemWithExpiry, removeItem };
