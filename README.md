//kunalnarkhede777
//yI8y0ObZ4mJpav3i

# WhatsApp Web Backend

This project is a backend service for a WhatsApp-like application. It provides an API for managing messages, including creating, retrieving, updating, and deleting them. The backend is built using Node.js and Express, with MongoDB as the database.

## Project Structure

- **payloads/**: Contains sample JSON files that represent the data structure for messages or other relevant payloads.
- **models/Message.js**: Defines the Mongoose schema for messages, including fields such as sender, recipient, content, and timestamps.
- **routes/messages.js**: Contains the API routes related to messages, handling HTTP requests for message operations.
- **.env**: Used for environment variables, including sensitive information like database connection strings and API keys.
- **app.js**: The main entry point of the application, initializing the Express app and setting up middleware and routes.
- **processPayloads.js**: A script for inserting or updating messages in the database, reading from the sample JSON files in the `payloads` directory.

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd whatsapp-web-backend
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Create a `.env` file**:
   Copy the `.env.example` to `.env` and fill in the required environment variables.

4. **Run the application**:
   ```
   npm start
   ```

## Usage

- The API can be accessed at `http://localhost:3000/api/messages`.
- Use tools like Postman or curl to interact with the API endpoints.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.