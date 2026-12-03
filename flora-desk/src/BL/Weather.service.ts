import { WeatherApi } from "../FetchData/Weather/weatherData";
import type { Weather } from "../Types/weather.types";
import { CityData } from "../FetchData/Cities/cityData";

export const WeatherService = {

    async getCityWeatherById(id: number): Promise<Weather> {
        const city = CityData.getById(id);
        if (city === undefined) throw new Error("this city no exists in our db! please try a valid cridential");

        return await WeatherApi.getData(city.lat, city.long);
    },
    async getCityWeatherByName(name: string): Promise<Weather> {
        let lat: number = -1; let long: number = -1;
        if (name) {
            const city = CityData.getByName(name.trim());
            if (city === undefined) throw new Error("this city no exists in our db! please try a valid cridential");

            lat = city.lat;
            long = city.long;
        } else {
            const coords = await this.getCurrentLocation();
            lat = coords.lat;
            long = coords.long;
        }


        return await WeatherApi.getData(lat, long);
    },
    getCurrentLocation(): Promise<{ lat: number; long: number }> {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error("Geolocation is not supported by your browser."));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        lat: position.coords.latitude,
                        long: position.coords.longitude,
                    });
                },
                (error) => {
                    reject(new Error(`Unable to retrieve location: ${error.message}`));
                },
                { timeout: 10000 } 
            );
        });
    }
}