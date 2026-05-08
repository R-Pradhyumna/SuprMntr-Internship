// Returns a welcome message for the root route
export const getHome = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the Hello Server! You have hit the home route.",
  });
};

// Returns information about the server
export const getAbout = (req, res) => {
  res.status(200).json({
    success: true,
    message: "This is the About route. We build scalable MERN applications.",
  });
};

// Returns a friendly greeting
export const getGreeting = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hello there, Developer! Keep up the great work.",
  });
};

// Handles anything that doesn't exist
export const getNotFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: "404 - Route not found. Try /, /about, or /greet",
  });
};
