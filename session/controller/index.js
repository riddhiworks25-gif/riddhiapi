// Get hello world message
const getHelloWorld = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Hello from Hello Route!",
      data: {
        greeting: "Welcome to your API",
        timestamp: new Date()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error",
      error: error.message
    });
  }
};

module.exports = {
  getHelloWorld
};
