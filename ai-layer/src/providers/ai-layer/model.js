function Model (koop) {}

const { AzureChatOpenAI } = require("@langchain/openai");
const dotenv = require('dotenv');
dotenv.config({ path: '.env.dev' });


const model = new AzureChatOpenAI({
//   openAIApiKey: process.env.AZURE_OPENAI_API_KEY,
  azureOpenAIApiKey: process.env.AZURE_OPENAI_API_KEY, // In Node.js defaults to process.env.AZURE_OPENAI_API_KEY
  azureOpenAIApiVersion: process.env.OPENAI_API_VERSION, // In Node.js defaults to process.env.AZURE_OPENAI_API_VERSION
  azureOpenAIApiInstanceName: process.env.AZURE_OPENAI_API_INSTANCE_NAME, // In Node.js defaults to process.env.AZURE_OPENAI_API_INSTANCE_NAME
  azureOpenAIApiDeploymentName: process.env.OPENAI_DEPLOYMENT_NAME, // In Node.js defaults to process.env.AZURE_OPENAI_API_EMBEDDINGS_DEPLOYMENT_NAME
  baseURL: process.env.AZURE_OPENAI_ENDPOINT, // In Node.js defaults to process.env.AZURE_OPENAI_API_BASE
  modelName: process.env.OPENAI_MODEL_NAME
});



// each model should have a getData() function to fetch the geo data
// and format it into a geojson
Model.prototype.getData = async function (req, callback) {
  let query = "Where is Redlands, CA?"
  const response = await model.invoke(query);
  
  const geojson = {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [-118.1542, 34.0556] // Example coordinates for Redlands, CA
      },
      properties: {
        name: 'Redlands, CA',
        description: response.content
      }
    }]
  }

  // the callback function expects a geojson for its second parameter
  callback(null, geojson)
}

module.exports = Model
