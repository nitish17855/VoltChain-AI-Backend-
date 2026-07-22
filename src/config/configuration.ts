export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  mlApi: {
    baseUrl: process.env.ML_API_BASE_URL,
  },
});
