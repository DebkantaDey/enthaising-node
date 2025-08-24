const dotenv = require('dotenv');
const axios = require('axios');
const sendResponse = require('../utils/sendApiResponse')

const key = process.env.GOOGLE_API_KEY

const getDataByLocation = async (req, res) => {
    try {
        console.log('getDataByLocation--',req);
        const { q, location = "", radius = 5000 } = req.query;

        const response = await axios.get(
            `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${q}&location=${location}&radius=${radius}&type=lodging&key=${key}`
          );
        return sendResponse.success(res, {
            nextPageToken:response.data.next_page_token,
            result:response.data.results
        });
        
    } catch (error) {
        return sendResponse.error(res, error, 'API not working');
    }
}

const getHotelByPlaceID = async (req, res) => {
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
    getDataByLocation,
    getHotelByPlaceID
};
