const dotenv = require('dotenv');
const axios = require('axios');
const sendResponse = require('../utils/sendApiResponse')
const key = process.env.AGODA_API_KEY
const URL = 'https://agoda-com.p.rapidapi.com/hotels/auto-complete'

const hotelsAutoComplete = async (req, res) => {
    try {
        console.log('hotelsAutoComplete--',req);
        const { q } = req.query;

        const options = {
            method: 'GET',
            url: URL,
            params: {
              query: q
            },
            headers: {
              'x-rapidapi-key': key,
              'x-rapidapi-host': 'agoda-com.p.rapidapi.com'
            }
          };

        const response = await axios.request(options);
        console.log('response--', response?.data?.data);
        

        return sendResponse.success(res, response?.data?.data);
        
    } catch (error) {
        return sendResponse.error(res, error, 'API not working');
    }
}

const hotelSearchOverNight = async (req, res) => {
    try {
        console.log('getHotelByPlaceID--',req);
        const { id } = req.query;

        const response = await axios.get(
            `https://maps.googleapis.com/maps/api/place/details/json?place_id=${id}&key=${key}`
          );

          console.log('getHotelByPlaceID-response--', response.data);
          

        return sendResponse.success(res, {
            result:response.data.result
        });
        
    } catch (error) {
        return sendResponse.error(res, error, 'API not working');
    }
}

const hotelDetails = async (req, res) => {
    try {
        console.log('getHotelByPlaceID--',req);
        const { id } = req.query;

        const response = await axios.get(
            `https://maps.googleapis.com/maps/api/place/details/json?place_id=${id}&key=${key}`
          );

          console.log('getHotelByPlaceID-response--', response.data);
          

        return sendResponse.success(res, {
            result:response.data.result
        });
        
    } catch (error) {
        return sendResponse.error(res, error, 'API not working');
    }
}

module.exports = {
    hotelsAutoComplete,
    hotelSearchOverNight,
    hotelDetails
};
