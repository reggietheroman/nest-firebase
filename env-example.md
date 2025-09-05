# Firebase Admin SDK service account details
FB_PROJECT_ID=your-project-id
FB_CLIENT_EMAIL=firebase-adminsdk@your-project-id.iam.gserviceaccount.com
FB_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n"

# Optional: Firebase Storage bucket
FB_STORAGE_BUCKET=your-project-id.appspot.com

# Optional: Realtime Database URL (if you use RTDB)
FB_DATABASE_URL=https://your-project-id.firebaseio.com

# --- Local Development (Firebase Emulator Suite) ---
# Uncomment to run tests or local dev against emulators instead of production
# FIREBASE_AUTH_EMULATOR_HOST=localhost:9099
# FIRESTORE_EMULATOR_HOST=localhost:8080
# FIREBASE_STORAGE_EMULATOR_HOST=localhost:9199