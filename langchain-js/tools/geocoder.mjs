import { ApiKeyManager } from "@esri/arcgis-rest-request";
import { geocode } from '@esri/arcgis-rest-geocoding';

/**
 * Geocodes a given address using the ArcGIS geocoding service.
 * This function is intended for use as a tool in a Langchain agent,
 * allowing the agent to convert human-readable addresses into geographic coordinates (longitude, latitude).
 * It requires an ArcGIS API key to authenticate requests.
 * 
 * @param {string} address - The address to geocode.
 * @returns {Promise<[number, number]>} - A promise that resolves to an array containing [longitude, latitude].
 * @throws {Error} - Throws an error if no candidates are found or if the geocoding request fails.
 */
export async function geocodeLocation(address) {
    const accessToken = process.env.ARCGIS_API_KEY;

    try {
        const response = await geocode({
            address,
            authentication: ApiKeyManager.fromKey(accessToken)
        });

        if (response.candidates && response.candidates.length > 0) {
            console.log("Output: Geocode Response", response.candidates[0].location);
            return JSON.stringify([response.candidates[0].location.x, response.candidates[0].location.y]);
        } else {
            console.error("Output: Geocode error:", response);
            throw new Error("No candidates found for the given address.");
        }
    } catch (error) {
        console.error("Output: Geocode error:", error);
        throw error;
    }
}
