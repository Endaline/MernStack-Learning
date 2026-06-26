// const rateLimiter = async (req, res, next) => {
//   try {
//     const result = await ratelimit.limit("my-limit-key");

//     // console.log(result);

//     const { success } = result;

//     if (!success) {
//       return res.status(429).json({
//         message: "Too many requests, please try again later",
//       });
//     }

//     next();
//   } catch (error) {
//     console.log("Rate Limit error", error);
//     next();
//   }
// };
// export default rateLimiter;

// backend/src/middleware/rateLimit.js
import rateLimit from "express-rate-limit";

// Create rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
});

export default limiter;
