import Geolocation from "@react-native-community/geolocation";

export const GetCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        resolve({
          latitude,
          longitude,
          text: `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`
        });
      },
      (err) => {
        console.log("Location Error:", err);
        reject("Location not available");
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      }
    );
  });
};
